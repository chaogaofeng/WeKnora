import common from './en-US/common.ts'
import auth from './en-US/auth.ts'
import chat from './en-US/chat.ts'
import agent from './en-US/agent.ts'
import knowledge from './en-US/knowledge.ts'
import datasource from './en-US/datasource.ts'
import model from './en-US/model.ts'
import settings from './en-US/settings.ts'
import system from './en-US/system.ts'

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
    "confirmBatch": "Schedule up to {count} eligible waiting documents, oldest first, within the current search?"
  },
  "automation": {
    "description": "Have the 知域方舟 assistant run tasks on a schedule as you. You are notified of results and pending approvals.",
    "addHint": "Or ask the 知域方舟 assistant to set one up",
    "editor": {
      "sections": {
        "basic": {
          "desc": "The 知域方舟 assistant runs each task. To delegate work, name the agents and their assignments in the task."
        }
      }
    }
  },
  "menu": {
    "knowledgeOps": "Knowledge operations"
  },
  "newUserGuide": {
    "steps": {
      "assistant": {
        "title": "Meet the 知域方舟 Assistant",
        "desc": "Ask about 知域方舟 versions, features and setup. Using the current page as context, the assistant can create agents, schedule tasks and organize knowledge on your behalf, within your permissions."
      },
      "welcome": {
        "title": "Welcome to 知域方舟"
      },
      "knowledge": {
        "desc": "Everything starts here: upload documents, web pages or FAQs and 知域方舟 parses and indexes them automatically. Click here to open knowledge bases."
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
        "docker": "Keep a long-lived container per session on this 知域方舟 host; scripts and files stay in that container"
      },
      "dockerHostRisk": "Empty or unix:// uses the Docker daemon on the 知域方舟 host, which is equivalent to root on that machine. Use this only for a private single-node install. Prefer Cube or E2B when multiple workspaces share a host. Remote tcp:// endpoints require a TLS certificate directory.",
      "weknoraTemplateTitle": "知域方舟 standard template",
      "weknoraDockerImage": "知域方舟 standard image",
      "weknoraTemplateOverview": "知域方舟 provides the standard runtime. Templates are discovered after connecting and the standard one is created when missing.",
      "weknoraTemplateDescription": "Includes the Python, Node.js, CLI tools, workspace path, and non-root execution user expected by 知域方舟 skills.",
      "templateLoadHint": "Enter the cluster connection and refresh. Missing 知域方舟 CLI templates are built from the official Hub image. Desktop templates are larger; create them from the row below. After changing DNS or the image, rebuild from that card.",
      "standardTemplateProvisioning": "The 知域方舟 standard template is being created. Refresh shortly to see its status.",
      "templateUntaggedHint": "The builds finished but none carries the default tag, so sandbox creation cannot resolve this template. Delete it in E2B and refresh; 知域方舟 will rebuild it.",
      "weknoraStandardTemplate": "知域方舟 standard template",
      "weknoraDesktopTemplate": "知域方舟 desktop template",
      "replaceStandardTemplateConfirm": "Rebuild the 知域方舟 standard template with the current settings, including DNS. The previous spawnable template is not deleted until the replacement is ready.",
      "desktopTemplateProvisioning": "The 知域方舟 desktop template is being created. Refresh shortly to see its status.",
      "replaceDesktopTemplateConfirm": "Rebuild the 知域方舟 desktop template with the current settings, including DNS. The previous spawnable desktop template is not deleted until the replacement is ready. The CLI template is left untouched.",
      "cubeDnsServersHelp": "Optional. Nameserver IPs written into the 知域方舟 standard template. Leave empty to use the cluster default (commonly 119.29.29.29). If UDP/53 to public resolvers is blocked, use reachable addresses from the Cube host's /etc/resolv.conf, excluding 10/8, 172.16/12, and 192.168/16. Existing standard templates take effect only after Rebuild on the template card.",
      "dockerTlsCertPathHelp": "Directory on the 知域方舟 host holding ca.pem, cert.pem and key.pem. Required for a remote daemon; certificates are mounted by the deployment, never stored here.",
      "dockerIdleTtlHelp": "The Docker daemon has no idle timeout of its own. A container that runs no command for this long is reclaimed by 知域方舟 and rebuilt when the session continues. Empty means 1800 seconds."
    },
    "weknoraCloud": {
      "title": "知域方舟 Cloud",
      "description": "Configure 知域方舟 Cloud APPID and APPSECRET credentials. Credentials are used for model services and document parsing engine.",
      "expired": "知域方舟 Cloud credentials expired",
      "appIdDesc": "知域方舟 Cloud application ID",
      "appSecretDesc": "知域方舟 Cloud application secret",
      "usageSteps": "1. Save APPID and APPSECRET\n2. Register chat, embedding, rerank, and vlm in Cloud Models below\n3. Parser: Knowledge Base Settings → Parser Engine → 知域方舟 Cloud",
      "credentialConfigured": "知域方舟 Cloud credentials configured.",
      "credentialUnconfigured": "知域方舟 Cloud credentials not configured. Please set up APPID and APPSECRET first.",
      "modelHintConfigured": "知域方舟 Cloud credentials configured. See supported models in",
      "modelsSection": {
        "descReady": "Register the four standard 知域方舟 Cloud models for chat, retrieval, reranking, and vision."
      },
      "addModelsDisplayName": {
        "chat": "知域方舟 Cloud Chat",
        "embedding": "知域方舟 Cloud Embedding",
        "rerank": "知域方舟 Cloud ReRank",
        "vllm": "知域方舟 Cloud Vision"
      }
    }
  },
  "envVarSettings": {
    "host": {
      "description": "Personal keys for skills on this computer, not 知域方舟 system or deployment settings."
    },
    "description": "Personal keys for skills and sandboxes, not 知域方舟 system or deployment settings."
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
    "firstTime": "New to 知域方舟?",
    "registerSubtitle": "Create your account and start using 知域方舟"
  },
  "createChat": {
    "title": "Hi, I am 知域方舟 — your knowledge, within reach"
  },
  "embedPublish": {
    "originsHint": "Enter the host websites allowed to embed this channel (A), not the 知域方舟 address (B). One full origin per line, e.g. https://shop.example.com; at least one required. Supports *.example.com.",
    "webhookUrlDesc": "Optional. 知域方舟 POSTs message_sent / message_received events to this HTTPS endpoint.",
    "webhookSecretPlaceholder": "HMAC-SHA256 secret (X-知域方舟-Signature header)"
  },
  "knowledgeEditor": {
    "activity": {
      "viaAssistant": "Via 知域方舟 Assistant"
    }
  },
  "chat": {
    "feedback": {
      "like": "Helpful",
      "dislike": "Not helpful",
      "thanks": "Thanks for your feedback",
      "commentPlaceholder": "Add a reason (optional)",
      "submit": "Submit",
      "skip": "Skip"
    },
    "filePushEmpty": "No files pushed",
    "download": "Download",
    "expiresIn": "Expires in {hours}h",
    "pushFailed": "Push failed"
  },
  "system": {
    "versionDescription": "Version of the application service (知域方舟 App)",
    "frontendVersionDescription": "Build version of the UI (知域方舟 UI)",
    "docreaderVersionDescription": "Build version of the current document parsing service (知域方舟 Docreader)",
    "globalSettings": {
      "userList": {
        "searchPlaceholder": "Filter by username or email (current page)",
        "pageCount": "{shown} shown / {total} on page"
      }
    }
  },
  "assistant": {
    "title": "知域方舟 Assistant",
    "welcomeDesc": "I can answer questions about 知域方舟, organize knowledge and documents, and help set up agents, tools and automations.",
    "help": {
      "title": "What the 知域方舟 assistant can do"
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
      "formats": "Which document formats does 知域方舟 support?",
      "gettingStarted": "What should I set up first in 知域方舟?"
    }
  },
  "kbSettings": {
    "parser": {
      "engines": {
        "weknoracloud": {
          "name": "知域方舟 Cloud",
          "desc": "Document parsing via 知域方舟 Cloud"
        }
      }
    }
  },
  "agentStream": {
    "hostApproval": {
      "titleDenied": "知域方舟 wants to access the following directory"
    },
    "tools": {
      "search知域方舟Docs": "Search product docs",
      "read知域方舟Doc": "Read product doc"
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
      "capabilityManageModelsHint": "Manage model definitions, credentials, connectivity checks, and 知域方舟 Cloud credentials.",
      "signedFlowDetail": "Keep the HMAC secret only on 知域方舟 and your trusted backend—never put it in requests or ship it to browsers. The request header carries the JWT string signed with that secret (it changes on each issuance or after expiry), not the secret itself. JWT must include sub (external user ID), tenant_id, aud=weknora, and exp (max 24h lifetime).",
      "hmacSecretDesc": "Same secret stored in 知域方舟; used only on your backend to sign JWTs—never send it as a request header."
    },
    "chrome": {
      "subtitle": "For self-hosted 知域方舟: ask questions in a sidebar, clip web pages, and save Markdown notes into your knowledge bases while you browse.",
      "steps": {
        "port": {
          "desc": "On 知域方舟 Desktop, set a fixed API port (e.g. 37841) in API Info so the URL stays stable across restarts."
        }
      }
    },
    "claw": {
      "title": "知域方舟 Skill",
      "subtitle": "Import documents and run hybrid retrieval (vector + keyword) via the 知域方舟 REST API—for uploads, URL imports, Markdown entries, and cross-KB search.",
      "installCtaHint": "Install 知域方舟 Skill · opens in a new tab"
    }
  }
})
