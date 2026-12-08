/* ============================================================
 * data.js — 技術服務工具箱（入口頁）：工具清單 / 文件資料 / 頁尾資訊
 * 這個檔案只放「資料」，不放邏輯。之後要新增/調整工具、參考手冊、
 * 常用連結，改這裡的陣列就好，不用去動 HTML 或 app.js。
 * 載入順序要排在 app.js 之前（app.js 會直接使用這裡定義的常數）。
 * ============================================================ */

/* ---- 工具清單（分類 → 工具）：每排左邊放浸染類，右邊放 CPB／連續類 ----
 * 選填欄位：iconSub＝圖示裡第二行小字（同類工具要區分時用）、short＝手機版顯示的短名稱（名稱太長、手機上會換行時才填）、badge＝圖示角落小標籤（英文，例如 Beta）、
 *          note＝名稱下方一行小字、newTab＝另開分頁 */
const TOOL_CATEGORIES = [
  {
    title: "試染與配方工具",
    tools: [
      { name: "浸染試染工具", short: "浸染試染", url: "https://ecictechdiv.github.io/Exhaust-Production/", accent: "var(--exhaust)", iconLabel: "Exhaust" },
      { name: "CPB試染工具", short: "CPB 試染", url: "https://ecictechdiv.github.io/CPB-Recipe-Calculator/", accent: "var(--cpb)", iconLabel: "CPB" }
    ]
  },
  {
    title: "能耗與節能計算",
    tools: [
      { name: "浸染能耗計算", short: "浸染能耗", url: "https://ecictechdiv.github.io/exhaust/", accent: "var(--dye-energy)", iconLabel: "Energy", iconSub: "Exhaust" },
      { name: "連續水洗能耗計算", short: "連續水洗", url: "https://ecictechdiv.github.io/Continuous-Washing/", accent: "var(--wash-energy)", iconLabel: "Energy", iconSub: "Conti." }
    ]
  },
  {
    title: "資料查詢",
    tools: [
      { name: "技服資料庫", short: "技服報告", url: "https://ecictechdiv.github.io/TechServiseData/", accent: "var(--tech-db)", iconLabel: "Report" },
      { name: "CSE 色彩查詢系統", short: "色彩查詢", url: "https://cse.ecic.com.tw/", accent: "var(--cse)", iconLabel: "CSE" }
    ]
  },
  {
    title: "技服學習",
    tools: [
      { name: "技服大師之路", short: "大師之路", url: "https://ecictechdiv.github.io/TechMaster/", accent: "var(--quiz)", iconLabel: "Quiz" },
      // Gemini Notebook：公司帳號登入、有被分享的人才能開；連結不要帶 ?authuser=N
      { name: "技服 AI 問答", short: "AI 問答", url: "https://notebook.google.com/notebook/2487e03e-96e0-4912-b634-abdf4f9b0250", accent: "var(--ai)", iconLabel: "Q&A", badge: "Beta", newTab: true }
    ]
  }
];

/* ---- 文件資料 › 技術手冊（PDF） ---- */
const DOC_LINKS = [
  { url: "./everzol-manual.pdf", label: "Everzol 技術手冊" },
  { url: "./everzol-continuous-dyeing-manual.pdf", label: "Everzol 冷壓染與連續染色技術手冊" },
  { url: "./everzol-erc-solution.pdf", label: "Everzol ERC Solution（永續染整解決方案）" },
  { url: "./evercion-manual.pdf", label: "Evercion 技術手冊" },
  { url: "./everdirect-manual.pdf", label: "Everdirect 技術手冊" },
  { url: "./everacid-everset-manual.pdf", label: "Everacid／Everset 技術手冊" }
];

/* ---- 文件資料 › 產品 DM（依品牌分小類）----
 * 產品型錄：label 用產品名
 * 主題式 DM（解決某個問題）：label 用「品牌／產品名＋DM 上的中文訴求」；kw 放英文名稱，只給搜尋用、不顯示 */
const DM_GROUPS = [
  {
    title: "Everzol",
    items: [
      { url: "./everzol-black-mwf.pdf", label: "Everzol Black MWF" },
      { url: "./everzol-mx.pdf", label: "Everzol MX" },
      { url: "./everzol-ed.pdf", label: "Everzol ED" },
      { url: "./everzol-lx-lf.pdf", label: "Everzol LX & LF" },
      { url: "./everzol-fc.pdf", label: "Everzol FC" },
      { url: "./everzol-cs.pdf", label: "Everzol CS" },
      { url: "./everzol-kmno4-discharge.pdf", label: "Everzol 高錳酸鉀刷白應用", kw: "Everzol Potassium Permanganate KMnO4 Discharge" },
      { url: "./everzol-non-photochromism.pdf", label: "Everzol 無光致變色解決方案", kw: "Everzol Yellow CE-N C-RN Non-photochromism" },
      { url: "./everzol-go-green.pdf", label: "Everzol GO GREEN 針織布冷壓染", kw: "Everzol GO GREEN Cold Pad-Batch CPB Knits" },
      { url: "./everzol-erc-solution-dm.pdf", label: "Everzol ERC 永續染整解決方案", kw: "Everzol ERC Solution" },
      { url: "./everzol-emerized-fabrics.pdf", label: "Everzol 磨毛織物雙面同色解決方案", kw: "Everzol Emerized Fabrics" },
      { url: "./everzol-gas-fading.pdf", label: "Everzol 耐氣體變褪色解決方案", kw: "Everzol Gas Fading NOx" }
    ]
  },
  {
    title: "Everacid／Everset",
    items: [
      { url: "./everacid-x-bw.pdf", label: "Everacid X-BW" },
      { url: "./everacid-s.pdf", label: "Everacid S" },
      { url: "./everacid-metal-free.pdf", label: "Everacid Metal-Free Range" },
      { url: "./everset-pa.pdf", label: "Everset PA" }
    ]
  },
  {
    title: "Evertex",
    items: [
      { url: "./evertex-plf-03.pdf", label: "Evertex PLF-03" },
      { url: "./evertex-nlf-01.pdf", label: "Evertex NLF-01" },
      { url: "./evertex-wrf-01.pdf", label: "Evertex WRF-01" },
      { url: "./evertex-cfix-t.pdf", label: "Evertex CFIX-T" },
      { url: "./evertex-nfix-bpf.pdf", label: "Evertex NFIX-BPF" },
      { url: "./evertex-cf.pdf", label: "Evertex CF" }
    ]
  },
  {
    title: "其他",
    items: [
      { url: "./everclear-dyeing-solution.pdf", label: "Everclear 無鹽無鹼反應性染色", kw: "Everclear Dyeing Solution" },
      { url: "./zdhc-roadmap-to-zero.pdf", label: "ZDHC 化學品模組註冊產品清單", kw: "ZDHC Roadmap to Zero Gateway" }
    ]
  }
];

/* ---- 文件資料 › 迷你卡（點開時才下載，不預先快取） ---- */
const MINI_LINKS = [
  { url: "./mini-everzol.pdf", label: "Everzol" },
  { url: "./mini-everzol-lf-lx-cs-ed.pdf", label: "Everzol LF／LX／CS／FC／ED" },
  { url: "./mini-everzol-cpb-continuous.pdf", label: "Everzol 冷壓染與連續染色" },
  { url: "./mini-everzol-erc.pdf", label: "Everzol ERC" },
  { url: "./mini-evercion-he-esl.pdf", label: "Evercion H-E／ESL" },
  { url: "./mini-evercion-p.pdf", label: "Evercion P" },
  { url: "./mini-everdirect.pdf", label: "Everdirect" },
  { url: "./mini-everacid-a-n-s.pdf", label: "Everacid A／N／S" },
  { url: "./mini-everset-m-pa-everacid-x.pdf", label: "Everset M／PA、Everacid X" },
  { url: "./mini-evertex.pdf", label: "Evertex 助劑" }
];

/* ---- 頁尾：官網連結與最後更新日期（每次更新工具箱記得改日期） ---- */
const SITE_LINK = { url: "https://everlight-ccbu.com/", label: "永光色料官網" };
const LAST_UPDATED = "2026/12/08";

/* ---- 頁面最下方的測試功能連結（文字連結，不做磚塊）；目前沒有，技服 AI 問答已改成磚塊 ---- */
const TEST_LINKS = [];
