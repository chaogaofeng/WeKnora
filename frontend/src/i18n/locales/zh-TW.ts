import common from './zh-TW/common.ts'
import auth from './zh-TW/auth.ts'
import chat from './zh-TW/chat.ts'
import agent from './zh-TW/agent.ts'
import knowledge from './zh-TW/knowledge.ts'
import datasource from './zh-TW/datasource.ts'
import model from './zh-TW/model.ts'
import settings from './zh-TW/settings.ts'
import system from './zh-TW/system.ts'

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
    "confirmBatch": "依目前搜尋範圍，從等待最久的資料開始，安排最多 {count} 份 Wiki 待辦？"
  },
  "modelCatalog": {
    "description": "模型目錄決定新增模型時可選的模型清單，以及脈絡視窗、是否支持思考等預設參數。在這裡修改後，所有空間立即生效。",
    "levelsNeedReasoning": "開啟「支持思考」後可設定。",
    "levelsUnsupported": "該廠商介面不支持分級思考。",
    "reasoning": "支持思考",
    "jsonHint": "只寫需要修改的欄位，刪除欄位即復原預設。憑據、請求頭和環境變數引用請在模型設定或部署檔案中維護；圖示僅支持行內 SVG；最大 1 MiB。"
  },
  "automation": {
    "description": "讓 知域方舟 助手按排程以你的身分執行任務，結果與待審批事項會通知你。",
    "addHint": "也可以直接請 知域方舟 助手幫你建立",
    "editor": {
      "sections": {
        "basic": {
          "desc": "任務由 知域方舟 助手執行。需要其他智慧代理時，請在任務中寫明委派對象與工作。"
        }
      }
    }
  },
  "localBrowser": {
    "extensionMinVersion": "需要 BrowserSkill v{version} 及以上版本，支持 Chrome 和 Edge。"
  },
  "menu": {
    "knowledgeOps": "Knowledge operations"
  },
  "newUserGuide": {
    "steps": {
      "assistant": {
        "title": "認識 知域方舟 助手",
        "desc": "可以詢問 知域方舟 的版本、功能與設定，也可以結合目前頁面，以你的身分建立智慧代理、設定定時任務或整理知識。"
      },
      "welcome": {
        "title": "歡迎使用 知域方舟"
      },
      "knowledge": {
        "desc": "知識庫是一切的起點：上傳文件、網頁或 FAQ，知域方舟 會自動解析並建立索引。點擊這裡進入知識庫。"
      }
    }
  },
  "contextualGuide": {
    "kbCreate": {
      "steps": {
        "embedding": {
          "desc": "將文字轉為向量以支持語義檢索。與上方索引策略中的「向量/關鍵字檢索」配合使用。"
        }
      }
    },
    "kbDetail": {
      "steps": {
        "intro": {
          "desc": "新增第一份資料後，才能基於它進行檢索與對話。支持拖曳上傳多種文件格式。"
        }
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
    },
    "videosFilteredNoVLM": "已跳過 {count} 個影片檔案（暫不支持影片上傳）",
    "urlTip": "支持匯入各類網頁內容，系統會自動提取和解析網頁中的文字內容",
    "operationNotSupportedForType": "當前知識庫類型不支持該操作"
  },
  "agent": {
    "features": {
      "webSearch": "支持網路搜尋",
      "mcp": "支持MCP服務"
    },
    "editor": {
      "reasoningEffortUnsupported": "當前所選模型不支持思考，除「關閉」外的選項將被忽略。"
    },
    "selector": {
      "capabilitySupported": "支持",
      "capabilityUnsupported": "不支持"
    }
  },
  "settings": {
    "sandbox": {
      "dockerHostRisk": "留空或 unix:// 會使用 知域方舟 所在機器的 Docker 守護行程，權限等同該機 root，只適合私有化單機。多套空間共用同一主機時請改用 Cube 或 E2B。遠程 tcp:// 必須填寫 TLS 證書目錄。",
      "allowOutHelp": "支持 IPv4、CIDR、域名和單層通配 *.example.com（通配不比對主域）。",
      "denyOutPlaceholder": "僅支持 IP / CIDR，例如 169.254.169.254/32",
      "denyOutHelp": "拒絕只按目的 IP 比對，因此不支持域名。",
      "weknoraTemplateTitle": "知域方舟 標準模板",
      "weknoraDockerImage": "知域方舟 標準映像",
      "weknoraTemplateOverview": "知域方舟 負責提供標準運行環境。連結叢集後會自動發現模板，缺少標準模板時自動建立。",
      "weknoraTemplateDescription": "包含 知域方舟 技能所需的 Python、Node.js、CLI 工具、工作目錄和非 root 執行使用者。",
      "standardTemplateProvisioning": "已開始在叢集中建立 知域方舟 標準模板，請稍後重新整理查看狀態",
      "templateUntaggedHint": "建構已完成，但沒有建構帶 default 標籤，建立沙箱時無法解析。請在 E2B 刪除該模板，重新整理後 知域方舟 會重新建構。",
      "weknoraStandardTemplate": "知域方舟 標準模板",
      "weknoraDesktopTemplate": "知域方舟 桌面模板",
      "replaceStandardTemplateConfirm": "將用當前設定（含 DNS）重建 知域方舟 標準模板。新模板就緒前不會刪除仍可啟動的舊模板。",
      "desktopTemplateProvisioning": "已開始在叢集中建立 知域方舟 桌面模板，請稍後重新整理查看狀態",
      "replaceDesktopTemplateConfirm": "將用當前設定（含 DNS）重建 知域方舟 桌面模板。新模板就緒前不會刪除仍可啟動的舊桌面模板，也不會刪除標準（CLI）模板。",
      "cubeDnsServersHelp": "可選。寫入 知域方舟 標準模板的 nameserver（須為 IP）。留空則使用叢集預設（常見 119.29.29.29）。私網或雲上 UDP 53 出不去時，填 Cube 宿主機 /etc/resolv.conf 裡能用的地址，並避開 10/8、172.16/12、192.168/16。已有標準模板需在模板卡片上點「重建」才會生效。",
      "dockerTlsCertPathHelp": "知域方舟 所在主機上包含 ca.pem、cert.pem、key.pem 的目錄。遠程守護行程必填，證書不入庫，由部署方掛載。",
      "dockerIdleTtlHelp": "Docker 守護行程本身沒有空閒超時。容器多久沒有執行任何命令就會被 知域方舟 回收，會話繼續時重建。留空按 1800 秒。",
      "skillInstallerModelHint": "安裝技能時由內建安裝智慧代理呼叫。請選擇支持工具呼叫的對話模型。"
    },
    "capabilityUnavailable": "當前部署不支持此功能，已返回可用頁面。",
    "weknoraCloud": {
      "title": "知域方舟 Cloud",
      "description": "設定 知域方舟 Cloud 的 APPID 和 APPSECRET 憑證。憑證用於模型服務和文件解析引擎。",
      "expired": "知域方舟 Cloud 憑證已失效",
      "appIdDesc": "知域方舟 Cloud 的應用 ID",
      "appSecretDesc": "知域方舟 Cloud 的應用金鑰",
      "usageSteps": "1. 填寫並儲存 APPID / APPSECRET\n2. 在下方「雲模型接入」中按行新增 chat、embedding、rerank、vlm\n3. 文件解析：知識庫設定 → 解析引擎，選擇 知域方舟 Cloud 引擎",
      "credentialConfigured": "知域方舟 Cloud 憑證已設定",
      "credentialUnconfigured": "尚未設定 知域方舟 Cloud 憑證，請先填寫 APPID 和 APPSECRET。",
      "modelHintConfigured": "知域方舟 Cloud 憑證已設定。支持的模型可參考",
      "modelsSection": {
        "descReady": "將 知域方舟 Cloud 提供的四類標準模型註冊到當前空間，用於對話、向量檢索、重排序與多模態理解。"
      },
      "addModelsDisplayName": {
        "chat": "知域方舟 Cloud 對話",
        "embedding": "知域方舟 Cloud Embedding",
        "rerank": "知域方舟 Cloud ReRank",
        "vllm": "知域方舟 Cloud 視覺"
      }
    },
    "parser": {
      "supportedFileTypes": "支持檔案類型"
    },
    "storage": {
      "cosDesc": "騰訊雲物件存儲服務，適合公有雲部署，支持 CDN 加速。"
    }
  },
  "webSearchSettings": {
    "proxyUrlPlaceholder": "例如 http://proxy.example.com:3128（可選，僅支持 http/https）"
  },
  "envVarSettings": {
    "host": {
      "description": "給本機技能用的個人金鑰，不是 知域方舟 的系統或部署設定。"
    },
    "description": "給技能和沙箱用的個人金鑰，不是 知域方舟 的系統或部署設定。"
  },
  "chatHistorySettings": {
    "enableDescription": "開啟後，新的對話訊息將自動索引到知識庫，支持向量搜尋"
  },
  "conversationLogs": {
    "title": "會話日誌",
    "description": "查看全空間的歷史對話（網頁、嵌入 iframe、API、IM）。支援依來源、智慧代理、關鍵字篩選，並搜尋對話內容。",
    "tabList": "會話列表",
    "tabSearch": "內容搜尋",
    "filterKeyword": "關鍵字",
    "keywordPlaceholder": "依會話標題搜尋",
    "filterSource": "來源",
    "filterTime": "時間範圍",
    "filterAgent": "智慧代理",
    "sourceAll": "全部來源",
    "sourceWeb": "網頁",
    "sourceEmbed": "嵌入(iframe)",
    "sourceAPI": "API",
    "sourceFeishu": "飛書",
    "sourceWecom": "企業微信",
    "sourceChannel": "渠道會話",
    "colTitle": "標題",
    "colUser": "使用者",
    "colSource": "來源",
    "colMessages": "提問數",
    "statSessions": "會話總數",
    "statUsers": "使用者總數",
    "statQuestions": "提問數",
    "statAnonymousSessions": "匿名會話",
    "statAnonymousQuestions": "匿名提問",
    "colCreated": "建立時間",
    "colAgent": "智慧代理",
    "colUpdated": "更新時間",
    "colActions": "操作",
    "view": "查看",
    "user": "使用者",
    "assistant": "助手",
    "searchPlaceholder": "搜尋標題或內容",
    "searchButton": "搜尋",
    "searchResults": "搜尋結果",
    "totalSessions": "共 {total} 個會話",
    "emptySessions": "沒有符合的會話",
    "emptyMessages": "該會話暫無訊息",
    "emptySearch": "沒有符合的對話內容",
    "drawerTitle": "對話詳情",
    "close": "關閉",
    "loading": "載入中…",
    "detailError": "載入對話失敗",
    "detailNoPermission": "該會話可能是其他使用者的私有對話，管理員僅可查看渠道會話（嵌入/IM/API）。",
    "colUserFeedback": "使用者回饋",
    "colAdminFeedback": "管理員回饋",
    "fbUp": "讚",
    "fbDown": "倒讚",
    "userFb": "使用者回饋",
    "addAnnotate": "標註",
    "editAnnotate": "編輯標註",
    "removeAnnotate": "移除",
    "annotatePlaceholder": "寫入糾正 / 備註…",
    "annotateSaved": "標註已儲存",
    "annotateRemoved": "標註已移除",
    "annotated": "已標註",
    "save": "儲存",
    "cancel": "取消",
    "sortLabel": "排序",
    "sortUpdatedAt": "更新時間",
    "sortCreatedAt": "建立時間"
  },
  "auth": {
    "firstTime": "首次使用 知域方舟？",
    "registerSubtitle": "建立帳戶並開始使用 知域方舟"
  },
  "manualEditor": {
    "form": {
      "contentPlaceholder": "支持 Markdown 語法，可使用 # 標題、清單、程式碼塊等"
    }
  },
  "createChat": {
    "title": "Hi，我是 知域方舟，讓你的知識觸手可及"
  },
  "knowledgeList": {
    "subtitle": "管理和組織您的知識庫，支持文件型和問答型知識庫"
  },
  "embedPublish": {
    "originsHint": "填寫允許內嵌的宿主網站來源（A），不是 知域方舟 地址（B）。每行一個完整 Origin，如 https://shop.example.com；至少一項，支持 *.example.com 子域通配",
    "webhookUrlDesc": "可選。訪客發訊息與助手回覆完成時，知域方舟 會向該 HTTPS 地址 POST 事件（message_sent / message_received）。",
    "webhookSecretPlaceholder": "用於 HMAC-SHA256 簽章（X-知域方舟-Signature）"
  },
  "knowledgeEditor": {
    "activity": {
      "viaAssistant": "經 知域方舟 助手"
    },
    "basic": {
      "typeDescription": "FAQ 類型適合結構化問答資料；文件型支持檔案解析與切塊；Wiki 類型由 LLM 自動建構互鏈知識頁面。"
    },
    "indexing": {
      "searchDesc": "對文件進行切塊、向量化和關鍵字索引，支持混合檢索",
      "graphDesc": "提取實體和關係，建構知識圖譜支持圖譜檢索",
      "lockedTip": "知識庫已有內容，索引策略暫不支持調整。如需變更，請先清空知識庫。"
    },
    "wikiBrowser": {
      "editContentPlaceholder": "Markdown 正文，支持 [[頁面連結]] 語法"
    },
    "document": {
      "subtitle": "支持點擊或拖曳上傳，多格式文件自動解析並智慧切塊，快速建構可檢索的知識庫"
    },
    "faq": {
      "subtitle": "結構化問答管理，支持標準問、相似問和反例，精準比對使用者查詢，提升問答準確率",
      "answerPlaceholder": "請輸入答案內容，支持多行文字，按 Ctrl+Enter 或點擊按鈕新增"
    },
    "faqImport": {
      "fileTip": "支持 JSON / CSV / Excel。CSV/Excel 表頭：標籤(必填)、問題(必填)、相似問題(選填-多個用##分隔)、反例問題(選填-多個用##分隔)、機器人回答(必填-多個用##分隔)、是否全部回覆(選填-預設FALSE)、是否停用(選填-預設FALSE)、是否禁止被推薦(選填-預設False 可被推薦)。也支持舊錶頭「分類」及舊格式：standard_question、answers、similar_questions、negative_questions",
      "unsupportedFormat": "暫不支持該檔案格式"
    },
    "chunking": {
      "tokenLimitDescription": "每個切塊的硬性 Token 上限（0-8192）。0 = 關閉（僅按字符數）。當內嵌模型 Token 上限較小時啟用：MiniLM (256 tok) 用 200，BGE/Cohere (512 tok) 用 400。現代內嵌器（OpenAI、Voyage、Jina-v3）支持 >2000 tokens，保持 0 即可。"
    },
    "multimodal": {
      "description": "設定影像內容理解能力，啟用後支持圖片等非文字內容的解析和檢索"
    },
    "asr": {
      "description": "設定語音辨識（ASR），啟用後可上傳音訊檔案並整段轉寫為文字（常見格式：mp3、wav、m4a、flac、ogg 等）。暫不支持影片上傳。"
    },
    "advanced": {
      "multimodal": {
        "imageAttrsSchemaDescription": "模型會觀察以下屬性（由後端登錄檔定義）以驅動 OCR 策略"
      }
    }
  },
  "chat": {
    "feedback": {
      "like": "有幫助",
      "dislike": "沒幫助",
      "thanks": "感謝你的回饋",
      "commentPlaceholder": "補充原因（可選）",
      "submit": "提交",
      "skip": "跳過"
    },
    "sandbox": {
      "desktopUnsupported": "當前沙箱設定不支持桌面。需要在工作區沙箱設定的模板清單裡選中帶桌面的映像，且後端為 Cube 或 E2B。",
      "unsupported": "當前沙箱後端不支持交互終端"
    },
    "filePushEmpty": "No files pushed",
    "download": "Download",
    "expiresIn": "Expires in {hours}h",
    "pushFailed": "Push failed",
    "imageTypeSizeError": "僅支持 JPG/PNG/GIF/WEBP 格式，單張不超過 10MB",
    "imageUploadTooltip": "上傳圖片（支持貼上/拖曳）",
    "attachmentTypeNotSupported": "不支持的檔案類型：{name}"
  },
  "system": {
    "versionDescription": "當前應用服務（知域方舟 App）的版本號",
    "frontendVersionDescription": "當前 UI 界面（知域方舟 UI）的建構版本號",
    "docreaderVersionDescription": "目前文件解析服務（知域方舟 Docreader）的建構版本號",
    "globalSettings": {
      "runtime": {
        "description": "後台任務佇列的實時負載，以及各獨立 worker 池的每實例併發設定。支持查看任務明細和安全管理，每 5 秒自動重新整理。",
        "tasks": {
          "unavailable": "當前部署不支持查看任務明細",
          "guides": {
            "scheduled": "定時任務可提前立即執行；支持業務取消的文件任務也可以安全終止。"
          }
        }
      },
      "userList": {
        "searchPlaceholder": "依使用者名稱或郵箱篩選（目前頁面）",
        "pageCount": "{shown} 筆 / 本頁 {total}"
      }
    }
  },
  "error": {
    "unsupportedFileType": "不支持的檔案類型！"
  },
  "model": {
    "reasoning": {
      "levelDescriptions": {
        "xhigh": "超高強度思考（僅部分模型支持）",
        "max": "最大思考預算（僅部分模型支持）"
      }
    },
    "editor": {
      "resolved": {
        "noThinking": "該模型不支持思考"
      },
      "dimensionOverrideDesc": "僅在確認該模型支持 dimensions 參數時開啟；預設只使用檢測到的實際維度。",
      "supportsVisionLabel": "支持視覺/多模態",
      "supportsVisionDesc": "模型是否支持圖片等多模態輸入",
      "unsupportedModelType": "不支持的模型類型",
      "ollamaNotSupportRerank": "Ollama 不支持 ReRank 模型，請使用遠程介面設定"
    }
  },
  "theme": {
    "themeDescription": "選擇界面的顯示主題，支持跟隨系統自動切換"
  },
  "agentSettings": {
    "systemPrompt": {
      "desc": "設定 Agent 的系統提示語，支持預留位置模板。預留位置會在運行時自動取代為實際內容。"
    }
  },
  "modelSettings": {
    "description": "管理不同類型的 AI 模型，支持 Ollama 本地模型和遠程 API"
  },
  "mcpServiceDialog": {
    "codeImport": {
      "errors": {
        "stdioUnsupported": "暫不支持 stdio（command/args）設定，請使用帶 url 的遠程設定"
      }
    }
  },
  "preview": {
    "unsupported": "該檔案類型暫不支持線上預覽",
    "audioNotSupported": "您的瀏覽器不支持音訊播放",
    "videoNotSupported": "您的瀏覽器不支持影片播放"
  },
  "assistant": {
    "title": "知域方舟 助手",
    "welcomeDesc": "我可以解答 知域方舟 的使用問題，整理知識與文件，幫你設定智慧代理、工具和自動化。",
    "help": {
      "title": "知域方舟 助手能做什麼"
    },
    "settingsPages": {
      "userprofile": {
        "q1": "我的帳號信息在哪裡改？"
      },
      "weknoracloud": {
        "description": "我可以說明 知域方舟 Cloud 能提供哪些模型，以及怎樣開通和選用。",
        "q1": "知域方舟 Cloud 能提供哪些模型？"
      },
      "integration-mcpserver": {
        "description": "我可以說明怎樣把 知域方舟 作為 MCP 服務提供出去，以及會暴露哪些工具。",
        "q1": "怎樣把 知域方舟 作為 MCP 服務提供出去？",
        "q2": "外部客戶端要怎樣連線？"
      },
      "integration-cli": {
        "q1": "怎樣安裝並登入 知域方舟 CLI？"
      },
      "integration-claw": {
        "description": "我可以說明怎樣把 知域方舟 接到 Claw，以及需要安裝哪個技能。",
        "q1": "怎樣把 知域方舟 接到 Claw？"
      }
    },
    "starters": {
      "formats": "知域方舟 支援哪些文件格式？",
      "gettingStarted": "第一次使用 知域方舟，應該先設定什麼？",
      "wikiSources": "這篇 Wiki 的結論有哪些來源支持？"
    }
  },
  "kbSettings": {
    "parser": {
      "engines": {
        "weknoracloud": {
          "name": "知域方舟 Cloud",
          "desc": "使用 知域方舟 Cloud 進行文件解析"
        },
        "markitdown": {
          "desc": "Microsoft MarkItDown 文件轉換工具（支持 PDF/Office/HTML 等）"
        }
      }
    }
  },
  "agentStream": {
    "hostApproval": {
      "titleDenied": "知域方舟 想要存取以下目錄"
    },
    "tools": {
      "search知域方舟Docs": "搜尋產品文件",
      "read知域方舟Doc": "閱讀產品文件"
    }
  },
  "agentEditor": {
    "desc": {
      "thinking": "啟用模型的擴展思考能力（需要模型支持）"
    },
    "tools": {
      "readDocumentDesc": "讀取文件元資料與切塊內容，支持分頁和文內尋找",
      "pushFiles": "Push Files",
      "pushFilesDesc": "Generate time-limited download links for files in the knowledge base and show them as cards"
    },
    "im": {
      "description": "將智慧代理接入即時通訊平台，支持企業微信、飛書、Slack、Telegram、釘釘、Mattermost、微信、QQBot 和雲之家",
      "dingtalkCardTemplateIdHint": "在 open-dev.dingtalk.com/fe/card 建立 AI 卡片模板，啟用後支持打字機效果的流式輸出",
      "yunzhijiaModeHint": "支持 Webhook 和 WebSocket；WebSocket 模式無需設定公網回呼地址。",
      "mattermostModeHint": "Mattermost 僅支持 Webhook（出站 Webhook + Bot Token）。",
      "wechatHint": "需要 iOS 微信 8.0.70+ 版本，僅支持單聊訊息"
    },
    "agentType": {
      "kbMismatch": {
        "dataAnalysis": "需啟用 RAG（不支持 FAQ）"
      }
    },
    "fileTypes": {
      "label": "支持的檔案類型",
      "desc": "限制可選擇的檔案類型，留空表示支持所有類型"
    }
  },
  "datasource": {
    "noResourcesDesc_seafile": "該權杖能存取的資料庫為空，或全部為加密資料庫（不支持同步）",
    "connectorDesc": {
      "ima": "同步騰訊 IMA 知識庫中的文件、筆記與檔案（暫不支持 AI 會話與影片解析）"
    },
    "drive": {
      "folderTokenRequired": "請輸入具體資料夾的 folder_token，不支持雲空間根目錄"
    },
    "field": {
      "feedUrlsHint": "每行一個 RSS / Atom 訂閱源地址，支持同時填寫多個"
    },
    "confluence": {
      "cloudFolderLimitation": "Confluence Cloud 暫不支持在此列出空間頂層資料夾等容器下的頁面；選擇整個空間仍會同步它們。"
    },
    "comingSoon": "即將支持"
  },
  "integrations": {
    "cli": {
      "title": "知域方舟 CLI",
      "installDesc": "目前支持源碼建構，需要 Git 和 Go 1.26+。以下示例適用於 macOS / Linux，PATH 設定僅在當前終端生效；長期使用請將二進位放入 PATH 目錄。",
      "mcpDesc": "完成登入後，將以下設定新增到支持 stdio 的 MCP 用戶端。若用戶端無法找到 weknora，請將 command 改為二進位的絕對路徑。"
    },
    "mcpserver": {
      "tools": {
        "list_knowledge_basesDesc": "返回端點範圍內的知識庫及其支持的檢索方式",
        "askDesc": "運行端點設定的預設 Agent，返回帶引用的完整回答，支持多輪續聊"
      }
    },
    "api": {
      "capabilityManageModelsHint": "允許管理模型設定、模型憑據、模型連通性測試和 知域方舟 Cloud 憑據。",
      "signedFlowDetail": "HMAC 金鑰僅儲存在 知域方舟 與你的可信後端，切勿放入請求或下發給瀏覽器。請求頭裡傳的是用該金鑰籤出的 JWT 字符串（每次籤發或過期後會變），不是金鑰本身。JWT 須包含 sub（外部使用者 ID）、tenant_id、aud=weknora、exp（有效期不超過 24 小時）。",
      "hmacSecretDesc": "與 知域方舟 儲存的同一份金鑰；僅用於後端籤發 JWT，不要作為請求頭髮送。"
    },
    "chrome": {
      "subtitle": "配合 知域方舟 自建服務使用：在任意網頁側邊欄提問、剪藏內容、Markdown 速記，將瀏覽中的知識沉澱到你的知識庫。",
      "capabilities": {
        "qa": {
          "desc": "側邊欄對話面板，支持多知識庫切換與快速/深度/精確三種回答模式，邊瀏覽邊提問不打斷工作流程。"
        }
      },
      "steps": {
        "port": {
          "desc": "使用 知域方舟 桌面版時，在 API 資訊中設定固定連接埠（如 37841），避免每次啟動後地址變化導致外掛斷連。"
        }
      }
    },
    "claw": {
      "title": "知域方舟 Skill",
      "subtitle": "透過 知域方舟 REST API 匯入文件並執行混合檢索（向量 + 關鍵字）。適用於上傳檔案/URL/Markdown 到知識庫、跨庫檢索與瀏覽知識內容。",
      "capabilities": {
        "url": {
          "desc": "透過 URL 抓取網頁內容並寫入知識庫，支持解析狀態輪詢。"
        }
      },
      "installCtaHint": "安裝 知域方舟 Skill · 將在新分頁打開"
    }
  }
})
