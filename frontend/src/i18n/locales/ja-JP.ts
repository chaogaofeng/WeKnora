import common from './ja-JP/common.ts'
import auth from './ja-JP/auth.ts'
import chat from './ja-JP/chat.ts'
import agent from './ja-JP/agent.ts'
import knowledge from './ja-JP/knowledge.ts'
import datasource from './ja-JP/datasource.ts'
import model from './ja-JP/model.ts'
import settings from './ja-JP/settings.ts'
import system from './ja-JP/system.ts'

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
    "confirmBatch": "現在の検索範囲で、待機時間の長い資料から最大 {count} 件の Wiki 処理を予約しますか？"
  },
  "automation": {
    "description": "知域方舟 アシスタントがあなたに代わって定期的にタスクを実行します。結果と承認待ちの操作を通知します。",
    "addHint": "知域方舟 アシスタントに作成を頼むこともできます",
    "editor": {
      "sections": {
        "basic": {
          "desc": "知域方舟 アシスタントがタスクを実行します。他のエージェントに委任する場合は、タスクに委任先と作業内容を記載してください。"
        }
      }
    }
  },
  "menu": {
    "knowledgeOps": "ナレッジ運用"
  },
  "newUserGuide": {
    "steps": {
      "assistant": {
        "title": "知域方舟 アシスタントのご紹介",
        "desc": "知域方舟 のバージョン、機能、設定について質問できます。現在のページをもとに、あなたの権限でエージェントの作成、定期タスクの設定、ナレッジの整理も行えます。"
      },
      "welcome": {
        "title": "知域方舟へようこそ"
      },
      "knowledge": {
        "desc": "すべてはここから始まります。ドキュメント、Webページ、FAQをアップロードすると、知域方舟が自動で解析してインデックスを作成します。ここをクリックしてナレッジベースを開いてください。"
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
        "docker": "この知域方舟ホスト上でセッションごとに長時間稼働するコンテナを保持します。スクリプトとファイルはそのコンテナ内に残ります"
      },
      "dockerHostRisk": "空欄またはunix://を指定すると知域方舟ホストのDockerデーモンを使用します。これはそのマシンのroot権限に相当します。単一ノードのプライベート環境でのみ使用してください。複数のワークスペースがホストを共有する場合はCubeまたはE2Bを推奨します。リモートのtcp://エンドポイントにはTLS証明書ディレクトリが必要です。",
      "weknoraTemplateTitle": "知域方舟標準テンプレート",
      "weknoraDockerImage": "知域方舟標準イメージ",
      "weknoraTemplateOverview": "知域方舟が標準ランタイムを提供します。テンプレートは接続後に検出され、存在しない場合は標準テンプレートが作成されます。",
      "weknoraTemplateDescription": "知域方舟のスキルが必要とするPython、Node.js、CLIツール、ワークスペースパス、非root実行ユーザが含まれます。",
      "standardTemplateProvisioning": "知域方舟標準テンプレートを作成しています。しばらくしてから更新してステータスを確認してください。",
      "templateUntaggedHint": "ビルドは完了しましたが、デフォルトタグが付いたものがないため、サンドボックス作成時にこのテンプレートを解決できません。E2Bで削除して更新すると、知域方舟が再構築します。",
      "weknoraStandardTemplate": "知域方舟標準テンプレート",
      "weknoraDesktopTemplate": "知域方舟デスクトップテンプレート",
      "replaceStandardTemplateConfirm": "DNSを含む現在の設定で知域方舟標準テンプレートを再構築します。既存の起動可能なテンプレートは、新しいテンプレートの準備が整うまで削除されません。",
      "desktopTemplateProvisioning": "知域方舟デスクトップテンプレートを作成しています。しばらくしてから更新してステータスを確認してください。",
      "replaceDesktopTemplateConfirm": "DNSを含む現在の設定で知域方舟デスクトップテンプレートを再構築します。既存の起動可能なデスクトップテンプレートは、新しいテンプレートの準備が整うまで削除されません。CLIテンプレートは変更しません。",
      "cubeDnsServersHelp": "任意。知域方舟標準テンプレートに書き込まれるネームサーバのIPです。空欄の場合はクラスタのデフォルト（通常は119.29.29.29）を使用します。パブリックリゾルバへのUDP/53がブロックされている場合は、Cubeホストの/etc/resolv.confから到達可能なアドレス（10/8、172.16/12、192.168/16を除く）を指定してください。既存の標準テンプレートには、テンプレートカードで「再構築」を実行した後にのみ反映されます。",
      "dockerTlsCertPathHelp": "知域方舟ホスト上でca.pem、cert.pem、key.pemを格納しているディレクトリです。リモートデーモンでは必須です。証明書はデプロイ側でマウントされ、ここには保存されません。",
      "dockerIdleTtlHelp": "Dockerデーモン自体にはアイドルタイムアウトがありません。この時間コマンドが実行されなかったコンテナは知域方舟が回収し、セッションが続く場合は再作成します。空欄の場合は1800秒です。"
    },
    "weknoraCloud": {
      "title": "知域方舟 Cloud",
      "description": "知域方舟 CloudのAPPIDとAPPSECRETを設定します。この認証情報はモデルサービスとドキュメント解析エンジンで使用されます。",
      "expired": "知域方舟 Cloudの認証情報が無効になりました",
      "appIdDesc": "知域方舟 CloudのアプリケーションID",
      "appSecretDesc": "知域方舟 Cloudのアプリケーションシークレット",
      "usageSteps": "1. APPIDとAPPSECRETを保存\\\n2. 下の「クラウドモデル」でチャット、埋め込み、リランク、vlmを登録\\\n3. 解析エンジン: ナレッジベース設定 → 解析エンジン → 知域方舟 Cloud",
      "credentialConfigured": "知域方舟 Cloudの認証情報は設定済みです。",
      "credentialUnconfigured": "知域方舟 Cloudの認証情報が未設定です。先にAPPIDとAPPSECRETを設定してください。",
      "modelHintConfigured": "知域方舟 Cloudの認証情報は設定済みです。対応モデルは以下を参照してください:",
      "modelsSection": {
        "descReady": "チャット、検索、リランク、画像理解（VLM）の4種類の知域方舟 Cloud標準モデルを登録します。"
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
      "description": "このコンピューター上のスキルで使う個人用のキーです。知域方舟のシステム設定やデプロイ設定ではありません。"
    },
    "description": "スキルとサンドボックスで使う個人用のキーです。知域方舟のシステム設定やデプロイ設定ではありません。"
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
    "firstTime": "知域方舟は初めてですか？",
    "registerSubtitle": "アカウントを作成して知域方舟を使い始めましょう"
  },
  "createChat": {
    "title": "こんにちは、知域方舟です。あなたのナレッジを、すぐそばに"
  },
  "embedPublish": {
    "originsHint": "知域方舟 の URL（B）ではなく、埋め込みを許可するホストサイト（A）を入力します。1 行に 1 つの Origin（例: https://shop.example.com）。1 件以上必須。*.example.com に対応。",
    "webhookUrlDesc": "任意。知域方舟がmessage_sent / message_receivedイベントをこのHTTPSエンドポイントにPOSTします。",
    "webhookSecretPlaceholder": "HMAC-SHA256シークレット（X-知域方舟-Signatureヘッダー）"
  },
  "knowledgeEditor": {
    "activity": {
      "viaAssistant": "知域方舟 アシスタント経由"
    }
  },
  "chat": {
    "feedback": {
      "like": "役に立った",
      "dislike": "役に立たなかった",
      "thanks": "フィードバックありがとうございます",
      "commentPlaceholder": "理由を追加（任意）",
      "submit": "送信",
      "skip": "スキップ"
    },
    "filePushEmpty": "No files pushed",
    "download": "Download",
    "expiresIn": "Expires in {hours}h",
    "pushFailed": "Push failed"
  },
  "system": {
    "versionDescription": "アプリケーションサービス（知域方舟 App）のバージョン",
    "frontendVersionDescription": "UI（知域方舟 UI）のビルドバージョン",
    "docreaderVersionDescription": "現在の文書解析サービス（知域方舟 Docreader）のビルドバージョン",
    "globalSettings": {
      "userList": {
        "searchPlaceholder": "ユーザー名またはメールで絞り込み（現在ページ）",
        "pageCount": "{shown} 件表示 / ページ内 {total}"
      }
    }
  },
  "assistant": {
    "title": "知域方舟 アシスタント",
    "welcomeDesc": "知域方舟 の使い方、ナレッジやドキュメントの整理、エージェント・ツール・自動化の設定をお手伝いします。",
    "help": {
      "title": "知域方舟 アシスタントにできること"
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
      "formats": "知域方舟 はどのドキュメント形式に対応していますか？",
      "gettingStarted": "知域方舟 を初めて使う場合、何から設定すればよいですか？"
    }
  },
  "kbSettings": {
    "parser": {
      "engines": {
        "weknoracloud": {
          "name": "知域方舟 Cloud",
          "desc": "知域方舟 Cloudによるドキュメント解析"
        }
      }
    }
  },
  "agentStream": {
    "hostApproval": {
      "titleDenied": "知域方舟 が次のディレクトリへのアクセスを求めています"
    },
    "tools": {
      "search知域方舟Docs": "製品ドキュメントを検索",
      "read知域方舟Doc": "製品ドキュメントを読む"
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
      "capabilityManageModelsHint": "モデル定義、認証情報、接続確認、知域方舟 Cloudの認証情報を管理します。",
      "signedFlowDetail": "HMACシークレットは知域方舟と信頼できる自社バックエンドにのみ保存し、リクエストに含めたりブラウザに配布したりしないでください。リクエストヘッダーで送るのは、そのシークレットで署名したJWT文字列（発行ごと、または有効期限切れ後に変わります）であり、シークレット自体ではありません。JWTにはsub（外部ユーザID）、tenant_id、aud=weknora、exp（有効期間は最大24時間）を含める必要があります。",
      "hmacSecretDesc": "知域方舟に保存されているものと同じシークレットです。JWTの署名のためバックエンドでのみ使用し、リクエストヘッダーとして送信しないでください。"
    },
    "chrome": {
      "subtitle": "セルフホスト版知域方舟向け: ブラウジング中にサイドバーで質問したり、Webページをクリップしたり、Markdownメモをナレッジベースに保存したりできます。",
      "steps": {
        "port": {
          "desc": "知域方舟デスクトップ版では、API情報で固定ポート（例: 37841）を設定すると、再起動してもURLが変わりません。"
        }
      }
    },
    "claw": {
      "title": "知域方舟 Skill",
      "subtitle": "知域方舟 REST API経由でドキュメントをインポートし、ハイブリッド検索（ベクトル＋キーワード）を実行します。ファイルのアップロード、URLインポート、Markdownでの登録、ナレッジベース横断検索に対応します。",
      "installCtaHint": "知域方舟 Skillをインストール · 新しいタブで開きます"
    }
  }
})
