/* =========================================================
   data.js - Single source of truth for site content
   ---------------------------------------------------------
   - 常更新的內容（服務、作品、研究、技能、履歷、聯絡方式）集中在這裡。
   - 2026-12 改版起，`npm run build` 讀這支檔案，由
     scripts/lib/render-data.mjs 直接產生卡片與時間軸的 HTML；
     瀏覽器不再載入它，所以關掉 JavaScript 內容仍然看得到。
   - 改完一定要重新建置，只重新整理瀏覽器不會更新。
   - 檔案仍會隨網站公開，不要放私人網址、憑證或資料。
   ========================================================= */

/* ---------------- 個人基本資料 ---------------- */
const profile = {
  name: "洪紹鈞",                  
  nameEn: "Sam Hung",
  // 不使用職稱；對外一律用這句主線介紹。
  tagline: "我把複雜的資料和 AI，做成看得懂、查得到依據的工具。",
  location: "Taiwan",
  email: "shaojun5861@gmail.com",   
  links: {
    github:   "https://github.com/samhung1205",     // TODO
    linkedin: "https://www.linkedin.com/in/sam-hung05",  // TODO
    resume:   "assets/files/resume.pdf"               // TODO: 放置真正 PDF
  }
};


/* ---------------- 服務項目（首頁深色區塊） ---------------- */
/* icon 對應 scripts/lib/icons.mjs（取自 logo 的線條與圓點）；
   anchor 對應 _src/pages/services.html 各段的 id。 */
const services = [
  { icon: "web",  anchor: "web",  title: "網站與工具開發", desc: "從畫面、後端到資料庫，做出能直接使用的網站。" },
  { icon: "data", anchor: "data", title: "資料分析與處理", desc: "把手上的資料整理成看得懂的圖表或查詢頁。" },
  { icon: "ai",   anchor: "ai",   title: "AI 與影像辨識",  desc: "先用小規模原型確認做不做得到，並附評估結果。" },
  { icon: "math", anchor: "math", title: "數學家教",       desc: "高中數學、微積分、線性代數和微分方程，從卡住的地方開始。" }
];


/* ---------------- 技術能力 ---------------- */
/* Phase 4D：百分比熟練度已永久退場。自評數字沒有可驗證的基準，讀者無從
   判斷「PyTorch 80%」是什麼意思，只會稀釋真正有證據的項目。改成三個
   分組 + 一行「實際用在哪」，每一項都能在 Projects／Case Study 追到出處。
   刻意移除的項目見 Phase 4D 報告：Docker（Yolo-System 的容器化階段標記
   為待辦，沒有實作）、Flask（三個專案都用 FastAPI）、RAG（agent 層是
   唯讀 DB 工具，不是文件檢索）、scikit-learn（repo 內查無使用）。 */
const skills = [
  {
    id: "ai",
    icon: "brain",
    label: "AI 與電腦視覺",
    items: ["Python", "PyTorch", "Ultralytics YOLO", "OpenCV", "LangGraph", "Agent tool calling"],
    evidence: "實際用於：Yolo-System 的偵測服務與 agent 層、SDDE 的標註與資料品質流程"
  },
  {
    id: "engineering",
    icon: "screwdriver-wrench",
    label: "軟體與系統",
    items: ["FastAPI", "SQLAlchemy / Alembic", "MySQL / SQLite", "React", "TypeScript", "PySide6 / PyQt6", "Git"],
    evidence: "實際用於：Yolo-System 的雙軌平台（後端、Web、桌面）、順路、本站的靜態建置流程"
  },
  {
    id: "data",
    icon: "square-root-variable",
    label: "統計與資料",
    items: ["實驗設計", "統計建模", "最佳化", "資料分析", "SQL", "R"],
    evidence: "實際用於：順路以 PageRank 建構的可解釋推薦模型、數學系與碩士課程的統計訓練"
  }
];


/* ---------------- 作品 (Projects) ---------------- */
/* section: 作品頁的分類（web 網站與工具｜research 研究｜contest 競賽｜personal 自己在用的工具）
   home:    首頁精選的順序，1 是橫幅，其他是小卡；沒填就不上首頁
   brief:   首頁那一句說明；summary 與 role 顯示在作品頁
   links:   第一個是主要入口，其餘是次要連結
   image.full: 作品頁點縮圖時打開的完整截圖
   visible: false 代表資料先備好，但不輸出到任何頁面。
   tech / highlights 目前的版面不顯示，留給日後的作品細節頁使用。
   文案不寫 repo 裡沒有的功能；YOLO System 尚未公開部署，不能寫成已上線。
   careerhack 的 role 是本人 2026-12-26 確認的個人分工，其餘寫成團隊成果。 */
const projects = [
  {
    id: "metropulse",
    section: "web",
    home: 1,
    kind: "網站開發、資料分析",
    name: "順路，台北捷運站點推薦",
    brief: "選好出發站和時段，它會推薦適合你的三站，也告訴你為什麼。",
    summary: "選好出發站和時段，它會推薦適合你的三站，也告訴你為什麼。推薦依據是歷史捷運人流，不是即時資訊。",
    role: "我負責推薦的算法、畫面和後端。",
    image: {
      src: "assets/images/previews/Shunlu.webp",
      full: "assets/images/full/Shunlu.webp",
      alt: "順路的畫面，左邊選出發站和時段，右邊的台北捷運路線圖標出西門、龍山寺、劍潭三個推薦站",
      width: 1374,
      height: 793
    },
    links: [
      { label: "打開順路", href: "https://metro-go.pages.dev" },
      { label: "看原始碼", href: "https://github.com/samhung1205/MetroPulse" }
    ],
    tech: ["TypeScript", "Hono", "Cloudflare Workers", "D1", "Chart.js", "Vite"],
    highlights: [
      "以站間人流建構轉移機率矩陣，計算各時段的站點 PageRank",
      "推薦分數拆成熱門度／連結強度／偏好匹配／旅行成本四維，附自然語言理由",
      "互動式捷運路線圖與站點詳情頁：PageRank 時序圖、偏好雷達圖"
    ]
  },
  {
    id: "yolo-system",
    section: "web",
    home: 2,
    kind: "網站開發、AI",
    name: "YOLO System",
    brief: "上傳圖片就能偵測物件，也能直接問 AI 結果代表什麼。",
    summary: "上傳圖片就能偵測物件，也能直接問 AI 結果代表什麼。原本只有桌面程式，我把它改成桌面和網頁共用同一個後端。",
    role: "我負責架構、後端、網頁和桌面端。目前沒有公開網址，可以看案例研究和原始碼。",
    image: {
      src: "assets/images/previews/YoloSystem.webp",
      full: "assets/images/full/YoloSystem.webp",
      alt: "YOLO System 的偵測結果，空拍港口影像上框出船艦、飛機和車輛，並標出類別與信心分數",
      width: 888,
      height: 500
    },
    links: [
      { label: "看案例研究", href: "case-studies/yolo-system.html" },
      { label: "看原始碼", href: "https://github.com/samhung1205/Yolo-System" }
    ],
    tech: ["FastAPI", "React", "PySide6", "LangGraph", "YOLO", "SQLAlchemy"],
    highlights: [
      "分層重構 legacy：UI／業務邏輯／資料存取拆開，SQL 改走 SQLAlchemy ORM",
      "身分驗證改為 bcrypt 雜湊 ＋ JWT，金鑰與 DB 連線移入環境變數",
      "以 LangGraph 建立 agent 層並支援 SSE 串流，Web 與桌面共用同一組 API"
    ]
  },
  {
    id: "harbor-detection",
    section: "research",
    home: 3,
    kind: "研究、影像辨識",
    worksKind: "碩士論文，2026 年 9 月完成",
    name: "港口與機場目標偵測",
    brief: "碩士論文，在空拍影像裡找出船、車和飛機。",
    summary: "在空拍影像裡找出船、車和飛機。我比較了幾種模型，也檢查標註修正之後，結果會差多少。",
    role: "研究方法、主要結果和適用範圍都寫在研究摘要。",
    image: {
      src: "assets/images/previews/Harbor.webp",
      alt: "港口空拍影像，船艦、車輛與飛機都被綠色方框標註出來",
      width: 1200,
      height: 848,
      position: "center 55%"
    },
    links: [
      { label: "看研究摘要", href: "research.html#thesis-overview" },
      { label: "論文全文（PDF，約 15 MB）", href: "assets/files/Thesis.pdf" }
    ]
  },
  {
    id: "detection-data-engine",
    section: "research",
    kind: "論文用的工具",
    name: "SDDE，影像標註工作台",
    summary: "在同一個視窗裡標註影像、檢查資料品質，也能逐張複核模型的結果。",
    role: "工具由我設計和實作。",
    image: {
      src: "assets/images/previews/SDDE.webp",
      full: "assets/images/full/SDDE.webp",
      alt: "SDDE 桌面工作台，中間是標好方框的港口影像，右邊是類別清單",
      width: 1200,
      height: 749
    },
    links: [
      { label: "看原始碼", href: "https://github.com/samhung1205/DetectionData_Engine" }
    ],
    tech: ["PyQt6", "Python", "OpenCV", "NumPy", "YOLO", "COCO"],
    highlights: [
      "多類別 HBB 標註，支援 YOLO、COCO、Pascal VOC 三種格式匯入匯出",
      "Prediction review queue：pending／partial／reviewed 狀態可持久化並續作",
      "研究屬性標註（尺度、遮擋、難例、場景）與 copy-paste augmentation"
    ]
  },
  {
    id: "careerhack",
    section: "contest",
    home: 4,
    kind: "競賽、AI 輔助開發",
    worksKind: "2026 年，團隊參賽",
    name: "台積電 IT CareerHack 冠軍",
    brief: "2026 年，團隊用 AI 協助重構舊程式並建立驗證流程。",
    summary: "團隊用 AI 協助重構舊程式並建立驗證流程，內容包含把 C 改寫成 Rust。",
    role: "我負責 AI Agent 提示詞的調校、優化和測試，包含競賽題目。",
    image: {
      src: "assets/images/previews/CareerHack.webp",
      alt: "2026 TSMC IT CareerHack 頒獎現場，四位隊員拿著 AI 舊程式碼智能重構組第一名的獎牌與獎品",
      width: 1200,
      height: 675
    },
    links: [
      { label: "看獲獎經歷", href: "resume.html#awards" }
    ]
  },
  {
    id: "lifeops",
    section: "personal",
    name: "LifeOps，私人工作助理",
    summary: "把信件、行事曆和 GitHub 專案的待辦放在一起看。AI 會找出信裡的期限、草擬回覆，但不會自動寄信。",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Gemini", "Google OAuth", "GitHub App"],
    highlights: [
      "增量同步與可續作游標，保留資料來源與期限的時區脈絡",
      "AI 輸出經 schema 驗證，低信心度或缺乏依據的期限交由使用者確認",
      "單一擁有者存取、資料庫 RLS 與 AI 用量管理；不自動寄信"
    ]
  },
  {
    id: "scamshield",
    section: "personal",
    name: "ScamShield，可疑訊息檢查",
    summary: "放進訊息、網址、截圖或 QR code，它會列出風險訊號和查證建議。圖片只在自己的裝置上解析。真實案例的辨識率還沒驗證。",
    tech: ["React", "TypeScript", "Cloudflare Workers", "D1", "Tesseract.js", "ZXing WASM", "IndexedDB"],
    highlights: [
      "裝置端 OCR／QR 與本機歷史紀錄，圖片不需上傳解析",
      "區分確認威脅情報、啟發式訊號與資訊不足，AI 說明驗證失敗時保留模板",
      "建立規則測試與語料評估流程，記錄已知漏判；真實世界辨識率仍待驗證"
    ]
  },
  {
    id: "stocks",
    name: "台股投資分析平台",
    slug: "STOCKS",
    // Phase 4B.1：資料先備好，但暫不對外顯示——開發中，等 Sam 確認要公開
    // 展示時把 visible 改成 true 即可，不需要動 main.js。
    visible: false,
    summary:
      "純本機運行的台股研究工具：整合證交所、櫃買與 FinMind 等免費資料源，" +
      "把大盤、籌碼、財務與估值收斂成可篩選、可評分、可記錄的研究流程。",
    tech: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "APScheduler"],
    role: "全端實作（資料源整合／評分邏輯／介面）",
    highlights: [
      "三層資料策略：全市場輕量層、個股深度層、閒置資料清理層",
      "行情來源可插拔，有金鑰走富果即時、無金鑰自動降級為證交所快照",
      "全市場篩選器與 100 分評分表，量化欄位自動預填"
    ],
    github: "https://github.com/samhung1205/Stocks",
    demo:   "",
    status: "in-progress"
  }
];


/* ---------------- 履歷 (Resume) ---------------- */
/* org 可留空（例如尚未確認掛在哪個單位的研究專題），留空時不渲染該行，
   不用topic 清單充當單位名稱。 */
const resume = {
  education: [
    {
      date: "09/2024 – Present",
      title: "數學建模與科學計算碩士班（在學）",
      org: "國立陽明交通大學（NYCU）· 數科所",
      desc: "預計於 2027 年 3–4 月畢業。研究方向為科學計算與影像辨識；碩士論文已於 2026 年 9 月完成，研究跨域港口與機場目標偵測、資料增強與 GUI 研究支援；摘要與完整 PDF 見研究頁。"
    },
    {
      date: "09/2020 – 06/2024",
      title: "數學學士",
      org: "國立臺灣師範大學（NTNU）· 數學系",
      desc: "與目前工作最相關的訓練：機率統計、最佳化、數值方法。"
    }
  ],
  experience: [
    {
      date: "2026 – Present",
      title: "AI / 軟體工程（自主專案）",
      org: "獨立開發",
      desc:
        "把一支 UI、業務邏輯與 SQL 耦合在同一層的 PySide6 桌面程式，重構成桌面版與 React Web 共用同一組 FastAPI 後端的偵測平台，" +
        "過程中修掉明文密碼、硬編碼金鑰與字串拼接 SQL；另建一套 PyQt6 資料工程工作台，處理標註、YOLO 格式匯入匯出與資料集品質檢查。"
    },
    {
      date: "09/2024 – 08/2026",
      title: "微積分課程教學助理",
      org: "國立陽明交通大學（NYCU）",
      desc: "協助微積分課程教學與課務管理，開發 AI Agent 輔助學生報名與課務流程；獲 114 學年度優良教學助理獎。"
    }
  ],
  /* Phase 4D 曾有一筆「2023 – 2024 研究專題：台北捷運人流分析」的經歷，
     org 留空、標題含糊寫成「研究專題」。日期落在 NTNU 學士班期間、早於
     NYCU 碩士班（09/2024 起），沒有證據顯示這是一個獨立掛牌的職位或
     研究職，Phase 4D.1 移除。底下的 PageRank／順路（原 MetroPulse）工作本身仍
     保留——透過 Projects 頁與上面 skills 的 evidence 行呈現，只是不再
     包裝成一段查無實據的「經歷」。 */
  awards: [
    {
      date: "2026",
      title: "TSMC IT CareerHack 冠軍",
      org: "台積電",
      desc: "團隊以 AI 輔助 legacy code 重構與驗證流程，包含 C→Rust 遷移與 MVC 架構解耦。個人負責 AI Agent 提示詞的調校、優化與測試。"
    },
    {
      date: "114 學年度",
      title: "優良教學助理獎",
      org: "國立陽明交通大學（NYCU）",
      desc: "於微積分課程教學助理任職期間獲獎。"
    },
    {
      date: "2022",
      title: "最佳研究獎",
      org: "2022 Applied Mathematics Conference",
      desc: "臺北捷運人流分析專題，負責數學建模、Python 實作與結果解讀。"
    }
  ]
};



/* ---------------- 對外匯出 ---------------- *
   以 window.siteData 暴露，由 scripts/lib/render-data.mjs 在建置時讀取。
   --------------------------------------------- */
window.siteData = {
  profile,
  services,
  skills,
  projects,
  resume
};
