import common from './ko-KR/common.ts'
import auth from './ko-KR/auth.ts'
import chat from './ko-KR/chat.ts'
import agent from './ko-KR/agent.ts'
import knowledge from './ko-KR/knowledge.ts'
import datasource from './ko-KR/datasource.ts'
import model from './ko-KR/model.ts'
import settings from './ko-KR/settings.ts'
import system from './ko-KR/system.ts'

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
    "confirmBatch": "현재 검색 범위에서 가장 오래 기다린 자료부터 최대 {count}개의 Wiki 처리를 예약할까요?"
  },
  "automation": {
    "description": "知域方舟 도우미가 예약된 시간에 사용자를 대신해 작업을 실행합니다. 결과와 승인 대기 항목을 알려드립니다.",
    "addHint": "知域方舟 어시스턴트에게 만들어 달라고 할 수도 있습니다",
    "editor": {
      "sections": {
        "basic": {
          "desc": "知域方舟 도우미가 작업을 실행합니다. 다른 에이전트에 위임하려면 작업에 에이전트와 맡길 일을 명시하세요."
        }
      }
    }
  },
  "menu": {
    "knowledgeOps": "지식 운영"
  },
  "newUserGuide": {
    "steps": {
      "assistant": {
        "title": "知域方舟 어시스턴트를 만나보세요",
        "desc": "知域方舟의 버전, 기능, 설정에 대해 질문할 수 있습니다. 현재 페이지를 바탕으로 사용자의 권한 내에서 에이전트를 만들고, 작업을 예약하고, 지식을 정리할 수도 있습니다."
      },
      "welcome": {
        "title": "知域方舟에 오신 것을 환영합니다"
      },
      "knowledge": {
        "desc": "모든 것의 시작점입니다. 문서, 웹페이지, FAQ를 업로드하면 知域方舟가 자동으로 분석하고 색인합니다. 여기를 클릭해 지식 베이스로 이동하세요."
      }
    }
  },
  "knowledgeBase": {
    "pushAllowedLabel": "Allow Push",
    "pushAllowedTooltip": "When enabled, the agent may push this file or generate a download link for it. When disabled, any push attempt or download-link generation for this file will be rejected.",
    "pushAllowedEnabled": "File push enabled",
    "pushAllowedDisabled": "File push disabled",
    "pushAllowedToggleFailed": "Failed to toggle push permission",
    "folderSummary": {
      "title": "Folder Summaries",
      "tooltip": "Generates bottom-up folder summaries and projects them as wiki pages (folder_summary/*) for wiki_search retrieval and agent navigation. Refresh manually after documents change.",
      "generate": "Generate All",
      "refreshList": "Refresh List",
      "refreshOne": "Refresh",
      "empty": "No folders in this knowledge base (all documents are at the root)",
      "root": "(KB Map)",
      "generateScheduled": "Summary generation scheduled; refresh shortly to see results",
      "generateFailed": "Failed to schedule generation",
      "loadFailed": "Failed to load summary states",
      "state": {
        "missing": "Missing",
        "fresh": "Fresh",
        "stale": "Stale",
        "manual_edit": "Manual edit"
      },
      "justNow": "just now",
      "minutesAgo": "{n}m ago",
      "hoursAgo": "{n}h ago",
      "daysAgo": "{n}d ago"
    }
  },
  "settings": {
    "sandbox": {
      "backendDescriptions": {
        "docker": "이 知域方舟 호스트의 Docker에서 세션마다 장수명 컨테이너를 유지합니다. 스크립트와 파일이 같은 컨테이너에 남습니다"
      },
      "dockerHostRisk": "비우거나 unix:// 를 쓰면 知域方舟가 있는 머신의 Docker 데몬을 사용하며, 그 권한은 해당 머신의 root와 같습니다. 프라이빗 단일 노드에만 쓰세요. 여러 워크스페이스가 같은 호스트를 쓰는 경우에는 Cube 또는 E2B를 쓰세요. 원격 tcp:// 는 TLS 인증서 디렉터리가 필요합니다.",
      "weknoraTemplateTitle": "知域方舟 standard template",
      "weknoraDockerImage": "知域方舟 standard image",
      "weknoraTemplateOverview": "知域方舟 provides the standard runtime. Templates are discovered after connecting and the standard one is created when missing.",
      "weknoraTemplateDescription": "Includes the Python, Node.js, CLI tools, workspace path, and non-root execution user expected by 知域方舟 skills.",
      "standardTemplateProvisioning": "The 知域方舟 standard template is being created. Refresh shortly to see its status.",
      "templateUntaggedHint": "빌드는 끝났지만 default 태그가 붙은 빌드가 없어 샌드박스 생성 시 이 템플릿을 찾을 수 없습니다. E2B에서 템플릿을 삭제하고 새로고침하면 知域方舟가 다시 빌드합니다.",
      "weknoraStandardTemplate": "知域方舟 표준 템플릿",
      "weknoraDesktopTemplate": "知域方舟 데스크톱 템플릿",
      "replaceStandardTemplateConfirm": "현재 설정(DNS 포함)으로 知域方舟 표준 템플릿을 다시 만듭니다. 새 템플릿이 준비되기 전에는 기존에 쓸 수 있는 템플릿을 삭제하지 않습니다.",
      "desktopTemplateProvisioning": "知域方舟 데스크톱 템플릿을 만들고 있습니다. 잠시 후 새로고침해 상태를 확인하세요.",
      "replaceDesktopTemplateConfirm": "현재 설정(DNS 포함)으로 知域方舟 데스크톱 템플릿을 다시 만듭니다. 새 템플릿이 준비되기 전에는 기존에 쓸 수 있는 데스크톱 템플릿을 삭제하지 않으며, CLI 템플릿은 그대로 둡니다.",
      "cubeDnsServersHelp": "선택 사항입니다. 知域方舟 표준 템플릿에 기록되는 nameserver IP입니다. 비워 두면 클러스터 기본값(보통 119.29.29.29)을 사용합니다. 공용 DNS로 UDP/53이 나가지 않으면 Cube 호스트 /etc/resolv.conf에서 도달 가능한 주소를 넣고, 10/8, 172.16/12, 192.168/16은 피하세요. 이미 있는 표준 템플릿은 카드에서 「재구축」을 눌러야 변경이 적용됩니다.",
      "dockerTlsCertPathHelp": "Directory on the 知域方舟 host holding ca.pem, cert.pem and key.pem. Required for a remote daemon; certificates are mounted by the deployment, never stored here.",
      "dockerIdleTtlHelp": "The Docker daemon has no idle timeout of its own. A container that runs no command for this long is reclaimed by 知域方舟 and rebuilt when the session continues. Empty means 1800 seconds."
    },
    "weknoraCloud": {
      "title": "知域方舟 Cloud",
      "description": "知域方舟 Cloud APPID 및 APPSECRET 자격 증명을 설정합니다. 자격 증명은 모델 서비스와 문서 파싱 엔진에 사용됩니다.",
      "expired": "知域方舟 Cloud 자격 증명 만료",
      "appIdDesc": "知域方舟 Cloud 애플리케이션 ID",
      "appSecretDesc": "知域方舟 Cloud 애플리케이션 비밀키",
      "usageSteps": "1. APPID / APPSECRET 저장\n2. 아래 「클라우드 모델」에서 chat, embedding, rerank, vlm 추가\n3. 문서 파싱: 지식 베이스 설정 → 파싱 엔진 → 知域方舟 Cloud",
      "credentialConfigured": "知域方舟 Cloud 자격 증명이 설정되었습니다.",
      "credentialUnconfigured": "知域方舟 Cloud 자격 증명이 설정되지 않았습니다. APPID와 APPSECRET을 먼저 설정하세요.",
      "modelHintConfigured": "知域方舟 Cloud 자격 증명이 설정되었습니다. 지원 모델은",
      "modelsSection": {
        "descReady": "知域方舟 Cloud의 네 가지 표준 모델을 등록하여 대화, 검색, 재정렬, 비전에 사용합니다."
      },
      "addModelsDisplayName": {
        "chat": "知域方舟 Cloud 대화",
        "embedding": "知域方舟 Cloud Embedding",
        "rerank": "知域方舟 Cloud ReRank",
        "vllm": "知域方舟 Cloud 비전"
      }
    }
  },
  "envVarSettings": {
    "host": {
      "description": "이 컴퓨터의 스킬에 쓰는 개인 키이며, 知域方舟 시스템이나 배포 설정이 아닙니다."
    },
    "description": "스킬과 샌드박스에 쓰는 개인 키이며, 知域方舟 시스템이나 배포 설정이 아닙니다."
  },
  "conversationLogs": {
    "title": "Conversation Logs",
    "description": "Review all conversations across the workspace (web, embedded iframe, API, and IM). Filter by source, agent, or keyword, and search message content.",
    "tabList": "Session List",
    "tabSearch": "Content Search",
    "filterKeyword": "Keyword",
    "keywordPlaceholder": "Search by session title",
    "filterSource": "Source",
    "filterTime": "Time range",
    "filterAgent": "Agent",
    "sourceAll": "All sources",
    "sourceWeb": "Web",
    "sourceEmbed": "Embed (iframe)",
    "sourceAPI": "API",
    "sourceFeishu": "Feishu",
    "sourceWecom": "WeCom",
    "sourceChannel": "Channel Conversations",
    "colTitle": "Title",
    "colUser": "User",
    "colSource": "Source",
    "colMessages": "Questions",
    "statSessions": "Sessions",
    "statUsers": "Users",
    "statQuestions": "Questions",
    "statAnonymousSessions": "Anonymous Sessions",
    "statAnonymousQuestions": "Anonymous Questions",
    "colCreated": "Created",
    "colAgent": "Agent",
    "colUpdated": "Updated",
    "colActions": "Actions",
    "view": "View",
    "user": "User",
    "assistant": "Assistant",
    "searchPlaceholder": "Search titles or message content",
    "searchButton": "Search",
    "searchResults": "Search Results",
    "totalSessions": "{total} sessions",
    "emptySessions": "No matching sessions",
    "emptyMessages": "This conversation has no messages",
    "emptySearch": "No matching conversation content",
    "drawerTitle": "Conversation Detail",
    "close": "Close",
    "loading": "Loading…",
    "detailError": "Failed to load conversation",
    "detailNoPermission": "This may be another user’s private conversation. Admins can only open channel sessions (embed / IM / API).",
    "colUserFeedback": "User Feedback",
    "colAdminFeedback": "Admin Feedback",
    "fbUp": "Like",
    "fbDown": "Dislike",
    "userFb": "User feedback",
    "addAnnotate": "Annotate",
    "editAnnotate": "Edit annotation",
    "removeAnnotate": "Remove",
    "annotatePlaceholder": "Write a correction or note…",
    "annotateSaved": "Annotation saved",
    "annotateRemoved": "Annotation removed",
    "annotated": "Annotated",
    "save": "Save",
    "cancel": "Cancel",
    "sortLabel": "Sort",
    "sortUpdatedAt": "Updated at",
    "sortCreatedAt": "Created at"
  },
  "auth": {
    "firstTime": "知域方舟가 처음이신가요?",
    "registerSubtitle": "계정을 만들고 知域方舟를 시작하세요"
  },
  "createChat": {
    "title": "안녕하세요, 知域方舟입니다 — 당신의 지식을 손끝에"
  },
  "embedPublish": {
    "originsHint": "知域方舟 주소(B)가 아닌 임베드를 허용할 호스트 웹사이트(A)를 입력하세요. 한 줄에 하나의 Origin(예: https://shop.example.com), 최소 1개. *.example.com 지원.",
    "webhookUrlDesc": "Optional. 知域方舟 POSTs message_sent / message_received events to this HTTPS endpoint.",
    "webhookSecretPlaceholder": "HMAC-SHA256 secret (X-知域方舟-Signature header)"
  },
  "knowledgeEditor": {
    "activity": {
      "viaAssistant": "知域方舟 어시스턴트 경유"
    }
  },
  "chat": {
    "feedback": {
      "like": "도움이 됨",
      "dislike": "도움이 되지 않음",
      "thanks": "피드백 감사합니다",
      "commentPlaceholder": "이유 추가 (선택)",
      "submit": "제출",
      "skip": "건너뛰기"
    },
    "filePushEmpty": "No files pushed",
    "download": "Download",
    "expiresIn": "Expires in {hours}h",
    "pushFailed": "Push failed"
  },
  "system": {
    "versionDescription": "애플리케이션 서비스(知域方舟 App)의 버전 번호",
    "frontendVersionDescription": "UI(知域方舟 UI) 빌드 버전 번호",
    "docreaderVersionDescription": "현재 문서 분석 서비스(知域方舟 Docreader)의 빌드 버전",
    "globalSettings": {
      "userList": {
        "searchPlaceholder": "사용자 이름 또는 이메일로 필터링(현재 페이지)",
        "pageCount": "{shown}개 표시 / 페이지 내 {total}"
      }
    }
  },
  "assistant": {
    "title": "知域方舟 어시스턴트",
    "welcomeDesc": "知域方舟 사용법을 안내하고, 지식과 문서를 정리하며, 에이전트·도구·자동화 설정을 도와드릴 수 있습니다.",
    "help": {
      "title": "知域方舟 어시스턴트가 할 수 있는 일"
    },
    "settingsPages": {
      "weknoracloud": {
        "description": "I can explain which models 知域方舟 Cloud offers, and how to bind and choose them.",
        "q1": "Which models does 知域方舟 Cloud provide?"
      },
      "integration-mcpserver": {
        "description": "I can explain how to expose 知域方舟 as an MCP server, and which tools it offers.",
        "q1": "How do I offer 知域方舟 as an MCP server?"
      },
      "integration-cli": {
        "q1": "How do I install and sign in to the 知域方舟 CLI?"
      },
      "integration-claw": {
        "description": "I can explain how to connect 知域方舟 to Claw, and which skill to install.",
        "q1": "How do I connect 知域方舟 to Claw?"
      }
    },
    "starters": {
      "formats": "知域方舟는 어떤 문서 형식을 지원하나요?",
      "gettingStarted": "知域方舟를 처음 사용할 때 무엇부터 설정해야 하나요?"
    }
  },
  "kbSettings": {
    "parser": {
      "engines": {
        "weknoracloud": {
          "name": "知域方舟 Cloud",
          "desc": "知域方舟 Cloud를 통한 문서 파싱"
        }
      }
    }
  },
  "agentStream": {
    "hostApproval": {
      "titleDenied": "知域方舟가 다음 디렉터리에 접근하려고 합니다"
    },
    "tools": {
      "search知域方舟Docs": "제품 문서 검색",
      "read知域方舟Doc": "제품 문서 읽기"
    }
  },
  "agentEditor": {
    "tools": {
      "pushFiles": "Push Files",
      "pushFilesDesc": "Generate time-limited download links for files in the knowledge base and show them as cards"
    }
  },
  "integrations": {
    "cli": {
      "title": "知域方舟 CLI"
    },
    "api": {
      "capabilityManageModelsHint": "모델 설정, 자격 증명, 연결 테스트 및 知域方舟 Cloud 자격 증명을 관리합니다.",
      "signedFlowDetail": "HMAC secret은 知域方舟와 신뢰할 수 있는 백엔드에만 보관하세요. 요청에 넣거나 브라우저에 배포하지 마세요. 요청 헤더에는 secret이 아니라 해당 secret으로 서명한 JWT 문자열을 넣습니다(발급마다 또는 만료 후 변경). JWT에는 sub(외부 사용자 ID), tenant_id, aud=weknora, exp(최대 24시간)가 필요합니다.",
      "hmacSecretDesc": "知域方舟에 저장된 것과 동일한 secret. 백엔드에서 JWT 서명에만 사용하며 요청 헤더로 보내지 않습니다."
    },
    "chrome": {
      "subtitle": "자체 호스팅 知域方舟와 함께: 사이드바에서 질문하고, 웹 페이지를 클리핑하며, Markdown 메모를 지식베이스에 저장하세요.",
      "steps": {
        "port": {
          "desc": "知域方舟 데스크톱에서는 API 정보에서 고정 포트(예: 37841)를 설정하세요."
        }
      }
    },
    "claw": {
      "title": "知域方舟 Skill",
      "subtitle": "知域方舟 REST API로 문서를 가져오고 하이브리드 검색(벡터+키워드)을 수행합니다. 파일/URL/Markdown 업로드 및 검색에 사용.",
      "installCtaHint": "知域方舟 Skill 설치 · 새 탭에서 열림"
    }
  }
})
