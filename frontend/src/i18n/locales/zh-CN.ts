import common from './zh-CN/common.ts'
import auth from './zh-CN/auth.ts'
import chat from './zh-CN/chat.ts'
import agent from './zh-CN/agent.ts'
import knowledge from './zh-CN/knowledge.ts'
import datasource from './zh-CN/datasource.ts'
import model from './zh-CN/model.ts'
import settings from './zh-CN/settings.ts'
import system from './zh-CN/system.ts'

const baseMessages = {
      ...common,
      ...auth,
      ...chat,
      ...agent,
      ...knowledge,
      ...datasource,
      ...model,
      ...settings,
      ...system,
}

// Deep-merge helper: keeps every upstream submodule key and overrides only the
// leaves customized by feature/generalKB (branding, UI hints, new feature keys).
function mergeLocaleOverrides(
  base: Record<string, unknown>,
  overrides: Record<string, unknown>,
): Record<string, unknown> {
  const result: Record<string, unknown> = { ...base }
  for (const [key, value] of Object.entries(overrides)) {
    const existing = result[key]
    if (
      existing && value &&
      typeof existing === 'object' && typeof value === 'object' &&
      !Array.isArray(existing) && !Array.isArray(value)
    ) {
      result[key] = mergeLocaleOverrides(existing as Record<string, unknown>, value as Record<string, unknown>)
    } else {
      result[key] = value
    }
  }
  return result
}

// Feature-branch customizations merged over upstream main's split locale modules.
export default mergeLocaleOverrides(baseMessages, {
  "documentProgress": {
    "confirmBatch": "按当前搜索范围，从等待最久的资料开始，安排最多 {count} 份 Wiki 待办？"
  },
  "automation": {
    "description": "让 知域方舟 助手按计划以你的身份执行任务，结果和待审批事项会通知你。",
    "addHint": "也可以直接让 知域方舟 助手帮你创建",
    "editor": {
      "sections": {
        "basic": {
          "desc": "任务由 知域方舟 助手执行。需要其他智能体时，请在任务中写明委派对象和工作。"
        }
      }
    }
  },
  "menu": {
    "knowledgeOps": "知识运营"
  },
  "newUserGuide": {
    "steps": {
      "assistant": {
        "title": "认识 知域方舟 助手",
        "desc": "可以问 知域方舟 的版本、功能和配置，也可以结合当前页面，以你的身份创建智能体、设置定时任务或整理知识。"
      },
      "welcome": {
        "title": "欢迎使用 知域方舟"
      },
      "knowledge": {
        "desc": "知识库是一切的起点：上传文档、网页或 FAQ，知域方舟 会自动解析并建立索引。点击这里进入知识库。"
      }
    }
  },
  "knowledgeBase": {
    "pushAllowedLabel": "允许推送",
    "pushAllowedTooltip": "开启后，智能体可以通过工具推送该文件或生成下载链接；关闭后，试图推送该文件或生成下载链接时将被拒绝。",
    "pushAllowedEnabled": "已开启文件推送",
    "pushAllowedDisabled": "已关闭文件推送",
    "pushAllowedToggleFailed": "切换推送状态失败",
    "folderSummary": {
      "title": "文件夹摘要",
      "tooltip": "按文件夹层级自底向上生成摘要并投影为 Wiki 页面（folder_summary/*），供 wiki_search 检索与智能体导航使用。文档变更后需手动刷新。",
      "generate": "生成全部摘要",
      "refreshList": "刷新列表",
      "refreshOne": "刷新",
      "empty": "当前知识库没有文件夹（所有文档都在根目录）",
      "root": "（全库导览）",
      "generateScheduled": "摘要生成任务已提交，稍后刷新查看结果",
      "generateFailed": "提交生成任务失败",
      "loadFailed": "加载摘要状态失败",
      "state": {
        "missing": "未生成",
        "fresh": "最新",
        "stale": "可能过期",
        "manual_edit": "人工编辑"
      },
      "justNow": "刚刚",
      "minutesAgo": "{n} 分钟前",
      "hoursAgo": "{n} 小时前",
      "daysAgo": "{n} 天前"
    }
  },
  "settings": {
    "sandbox": {
      "dockerHostRisk": "留空或 unix:// 会使用 知域方舟 所在机器的 Docker 守护进程，权限等同该机 root，只适合私有化单机。多套空间共用同一主机时请改用 Cube 或 E2B。远程 tcp:// 必须填写 TLS 证书目录。",
      "weknoraTemplateTitle": "知域方舟 标准模板",
      "weknoraDockerImage": "知域方舟 标准镜像",
      "weknoraTemplateOverview": "知域方舟 负责提供标准运行环境。连接集群后会自动发现模板，缺少标准模板时自动创建。",
      "weknoraTemplateDescription": "包含 知域方舟 技能所需的 Python、Node.js、CLI 工具、工作目录和非 root 执行用户。",
      "standardTemplateProvisioning": "已开始在集群中创建 知域方舟 标准模板，请稍后刷新查看状态",
      "templateUntaggedHint": "构建已完成，但没有构建带 default 标签，创建沙箱时无法解析。请在 E2B 删除该模板，刷新后 知域方舟 会重新构建。",
      "weknoraStandardTemplate": "知域方舟 标准模板",
      "weknoraDesktopTemplate": "知域方舟 桌面模板",
      "replaceStandardTemplateConfirm": "将用当前配置（含 DNS）重建 知域方舟 标准模板。新模板就绪前不会删除仍可启动的旧模板。",
      "desktopTemplateProvisioning": "已开始在集群中创建 知域方舟 桌面模板，请稍后刷新查看状态",
      "replaceDesktopTemplateConfirm": "将用当前配置（含 DNS）重建 知域方舟 桌面模板。新模板就绪前不会删除仍可启动的旧桌面模板，也不会删除标准（CLI）模板。",
      "cubeDnsServersHelp": "可选。写入 知域方舟 标准模板的 nameserver（须为 IP）。留空则使用集群默认（常见 119.29.29.29）。私网或云上 UDP 53 出不去时，填 Cube 宿主机 /etc/resolv.conf 里能用的地址，并避开 10/8、172.16/12、192.168/16。已有标准模板需在模板卡片上点「重建」才会生效。",
      "dockerTlsCertPathHelp": "知域方舟 所在主机上包含 ca.pem、cert.pem、key.pem 的目录。远程守护进程必填，证书不入库，由部署方挂载。",
      "dockerIdleTtlHelp": "Docker 守护进程本身没有空闲超时。容器多久没有执行任何命令就会被 知域方舟 回收，会话继续时重建。留空按 1800 秒。"
    },
    "weknoraCloud": {
      "title": "知域方舟 Cloud",
      "description": "配置 知域方舟 Cloud 的 APPID 和 APPSECRET 凭证。凭证用于模型服务和文档解析引擎。",
      "expired": "知域方舟 Cloud 凭证已失效",
      "appIdDesc": "知域方舟 Cloud 的应用 ID",
      "appSecretDesc": "知域方舟 Cloud 的应用密钥",
      "usageSteps": "1. 填写并保存 APPID / APPSECRET\n2. 在下方「云模型接入」中按行添加 chat、embedding、rerank、vlm\n3. 文档解析：知识库设置 → 解析引擎，选择 知域方舟 Cloud 引擎",
      "credentialConfigured": "知域方舟 Cloud 凭证已配置",
      "credentialUnconfigured": "尚未配置 知域方舟 Cloud 凭证，请先填写 APPID 和 APPSECRET。",
      "modelHintConfigured": "知域方舟 Cloud 凭证已配置。支持的模型可参考",
      "modelsSection": {
        "descReady": "将 知域方舟 Cloud 提供的四类标准模型注册到当前空间，用于对话、向量检索、重排序与多模态理解。"
      },
      "addModelsDisplayName": {
        "chat": "知域方舟 Cloud 对话",
        "embedding": "知域方舟 Cloud Embedding",
        "rerank": "知域方舟 Cloud ReRank",
        "vllm": "知域方舟 Cloud 视觉"
      }
    }
  },
  "envVarSettings": {
    "host": {
      "description": "给本机技能用的个人密钥，不是 知域方舟 的系统或部署配置。"
    },
    "description": "给技能和沙箱用的个人密钥，不是 知域方舟 的系统或部署配置。"
  },
  "conversationLogs": {
    "title": "会话日志",
    "description": "查看全空间的历史对话（网页、嵌入 iframe、API、IM）。支持按来源、智能体、关键词筛选，并搜索对话内容。",
    "tabList": "会话列表",
    "tabSearch": "内容搜索",
    "filterKeyword": "关键词",
    "keywordPlaceholder": "按会话标题搜索",
    "filterSource": "来源",
    "filterTime": "时间范围",
    "filterAgent": "智能体",
    "sourceAll": "全部来源",
    "sourceWeb": "网页",
    "sourceEmbed": "嵌入(iframe)",
    "sourceAPI": "API",
    "sourceFeishu": "飞书",
    "sourceWecom": "企业微信",
    "sourceChannel": "渠道会话",
    "colTitle": "标题",
    "colUser": "用户",
    "colSource": "来源",
    "colMessages": "提问数",
    "statSessions": "会话总数",
    "statUsers": "用户总数",
    "statQuestions": "提问数",
    "statAnonymousSessions": "匿名会话",
    "statAnonymousQuestions": "匿名提问",
    "colCreated": "创建时间",
    "colAgent": "智能体",
    "colUpdated": "更新时间",
    "colActions": "操作",
    "view": "查看",
    "user": "用户",
    "assistant": "助手",
    "searchPlaceholder": "搜索标题或内容",
    "searchButton": "搜索",
    "searchResults": "搜索结果",
    "totalSessions": "共 {total} 个会话",
    "emptySessions": "没有匹配的会话",
    "emptyMessages": "该会话暂无消息",
    "emptySearch": "没有匹配的对话内容",
    "drawerTitle": "对话详情",
    "close": "关闭",
    "loading": "加载中…",
    "detailError": "加载对话失败",
    "detailNoPermission": "该会话可能是其他用户的私有对话，管理员仅可查看渠道会话（嵌入/IM/API）。",
    "colUserFeedback": "用户反馈",
    "colAdminFeedback": "管理员反馈",
    "fbUp": "赞",
    "fbDown": "踩",
    "userFb": "用户反馈",
    "addAnnotate": "标注",
    "editAnnotate": "编辑标注",
    "removeAnnotate": "移除",
    "annotatePlaceholder": "写入纠正 / 备注…",
    "annotateSaved": "标注已保存",
    "annotateRemoved": "标注已移除",
    "annotated": "已标注",
    "save": "保存",
    "cancel": "取消",
    "sortLabel": "排序",
    "sortUpdatedAt": "更新时间",
    "sortCreatedAt": "创建时间"
  },
  "auth": {
    "firstTime": "首次使用 知域方舟？",
    "registerSubtitle": "创建账户并开始使用 知域方舟"
  },
  "createChat": {
    "title": "Hi，我是 知域方舟，让你的知识触手可及"
  },
  "embedPublish": {
    "originsHint": "填写允许嵌入的宿主网站来源（A），不是 知域方舟 地址（B）。每行一个完整 Origin，如 https://shop.example.com；至少一项，支持 *.example.com 子域通配",
    "webhookUrlDesc": "可选。访客发消息与助手回复完成时，知域方舟 会向该 HTTPS 地址 POST 事件（message_sent / message_received）。",
    "webhookSecretPlaceholder": "用于 HMAC-SHA256 签名（X-知域方舟-Signature）"
  },
  "knowledgeEditor": {
    "activity": {
      "viaAssistant": "经 知域方舟 助手"
    }
  },
  "chat": {
    "feedback": {
      "like": "有帮助",
      "dislike": "没帮助",
      "thanks": "感谢你的反馈",
      "commentPlaceholder": "补充原因（可选）",
      "submit": "提交",
      "skip": "跳过"
    },
    "filePushEmpty": "暂无推送文件",
    "download": "下载",
    "expiresIn": "{hours} 小时后过期",
    "pushFailed": "推送失败"
  },
  "system": {
    "versionDescription": "当前应用服务（知域方舟 App）的版本号",
    "frontendVersionDescription": "当前 UI 界面（知域方舟 UI）的构建版本号",
    "docreaderVersionDescription": "当前文档解析服务（知域方舟 Docreader）的构建版本号",
    "globalSettings": {
      "userList": {
        "searchPlaceholder": "按用户名或邮箱筛选（当前页）",
        "pageCount": "{shown} 条 / 本页 {total}"
      }
    }
  },
  "assistant": {
    "title": "知域方舟 助手",
    "welcomeDesc": "我可以解答 知域方舟 的使用问题，整理知识与文档，帮你配置智能体、工具和自动化。",
    "help": {
      "title": "知域方舟 助手能做什么"
    },
    "settingsPages": {
      "weknoracloud": {
        "description": "我可以说明 知域方舟 Cloud 能提供哪些模型，以及怎样开通和选用。",
        "q1": "知域方舟 Cloud 能提供哪些模型？"
      },
      "integration-mcpserver": {
        "description": "我可以说明怎样把 知域方舟 作为 MCP 服务提供出去，以及会暴露哪些工具。",
        "q1": "怎样把 知域方舟 作为 MCP 服务提供出去？"
      },
      "integration-cli": {
        "q1": "怎样安装并登录 知域方舟 CLI？"
      },
      "integration-claw": {
        "description": "我可以说明怎样把 知域方舟 接到 Claw，以及需要安装哪个技能。",
        "q1": "怎样把 知域方舟 接到 Claw？"
      }
    },
    "starters": {
      "formats": "知域方舟 支持哪些文档格式？",
      "gettingStarted": "第一次使用 知域方舟，应该先配置什么？"
    }
  },
  "kbSettings": {
    "parser": {
      "engines": {
        "weknoracloud": {
          "name": "知域方舟 Cloud",
          "desc": "使用 知域方舟 Cloud 进行文档解析"
        }
      }
    }
  },
  "agentStream": {
    "hostApproval": {
      "titleDenied": "知域方舟 想要访问以下目录"
    },
    "tools": {
      "search知域方舟Docs": "搜索产品文档",
      "read知域方舟Doc": "阅读产品文档"
    }
  },
  "agentEditor": {
    "tools": {
      "pushFiles": "推送文件",
      "pushFilesDesc": "为知识库中的文件生成限时下载链接并展示为卡片"
    }
  },
  "integrations": {
    "cli": {
      "title": "知域方舟 CLI"
    },
    "api": {
      "capabilityManageModelsHint": "允许管理模型配置、模型凭据、模型连通性测试和 知域方舟 Cloud 凭据。",
      "signedFlowDetail": "HMAC 密钥仅保存在 知域方舟 与你的可信后端，切勿放入请求或下发给浏览器。请求头里传的是用该密钥签出的 JWT 字符串（每次签发或过期后会变），不是密钥本身。JWT 须包含 sub（外部用户 ID）、tenant_id、aud=weknora、exp（有效期不超过 24 小时）。",
      "hmacSecretDesc": "与 知域方舟 保存的同一份密钥；仅用于后端签发 JWT，不要作为请求头发送。"
    },
    "chrome": {
      "subtitle": "配合 知域方舟 自建服务使用：在任意网页侧边栏提问、剪藏内容、Markdown 速记，将浏览中的知识沉淀到你的知识库。",
      "steps": {
        "port": {
          "desc": "使用 知域方舟 桌面版时，在 API 信息中设置固定端口（如 37841），避免每次启动后地址变化导致插件断连。"
        }
      }
    },
    "claw": {
      "title": "知域方舟 Skill",
      "subtitle": "通过 知域方舟 REST API 导入文档并执行混合检索（向量 + 关键词）。适用于上传文件/URL/Markdown 到知识库、跨库检索与浏览知识内容。",
      "installCtaHint": "安装 知域方舟 Skill · 将在新标签页打开"
    }
  }
})
