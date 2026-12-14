#!/bin/bash
# 一次性补跑主线迁移（Postgres / migrations/versioned）。
#
# 背景：feature/generalKB 老库的 schema_migrations.version 停在 900122（私有迁移
#       900108~900122 的高位版本号）。golang-migrate 的 Up() 只执行 version 大于
#       当前版本的迁移，所以 merge 进来的主线迁移会被跳过。
# 做法：force START -> goto END -> force RESTORE，只补主线迁移，不重跑 900xxx。
#
# START / END 是补跑锚点：实际补跑的是 (START, END] 区间的迁移。
#   默认 START=136、END=144，即补跑 000137~000144（含 000144 session_secrets）。
#   可用位置参数或环境变量覆盖，见 --help。
#
# 警告：000139/000142 的 ADD COLUMN 无 IF NOT EXISTS，补跑区间不可重复执行；
#       执行前必须停服并备份数据库。
set -eo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
MIGRATE="${MIGRATE_BIN:-$SCRIPT_DIR/migrate.sh}"

# 补跑区间 (START, END]
START_VERSION="${START_VERSION:-${ANCHOR_VERSION:-136}}"
END_VERSION="${END_VERSION:-${TARGET_VERSION:-144}}"
# 老库当前版本：执行前校验用，结束后恢复到该标记以跳过 900xxx 重跑。
EXPECTED_VERSION="${EXPECTED_VERSION:-900122}"
RESTORE_VERSION="${RESTORE_VERSION:-$EXPECTED_VERSION}"

DRY_RUN=0
ASSUME_YES=0
POSITIONAL=()

usage() {
    cat <<EOF
用法: scripts/catchup-mainline-migrations.sh [START END] [--dry-run] [--yes] [-h|--help]

在已执行到 ${EXPECTED_VERSION} 的 Postgres 库上补跑主线迁移 (START, END]。

参数:
  START  开始锚点 (force 回退到的版本)，默认 ${START_VERSION}
  END    结束版本 (goto 的目标版本)，默认 ${END_VERSION}
         即补跑 START+1 ~ END，默认 137~144

选项:
  --dry-run  仅打印计划，不执行
  --yes      跳过交互确认
  -h|--help  显示帮助

环境变量 (等价于参数，命令行参数优先):
  START_VERSION / ANCHOR_VERSION  开始锚点
  END_VERSION   / TARGET_VERSION   结束版本
  EXPECTED_VERSION  执行前预期的当前版本，默认 ${EXPECTED_VERSION}
  RESTORE_VERSION   完成后恢复的版本标记，默认 ${RESTORE_VERSION}
  MIGRATE_BIN       迁移脚本路径，默认 scripts/migrate.sh

示例:
  ./scripts/catchup-mainline-migrations.sh --dry-run
  ./scripts/catchup-mainline-migrations.sh 136 144
  ./scripts/catchup-mainline-migrations.sh 144 150 --yes
EOF
}

die() {
    printf '错误: %s\n' "$*" >&2
    exit 1
}

for arg in "$@"; do
    case "$arg" in
        --dry-run) DRY_RUN=1 ;;
        --yes|-y) ASSUME_YES=1 ;;
        -h|--help) usage; exit 0 ;;
        -*) die "未知选项: ${arg}" ;;
        *) POSITIONAL+=("$arg") ;;
    esac
done

if [ "${#POSITIONAL[@]}" -gt 2 ]; then
    die "最多接受两个位置参数 START END，实际收到 ${#POSITIONAL[@]} 个"
fi
[ "${#POSITIONAL[@]}" -ge 1 ] && START_VERSION="${POSITIONAL[0]}"
[ "${#POSITIONAL[@]}" -ge 2 ] && END_VERSION="${POSITIONAL[1]}"

[[ "$START_VERSION" =~ ^[0-9]+$ ]] || die "START 必须是数字: ${START_VERSION}"
[[ "$END_VERSION" =~ ^[0-9]+$ ]] || die "END 必须是数字: ${END_VERSION}"
[ "$END_VERSION" -gt "$START_VERSION" ] || die "END 必须大于 START: ${START_VERSION} -> ${END_VERSION}"

[ -f "$MIGRATE" ] || die "找不到迁移脚本: ${MIGRATE}"

if [ -f "$PROJECT_ROOT/.env" ]; then
    printf '加载 %s\n' "$PROJECT_ROOT/.env"
    set -a
    # shellcheck disable=SC1090
    . "$PROJECT_ROOT/.env"
    set +a
fi

current_version() {
    local out cur
    out="$(bash "$MIGRATE" version 2>&1)" || die "读取迁移版本失败: $(printf '%s' "$out" | tr '\n' ' ')"
    cur="$(printf '%s\n' "$out" | grep -Eo '^[0-9]+/[ud]$' | tail -n 1 || true)"
    [ -n "$cur" ] || die "无法解析迁移版本，输出为: $(printf '%s' "$out" | tr '\n' ' ')"
    printf '%s' "$cur"
}

CUR="$(current_version)"
CUR_VER="${CUR%/*}"
CUR_DIRTY="${CUR#*/}"

[ "$CUR_VER" = "$EXPECTED_VERSION" ] || die "当前版本是 ${CUR} ，期望 ${EXPECTED_VERSION}/u；本脚本仅用于尚未补过该区间的老库。"
[ "$CUR_DIRTY" = "u" ] || die "数据库处于 dirty 状态 (${CUR})；请先人工修复后再运行。"

# 重复执行防护：补跑区间包含 000144 时，检查它建的表是否已存在。
# 000139/000142 的 ADD COLUMN 非幂等，重复执行会失败。
if [ "$START_VERSION" -lt 144 ] && [ "$END_VERSION" -ge 144 ]; then
    if command -v psql >/dev/null 2>&1 && [ -n "${DB_URL:-}" ]; then
        patched="$(psql "$DB_URL" -Atqc "SELECT to_regclass('public.session_secrets') IS NOT NULL" 2>/dev/null || true)"
        [ "$patched" = "t" ] && die "检测到 session_secrets 表已存在，可能已补过 000137~000144；重复执行会因非幂等 ADD COLUMN 失败。"
        printf '%s\n' '幂等检查通过：session_secrets 表尚不存在。'
    else
        printf '%s\n' '提示：未检测到 psql 或 DB_URL，跳过自动幂等检查；请人工确认该库尚未补过该区间。'
    fi
fi

printf '补跑区间 %s~%s，当前版本 %s\n' "$((START_VERSION + 1))" "$END_VERSION" "$CUR"
printf '%s\n' '准备执行:'
printf '%s\n' '  1. ./scripts/migrate.sh force '"$START_VERSION"
printf '%s\n' '  2. ./scripts/migrate.sh goto  '"$END_VERSION"
printf '%s\n' '  3. ./scripts/migrate.sh force '"$RESTORE_VERSION"

if [ "$DRY_RUN" -eq 1 ]; then
    printf '%s\n' '--dry-run：仅打印计划，不执行。'
    exit 0
fi

if [ "$ASSUME_YES" -ne 1 ]; then
    printf '确认已停服并备份数据库，且该库未补过 %s~%s？输入 yes 继续: ' "$((START_VERSION + 1))" "$END_VERSION"
    read -r answer
    [ "$answer" = "yes" ] || { printf '%s\n' '已取消。'; exit 0; }
fi

completed=0
trap 'if [ "$completed" -ne 1 ]; then printf "失败：数据库可能停在中间版本。请人工检查 schema_migrations 与 DDL，修复后按需执行 ./scripts/migrate.sh force %s\n" "$EXPECTED_VERSION" >&2; fi' EXIT

printf '==> force %s（仅改版本标记，不执行 SQL）\n' "$START_VERSION"
bash "$MIGRATE" force "$START_VERSION"

printf '==> goto %s（补跑主线迁移）\n' "$END_VERSION"
bash "$MIGRATE" goto "$END_VERSION"

printf '==> force %s（恢复版本标记，避免重跑 900xxx）\n' "$RESTORE_VERSION"
bash "$MIGRATE" force "$RESTORE_VERSION"

AFTER="$(current_version)"
[ "$AFTER" = "$RESTORE_VERSION/u" ] || die "完成后版本校验失败: ${AFTER} (期望 ${RESTORE_VERSION}/u)"

completed=1
trap - EXIT
printf '完成：%s~%s 已补跑，当前版本 %s\n' "$((START_VERSION + 1))" "$END_VERSION" "$AFTER"
cat <<'SQL'
可人工核对（Postgres）:
  SELECT to_regclass('session_secrets'), to_regclass('wiki_ingest_plans'),
         to_regclass('wiki_ingest_page_progress'), to_regclass('wiki_ingest_results');
  SELECT column_name FROM information_schema.columns
   WHERE table_name='task_pending_ops' AND column_name='claim_epoch';
SQL
