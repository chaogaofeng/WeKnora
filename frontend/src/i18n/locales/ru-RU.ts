import common from './ru-RU/common.ts'
import auth from './ru-RU/auth.ts'
import chat from './ru-RU/chat.ts'
import agent from './ru-RU/agent.ts'
import knowledge from './ru-RU/knowledge.ts'
import datasource from './ru-RU/datasource.ts'
import model from './ru-RU/model.ts'
import settings from './ru-RU/settings.ts'
import system from './ru-RU/system.ts'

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
    "confirmBatch": "Запланировать Wiki для максимум {count} ожидающих документов по текущему поиску, начиная с самых старых?"
  },
  "automation": {
    "description": "Помощник 知域方舟 выполняет задачи по расписанию от вашего имени. О результатах и ожидающих подтверждениях вы получите уведомление.",
    "addHint": "Или попросите ассистента 知域方舟 создать её",
    "editor": {
      "sections": {
        "basic": {
          "desc": "Задачи выполняет помощник 知域方舟. Для делегирования укажите в задаче агентов и порученную им работу."
        }
      }
    }
  },
  "menu": {
    "knowledgeOps": "Управление знаниями"
  },
  "newUserGuide": {
    "steps": {
      "assistant": {
        "title": "Знакомьтесь: помощник 知域方舟",
        "desc": "Задавайте вопросы о версиях, функциях и настройке 知域方舟. Учитывая текущую страницу, помощник может создавать агентов, планировать задачи и упорядочивать знания от вашего имени, в пределах ваших прав."
      },
      "welcome": {
        "title": "Добро пожаловать в 知域方舟"
      },
      "knowledge": {
        "desc": "С этого всё начинается: загружайте документы, веб-страницы или FAQ, и 知域方舟 автоматически разберёт и проиндексирует их. Нажмите здесь, чтобы открыть базы знаний."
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
        "docker": "Держит долгоживущий контейнер на каждую сессию на этом хосте 知域方舟; скрипты и файлы остаются в том же контейнере"
      },
      "dockerHostRisk": "Пустое значение или unix:// использует демон Docker на машине 知域方舟 — это равносильно root на этой машине. Только для частной одноузловой установки. Если несколько пространств делят один хост, используйте Cube или E2B. Удалённый tcp:// требует каталог TLS-сертификатов.",
      "weknoraTemplateTitle": "知域方舟 standard template",
      "weknoraDockerImage": "知域方舟 standard image",
      "weknoraTemplateOverview": "知域方舟 provides the standard runtime. Templates are discovered after connecting and the standard one is created when missing.",
      "weknoraTemplateDescription": "Includes the Python, Node.js, CLI tools, workspace path, and non-root execution user expected by 知域方舟 skills.",
      "standardTemplateProvisioning": "The 知域方舟 standard template is being created. Refresh shortly to see its status.",
      "templateUntaggedHint": "Сборки завершены, но ни одна не имеет тега default, поэтому при создании песочницы шаблон не находится. Удалите его в E2B и обновите список — 知域方舟 пересоберёт шаблон.",
      "weknoraStandardTemplate": "Стандартный шаблон 知域方舟",
      "weknoraDesktopTemplate": "Шаблон рабочего стола 知域方舟",
      "replaceStandardTemplateConfirm": "Стандартный шаблон 知域方舟 будет собран заново с текущими настройками, включая DNS. Предыдущий готовый шаблон не удаляется, пока замена не станет готовой к запуску.",
      "desktopTemplateProvisioning": "Шаблон рабочего стола 知域方舟 создаётся. Обновите список чуть позже, чтобы увидеть статус.",
      "replaceDesktopTemplateConfirm": "Шаблон рабочего стола 知域方舟 будет собран заново с текущими настройками, включая DNS. Предыдущий готовый шаблон рабочего стола не удаляется, пока замена не станет готовой к запуску. Шаблон CLI не затрагивается.",
      "cubeDnsServersHelp": "Необязательно. IP nameserver, которые записываются в стандартный шаблон 知域方舟. Пустое значение оставляет значение кластера по умолчанию (обычно 119.29.29.29). Если UDP/53 до публичных резолверов недоступен, укажите достижимые адреса из /etc/resolv.conf хоста Cube, исключая 10/8, 172.16/12 и 192.168/16. Чтобы изменение вступило в силу, на карточке шаблона нажмите «Пересобрать».",
      "dockerTlsCertPathHelp": "Directory on the 知域方舟 host holding ca.pem, cert.pem and key.pem. Required for a remote daemon; certificates are mounted by the deployment, never stored here.",
      "dockerIdleTtlHelp": "The Docker daemon has no idle timeout of its own. A container that runs no command for this long is reclaimed by 知域方舟 and rebuilt when the session continues. Empty means 1800 seconds."
    },
    "weknoraCloud": {
      "title": "知域方舟 Cloud",
      "description": "Настройте учётные данные APPID и APPSECRET для 知域方舟 Cloud. Данные используются для модельных сервисов и движка парсинга документов.",
      "expired": "Учётные данные 知域方舟 Cloud истекли",
      "appIdDesc": "ID приложения 知域方舟 Cloud",
      "appSecretDesc": "Секрет приложения 知域方舟 Cloud",
      "usageSteps": "1. Сохраните APPID и APPSECRET\n2. Добавьте chat, embedding, rerank и vlm в разделе «Облачные модели» ниже\n3. Парсинг: Настройки БЗ → Движок парсинга → 知域方舟 Cloud",
      "credentialConfigured": "Учётные данные 知域方舟 Cloud настроены.",
      "credentialUnconfigured": "Учётные данные 知域方舟 Cloud не настроены. Заполните APPID и APPSECRET.",
      "modelHintConfigured": "Учётные данные 知域方舟 Cloud настроены. Поддерживаемые модели см. в",
      "modelsSection": {
        "descReady": "Зарегистрируйте четыре стандартные модели 知域方舟 Cloud для чата, поиска, реранкинга и зрения."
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
      "description": "Личные ключи для навыков на этом компьютере, а не системные или деплой-настройки 知域方舟."
    },
    "description": "Личные ключи для навыков и песочниц, а не системные или деплой-настройки 知域方舟."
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
    "firstTime": "Впервые в 知域方舟?",
    "registerSubtitle": "Создайте аккаунт и начните работу с 知域方舟"
  },
  "createChat": {
    "title": "Привет, я 知域方舟 — ваши знания всегда под рукой"
  },
  "embedPublish": {
    "originsHint": "Укажите сайты, которым разрешено встраивание (A), а не адрес 知域方舟 (B). Один полный Origin на строку, например https://shop.example.com; минимум один. Поддерживается *.example.com.",
    "webhookUrlDesc": "Optional. 知域方舟 POSTs message_sent / message_received events to this HTTPS endpoint.",
    "webhookSecretPlaceholder": "HMAC-SHA256 secret (X-知域方舟-Signature header)"
  },
  "knowledgeEditor": {
    "activity": {
      "viaAssistant": "Через ассистента 知域方舟"
    }
  },
  "chat": {
    "feedback": {
      "like": "Полезно",
      "dislike": "Не помогло",
      "thanks": "Спасибо за отзыв",
      "commentPlaceholder": "Добавить причину (необязательно)",
      "submit": "Отправить",
      "skip": "Пропустить"
    },
    "filePushEmpty": "No files pushed",
    "download": "Download",
    "expiresIn": "Expires in {hours}h",
    "pushFailed": "Push failed"
  },
  "system": {
    "versionDescription": "Версия сервиса приложения (知域方舟 App)",
    "frontendVersionDescription": "Версия сборки UI (知域方舟 UI)",
    "docreaderVersionDescription": "Версия сборки текущего сервиса обработки документов (知域方舟 Docreader)",
    "globalSettings": {
      "userList": {
        "searchPlaceholder": "Фильтр по имени или почте (на текущей странице)",
        "pageCount": "Показано {shown} / на странице {total}"
      }
    }
  },
  "assistant": {
    "title": "Ассистент 知域方舟",
    "welcomeDesc": "Помогу разобраться в 知域方舟, упорядочить знания и документы, настроить агентов, инструменты и автоматизации.",
    "help": {
      "title": "Что умеет помощник 知域方舟"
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
      "formats": "Какие форматы документов поддерживает 知域方舟?",
      "gettingStarted": "Что нужно настроить в 知域方舟 в первую очередь?"
    }
  },
  "kbSettings": {
    "parser": {
      "engines": {
        "weknoracloud": {
          "name": "知域方舟 Cloud",
          "desc": "Парсинг документов через 知域方舟 Cloud"
        }
      }
    }
  },
  "agentStream": {
    "hostApproval": {
      "titleDenied": "知域方舟 хочет получить доступ к следующему каталогу"
    },
    "tools": {
      "search知域方舟Docs": "Поиск в документации",
      "read知域方舟Doc": "Чтение документации"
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
      "capabilityManageModelsHint": "Управление конфигурациями моделей, учётными данными, проверками подключения и данными 知域方舟 Cloud.",
      "signedFlowDetail": "HMAC secret храните только в 知域方舟 и на доверенном backend — не передавайте в запросах и не отдавайте браузеру. В заголовке запроса передаётся JWT, подписанный этим secret (меняется при каждой выдаче или после истечения), а не сам secret. JWT должен содержать sub (ID внешнего пользователя), tenant_id, aud=weknora и exp (не более 24 ч).",
      "hmacSecretDesc": "Тот же secret, что в 知域方舟; только для подписи JWT на backend — не отправляйте его в заголовке запроса."
    },
    "chrome": {
      "subtitle": "Для self-hosted 知域方舟: вопросы в боковой панели, клиппинг страниц и Markdown-заметки в базы знаний прямо при просмотре.",
      "steps": {
        "port": {
          "desc": "В 知域方舟 Desktop задайте фиксированный порт API (например 37841) в API-информации."
        }
      }
    },
    "claw": {
      "title": "知域方舟 Skill",
      "subtitle": "Импорт документов и гибридный поиск (вектор + ключевые слова) через REST API 知域方舟 — загрузки, URL, Markdown и поиск.",
      "installCtaHint": "Установка 知域方舟 Skill · откроется в новой вкладке"
    }
  }
})
