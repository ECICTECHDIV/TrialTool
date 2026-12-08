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
      { name: "浸染試染工具", short: "浸染試染", url: "https://ecictechdiv.github.io/Exhaust-Production/", accent: "#1F8A6A", iconBg: "#E5F3EE", iconSvg: "<path d=\"M8.5 2.5h7\"/><path d=\"M5.3 15.6c2.2-1.2 4.4-1.2 6.7 0s4.5 1.2 6.7 0a6.75 6.75 0 0 1-13.4 0z\" fill=\"currentColor\" fill-opacity=\".3\" stroke=\"none\"/><path d=\"M10 4.5v4.2a7 7 0 1 0 4 0V4.5\"/>", iconLabel: "Exhaust" },
      { name: "CPB試染工具", short: "CPB 試染", url: "https://ecictechdiv.github.io/CPB-Recipe-Calculator/", accent: "#2563A6", iconBg: "#E5EEF8", iconSvg: "<circle cx=\"12\" cy=\"8.5\" r=\"7\" fill=\"currentColor\" fill-opacity=\".2\"/><circle cx=\"12\" cy=\"8.5\" r=\"7\"/><path d=\"M12 4.6a3.9 3.9 0 1 1-3.9 3.9\" opacity=\".55\"/><circle cx=\"12\" cy=\"8.5\" r=\"1.5\"/><path d=\"M9.4 16.4L6.5 22.5M14.6 16.4l2.9 6.1M8 20h8\"/>", iconLabel: "CPB" }
    ]
  },
  {
    title: "能耗與節能計算",
    tools: [
      { name: "浸染能耗計算", short: "浸染能耗", url: "https://ecictechdiv.github.io/exhaust/", accent: "#A67530", iconBg: "#F6EEE2", iconSvg: "<path d=\"M2.5 21.5h19\"/><path d=\"M4 21.5V13.5l4.5 3v-3l4.5 3v-3l4.5 3V10h2.5v11.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"19\" cy=\"5.2\" r=\"2.1\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"13.3\" cy=\"3.3\" r=\"1.4\" fill=\"currentColor\" fill-opacity=\".15\"/>", iconLabel: "Energy", iconSub: "Exhaust" },
      { name: "連續水洗能耗計算", short: "連續水洗", url: "https://ecictechdiv.github.io/Continuous-Washing/", accent: "#0E7FA6", iconBg: "#E2F0F6", iconSvg: "<path d=\"M1.5 2.5h21\"/><path d=\"M4.95 5l-1 2M8.35 5l-1 2M6.75 8.8l-1 2M17.45 5l-1 2M20.85 5l-1 2M19.25 8.8l-1 2\"/><path d=\"M1.5 16.5h8.5v3.3a1.5 1.5 0 0 1-1.5 1.5h-5.50a1.5 1.5 0 0 1-1.5-1.5zM14 16.5h8.5v3.3a1.5 1.5 0 0 1-1.5 1.5h-5.50a1.5 1.5 0 0 1-1.5-1.5z\" fill=\"currentColor\" fill-opacity=\".25\" stroke=\"none\"/><path d=\"M1.5 13v6.8a1.5 1.5 0 0 0 1.5 1.5h5.50a1.5 1.5 0 0 0 1.5-1.5V13M14 13v6.8a1.5 1.5 0 0 0 1.5 1.5h5.50a1.5 1.5 0 0 0 1.5-1.5V13\"/>", iconLabel: "Energy", iconSub: "Conti." }
    ]
  },
  {
    title: "資料查詢",
    tools: [
      { name: "技服資料庫", short: "技服報告", url: "https://ecictechdiv.github.io/TechServiseData/", accent: "#57534A", iconBg: "#EFEEEA", iconSvg: "<path d=\"M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z\"/><path d=\"M14 3v5h5\"/><path d=\"M9 13h6M9 17h6\"/>", iconLabel: "Report" },
      { name: "CSE 色彩查詢系統", short: "色彩查詢", url: "https://cse.ecic.com.tw/", accent: "#4A5A73", iconBg: "#ECEFF4", iconSvg: "<path d=\"M12 3a9 9 0 1 0 0 18c1.3 0 2-.8 2-1.8 0-1.4-1.2-1.7-1.2-3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4.2-4-7.5-9-7.5z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1.2\"/><circle cx=\"10.5\" cy=\"7\" r=\"1.2\"/><circle cx=\"15\" cy=\"7.5\" r=\"1.2\"/>", iconLabel: "CSE" }
    ]
  },
  {
    title: "技服學習",
    tools: [
      { name: "技服大師之路", short: "大師之路", url: "https://ecictechdiv.github.io/TechMaster/", accent: "#6E5A9A", iconBg: "#EEEAF6", iconSvg: "<path d=\"M12 6c-2.5-1.6-5.5-1.8-9-1v14c3.5-.8 6.5-.6 9 1 2.5-1.6 5.5-1.8 9-1V5c-3.5-.8-6.5-.6-9 1z\"/><path d=\"M12 6v14\"/>", iconLabel: "Quiz" },
      // Gemini Notebook：公司帳號登入、有被分享的人才能開；連結不要帶 ?authuser=N
      { name: "技服 AI 問答", short: "AI 問答", url: "https://notebook.google.com/notebook/2487e03e-96e0-4912-b634-abdf4f9b0250", accent: "#9A4F72", iconBg: "#F5E9EF", iconSvg: "<path d=\"M4.5 7h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9.5l-3.5 3v-3H4.5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z\"/><path d=\"M19.5 1.8l.75 1.95 1.95.75-1.95.75-.75 1.95-.75-1.95-1.95-.75 1.95-.75z\" fill=\"currentColor\"/>", iconLabel: "Q&A", badge: "Beta", newTab: true }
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
