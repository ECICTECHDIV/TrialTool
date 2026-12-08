/* ============================================================
 * app.js — 技術服務工具箱（入口頁）：邏輯（畫面渲染 / 搜尋 / 分享 / 收合 / PWA 註冊）
 * 這個檔案依賴 data.js 先載入（用到 TOOL_CATEGORIES、DOC_LINKS、
 * DM_GROUPS、MINI_LINKS、SITE_LINK、LAST_UPDATED 等常數）。
 * ============================================================ */

const ICONS = {
  doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 21.5v-2z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H19"/></svg>`,
  brochure: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z"/><path d="M9 3v16M15 5v16"/></svg>`,
  card: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M9.5 7h5M9.5 11h5M9.5 15h3"/></svg>`,
  chevron: `<svg class="collapsible-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z"/></svg>`,
  share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>`
};

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}

// 圖示框固定 56px，字太多會塞不下——依字數給不同字級，短的（CPB）維持大字好認，
// 長的（Exhaust）自動縮小到塞得下一行，不用大家將就同一個尺寸
function iconFontSize(label){
  const len = (label || "").length;
  if(len <= 3) return "1rem";
  if(len <= 4) return "0.88rem";
  if(len <= 5) return "0.8rem";
  if(len <= 6) return "0.72rem";
  return "0.62rem";
}

/* ---- 渲染工具分類清單 ---- */
function renderToolCategories(){
  const container = document.getElementById("toolCategories");
  // 每個分類包成一個 .tool-cat；手機版會變成卡片，2 個工具的分類兩兩並排
  container.innerHTML = TOOL_CATEGORIES.map(cat => `
    <section class="tool-cat" style="--n:${cat.tools.length}" data-n="${cat.tools.length}">
    <div class="category-title"><span class="zh">${cat.title}</span>${cat.en ? `<span class="en">${cat.en}</span>` : ""}</div>
    <div class="tool-grid">
      ${cat.tools.map(t => `
        <a class="tool-tile" style="--accent:${t.accent}" href="${t.url}"${t.newTab ? ' target="_blank" rel="noopener"' : ""}>
          <div class="tile-icon-wrap">
            ${t.iconSvg
              ? `<div class="tile-icon line" style="background:${t.iconBg};color:${t.accent}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t.iconSvg}</svg></div>`
              : `<div class="tile-icon${t.iconSub ? " has-sub" : ""}" style="font-size:calc(${iconFontSize(t.iconLabel)} * var(--icon-scale, 1))">${t.iconLabel}${t.iconSub ? `<span class="icon-sub">${t.iconSub}</span>` : ""}</div>`}
          </div>
          <div class="tile-content">
            <div class="tile-name">${t.short ? `<span class="name-full">${t.name}</span><span class="name-short">${t.short}</span>` : t.name}</div>
            ${t.en ? `<div class="tile-en">${t.en}</div>` : ""}
            ${t.note ? `<div class="tile-note">${t.note}</div>` : ""}
          </div>
          ${t.badge ? `<span class="tile-badge">${t.badge}</span>` : ""}
          <span class="tile-arrow">›</span>
        </a>
      `).join("")}
    </div>
    </section>
  `).join("");
}

/* ============================================================
 * 文件資料：技術手冊／產品 DM／迷你卡
 * 每個文件類型是一個可收合的小標題；產品 DM 內再依品牌分組。
 * share: true 的類型，每一列右側會有「分享」按鈕（給客戶看的資料才放）。
 * ============================================================ */
const DOC_TYPES = [
  { key: "manual", title: "技術手冊", en: "Technical Manuals", icon: "book",     share: false, groups: [{ items: DOC_LINKS }] },
  { key: "dm",     title: "產品 DM",  en: "Product Brochures", icon: "brochure", share: true,  groups: DM_GROUPS },
  { key: "mini",   title: "迷你卡",   en: "Mini Cards",        icon: "card",     share: true,  groups: [{ items: MINI_LINKS }] }
];

function renderDocRow(item, share){
  return `
    <div class="doc-row" data-search="${escapeHtml(searchKey(item.label + " " + (item.kw || "")))}" data-full="${escapeHtml(normalize(item.label + " " + (item.kw || "")))}">
      <a href="${item.url}" class="doc-link" target="_blank" rel="noopener">
        <span class="doc-icon">PDF</span>
        <span class="doc-label">${item.label}</span>
      </a>
      ${share ? `<button type="button" class="share-btn" aria-label="分享" data-url="${item.url}" data-title="${escapeHtml(item.label)}">${ICONS.share}</button>` : ""}
    </div>`;
}

function renderDocTypes(){
  const container = document.getElementById("docTypes");
  container.innerHTML = DOC_TYPES.map(type => {
    const count = type.groups.reduce((n, g) => n + g.items.length, 0);
    return `
      <div class="type-block" data-type="${type.key}">
        <button type="button" class="type-toggle" data-type-toggle="${type.key}">
          <span class="type-icon">${ICONS[type.icon]}</span>
          <span class="type-text"><span class="type-name">${type.title}</span></span>
          <span class="type-count" data-count-for="${type.key}">${count}</span>
          ${ICONS.chevron}
        </button>
        <div class="type-body" data-type-body="${type.key}" style="display:none;">
          ${type.groups.map(g => `
            <div class="doc-group">
              ${g.title ? `<div class="brand-label">${g.title}</div>` : ""}
              <div class="doc-shelf">${g.items.map(it => renderDocRow(it, type.share)).join("")}</div>
            </div>
          `).join("")}
        </div>
      </div>`;
  }).join("");

  // 分段選擇器：點一類就只展開那一類，再點一次收起；搜尋中點選會先清除搜尋
  const tabs = document.getElementById("docTabs");
  tabs.innerHTML = DOC_TYPES.map(type => {
    const count = type.groups.reduce((n, g) => n + g.items.length, 0);
    return `<button type="button" class="doc-tab" role="tab" data-tab="${type.key}">${type.title}<span class="cnt">${count}</span></button>`;
  }).join("");
  tabs.addEventListener("click", e => {
    const btn = e.target.closest(".doc-tab");
    if(!btn) return;
    const key = btn.dataset.tab;
    const input = document.getElementById("docSearch");
    if(input.value){ input.value = ""; activeType = key; }
    else activeType = (activeType === key) ? null : key;
    applySearch();
  });

  container.addEventListener("click", e => {
    const btn = e.target.closest(".share-btn");
    if(btn) shareDoc(btn.dataset.title, btn.dataset.url);
  });
}

// 目前展開的文件類型（null＝全部收起）
let activeType = null;

function showActiveType(){
  DOC_TYPES.forEach(type => {
    const on = type.key === activeType;
    document.querySelector(`.type-block[data-type="${type.key}"]`).style.display = on ? "" : "none";
    setTypeOpen(type.key, on);
  });
  document.querySelectorAll(".doc-tab").forEach(t => t.classList.toggle("active", t.dataset.tab === activeType));
}

function setTypeOpen(key, open){
  document.querySelector(`[data-type-body="${key}"]`).style.display = open ? "block" : "none";
  document.querySelector(`[data-type-toggle="${key}"]`).classList.toggle("open", open);
}

/* ---- 搜尋 ----
 * 英數字：從「單字開頭」比對，打 ERC 只會找到 ERC，不會誤中 Evercion、Everclear；
 *        可以連打多個單字（lxlf → LX & LF、everzolfc → Everzol FC）。
 * 中文：任意位置比對（打「連續」找得到「冷壓染與連續染色」）。
 * 一律不分大小寫，忽略空白和 ／ & - 、 等符號。 */
const SEP = /[\s／\/&＆\-_.,，、（）()®]+/;
function normalize(s){
  return String(s).toLowerCase().split(SEP).join("");
}
function searchKey(label){
  // 每個單字開頭往後接起來的字串，用 | 隔開：「|everzolfc|fc」
  const words = String(label).toLowerCase().split(SEP).filter(Boolean);
  return "|" + words.map((w, i) => words.slice(i).join("")).join("|");
}
// loose = false：英數字只比對單字開頭（ERC 不會誤中 Evercion）
// loose = true ：任意位置比對（clear 找得到 Everclear）
function isHit(row, q, loose){
  if(loose || /[\u3400-\u9fff]/.test(q)) return row.dataset.full.includes(q);
  return row.dataset.search.includes("|" + q);
}

function applySearch(){
  const raw = document.getElementById("docSearch").value;
  const q = normalize(raw);
  document.getElementById("searchBox").classList.toggle("has-text", raw.length > 0);

  // 兩段式：先用「單字開頭」比對；一筆都找不到，才改用「任意位置」比對
  const rows = [...document.querySelectorAll(".doc-row")];
  const loose = !!q && !rows.some(r => isHit(r, q, false));

  let total = 0;
  DOC_TYPES.forEach(type => {
    const block = document.querySelector(`.type-block[data-type="${type.key}"]`);
    let typeHits = 0;
    block.querySelectorAll(".doc-group").forEach(group => {
      let groupHits = 0;
      group.querySelectorAll(".doc-row").forEach(row => {
        const hit = !q || isHit(row, q, loose);
        row.style.display = hit ? "" : "none";
        if(hit) groupHits++;
      });
      group.style.display = groupHits ? "" : "none";
      typeHits += groupHits;
    });
    total += typeHits;
    block.querySelector(`[data-count-for="${type.key}"]`).textContent = typeHits;
    if(q){
      // 搜尋中：所有類型裡有結果的都展開（不受分段選擇器限制），沒結果的整塊隱藏
      block.style.display = typeHits ? "" : "none";
      setTypeOpen(type.key, typeHits > 0);
    }
  });
  document.querySelector(".docs-section").classList.toggle("searching", !!q);
  if(q) document.querySelectorAll(".doc-tab").forEach(t => t.classList.remove("active"));
  else showActiveType();

  document.getElementById("noResult").style.display = (q && total === 0) ? "block" : "none";
  document.getElementById("searchHint").textContent = q && total ? `找到 ${total} 份文件` : "";
}

function initSearch(){
  const input = document.getElementById("docSearch");
  input.addEventListener("input", applySearch);
  document.getElementById("searchClear").addEventListener("click", () => {
    input.value = "";
    applySearch();
    input.focus();
  });
}

/* ---- 分享：只傳 PDF 檔案本身，不傳網址（工具箱是內部工具，不讓外人知道網址）----
 * 手機：系統分享選單直接帶 PDF 檔（LINE、Email…）
 * 電腦或不支援分享檔案的瀏覽器：改成下載 PDF，再自己附加傳送
 * 檔名用顯示名稱（例如「Everzol FC.pdf」），比較好讀 */
const fileCache = {};   // 抓過的 PDF 先留著，第二次分享不用再下載

function niceFileName(title){
  return title.replace(/[\\/:*?"<>|／]/g, "-").replace(/\s+/g, " ").trim() + ".pdf";
}

async function getPdfFile(title, url){
  if(fileCache[url]) return fileCache[url];
  // 手機裡已經存好的話直接拿（不用網路、幾乎瞬間），離線也能分享
  let res = null;
  if("caches" in window){
    try{ res = await (await caches.open(DOCS_CACHE)).match(docKey(url)); }catch(e){}
  }
  // 手機裡沒有，才需要下載，這時才顯示「準備檔案中」
  if(!res){
    showToast("準備檔案中…", 8000);
    res = await fetch(url);
  }
  if(!res.ok) throw new Error("download failed");
  const blob = await res.blob();
  const file = new File([blob], niceFileName(title), { type: "application/pdf" });
  fileCache[url] = file;
  return file;
}

async function shareDoc(title, url){
  let file;
  try{
    file = await getPdfFile(title, url);
  }catch(e){
    showToast("檔案下載失敗，請確認網路後再試");
    return;
  }

  // 電腦：Windows／Mac 的系統分享視窗對 PDF 支援差（「複製」只能複製文字、電腦版 LINE 收不到），
  // 所以電腦一律直接下載，再自己拖進 LINE 或附加到 Email
  if(isDesktop()){ downloadFile(file); return; }

  if(navigator.canShare && navigator.canShare({ files: [file] })){
    try{
      await navigator.share({ files: [file], title });
      hideToast();
    }catch(err){
      if(err && err.name === "AbortError"){ hideToast(); return; }   // 使用者自己取消
      // iPhone 下載檔案若花太久，系統會擋下這次分享；檔案已經準備好，再按一次就會直接跳出分享選單
      if(err && err.name === "NotAllowedError"){ showToast("檔案已準備好，請再按一次分享"); return; }
      downloadFile(file);
    }
    return;
  }
  downloadFile(file);
}

// 判斷是不是電腦：手機／平板（Android、iPhone、iPad）以外都算電腦
function isDesktop(){
  if(navigator.userAgentData && typeof navigator.userAgentData.mobile === "boolean"){
    if(navigator.userAgentData.mobile) return false;
  }
  const ua = navigator.userAgent || "";
  if(/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return false;
  // iPadOS 的 Safari 會偽裝成 Mac，用「有觸控螢幕」分辨
  if(/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) return false;
  return true;
}

function downloadFile(file){
  const a = document.createElement("a");
  a.href = URL.createObjectURL(file);
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  showToast("已下載 PDF，可直接拖進 LINE 或附加到 Email", 3000);
}

let toastTimer = null;
function showToast(msg, ms = 2200){
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), ms);
}
function hideToast(){
  clearTimeout(toastTimer);
  document.getElementById("toast").classList.remove("show");
}

/* ---- 頁尾顯示目前手機上運作的程式版本（取自 sw.js 的快取名稱 toolbox-cache-vN），
 *      方便確認手機有沒有更新到最新版 ---- */
async function showAppVersion(){
  try{
    if(!("caches" in window)) return;
    const v = (await caches.keys()).map(k => (k.match(/^toolbox-cache-v(\d+)$/) || [])[1]).filter(Boolean)
      .map(Number).sort((a, b) => b - a)[0];
    if(v) document.getElementById("appVersion").textContent = `・v${v}`;
  }catch(e){}
}

/* ---- 頁尾：官網連結 + 最後更新日期 ---- */
function renderFooter(){
  // 第一行：離線狀態（點一下＝檢查文件更新）＋全部下載、更新日期與程式版本
  // 第二行：官網連結、版權
  document.getElementById("siteFooter").innerHTML = `
    ${(typeof TEST_LINKS !== "undefined" ? TEST_LINKS : []).map(l =>
      `<div class="test-link"><a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>${l.note ? `<span class="test-tag">${l.note}</span>` : ""}${l.hint ? `<div class="test-hint">${l.hint}</div>` : ""}</div>`
    ).join("")}
    <div class="foot-line">
      <span class="offline-bar" id="offlineBar" hidden>
        <span class="offline-text"><span class="offline-dot"></span><span id="offlineStatus"></span></span>
        <button type="button" class="offline-btn" id="offlineBtn">全部下載</button>
      </span>
      <span class="foot-sep">·</span>
      <span>更新 ${LAST_UPDATED}<span id="appVersion"></span></span>
    </div>
    <div class="foot-line">
      <a class="site-link" href="${SITE_LINK.url}" target="_blank" rel="noopener">${SITE_LINK.label}</a>
      <span class="foot-sep">·</span>
      <span>© Everlight Chemical</span>
    </div>`;
}

/* ============================================================
 * 離線下載：PDF 存在手機裡（跟 sw.js 共用 toolbox-docs 這個快取）
 * - 已存好的文件，「PDF」小標示變綠色
 * - 「全部下載」：把還沒存的文件一次存好，出門前在 Wi-Fi 下按一次
 * ============================================================ */
const DOCS_CACHE = "toolbox-docs";

function docKey(url){
  const u = new URL(url, location.href);
  u.search = ""; u.hash = "";
  return u.href;
}

function allDocLinks(){
  return [...document.querySelectorAll("a.doc-link")];
}

/* ---- 連結加上版本代碼 ----
 * Android 的 PDF 檢視器會記住「同一個網址」開過的檔案，網址沒變就一直顯示它自己留的舊檔。
 * 所以已存在手機的文件，連結後面加 ?v=版本代碼（由 ETag／Last-Modified 算出）；
 * 檔案更新後代碼跟著變，檢視器就會當成新檔重新讀取。
 * sw.js 的 docKey() 會去掉 ?v=，所以離線快取還是同一份，不受影響。 */
function shortHash(s){
  let h = 0;
  for(let i = 0; i < s.length; i++){ h = (h * 31 + s.charCodeAt(i)) | 0; }
  return (h >>> 0).toString(16);
}
function setVersionedHref(a, res){
  const base = a.dataset.base || a.getAttribute("href").split("?")[0];
  a.dataset.base = base;
  const tag = res && (res.headers.get("etag") || res.headers.get("last-modified"));
  a.setAttribute("href", tag ? `${base}?v=${shortHash(tag)}` : base);
}

async function refreshOffline(){
  if(!("caches" in window)) return;
  const bar = document.getElementById("offlineBar");
  bar.hidden = false;
  let cache;
  try{ cache = await caches.open(DOCS_CACHE); }catch(e){ bar.hidden = true; return; }
  const links = allDocLinks();
  let n = 0;
  await Promise.all(links.map(async a => {
    const res = await cache.match(docKey(a.getAttribute("href")));
    const hit = !!res;
    setVersionedHref(a, res);
    a.querySelector(".doc-icon").classList.toggle("cached", hit);
    if(hit) n++;
  }));
  if(downloading) return;
  const all = n === links.length;
  document.getElementById("offlineStatus").textContent = all ? `✓ 文件已離線 ${n}/${links.length}` : `文件離線 ${n}/${links.length}`;
  bar.classList.toggle("complete", all);
  bar.classList.toggle("partial", !all && n > 0);
  document.getElementById("offlineBtn").hidden = all;
}

// 存一份 PDF：整份讀成 blob 再存，保留 ETag／Last-Modified（跟 sw.js 的 storeDoc 同格式）
async function storeDoc(cache, key, res){
  const blob = await res.blob();
  const headers = { "Content-Type": "application/pdf" };
  const etag = res.headers.get("etag");
  const lm = res.headers.get("last-modified");
  if(etag) headers["ETag"] = etag;
  if(lm) headers["Last-Modified"] = lm;
  await cache.put(key, new Response(blob, { status: 200, headers }));
}

let downloading = false;
async function downloadAll(){
  if(downloading) return;
  downloading = true;
  const btn = document.getElementById("offlineBtn");
  const status = document.getElementById("offlineStatus");
  btn.hidden = true;
  // 請瀏覽器把這些檔案當成重要資料，空間不足時不要自動清掉
  try{ if(navigator.storage && navigator.storage.persist) await navigator.storage.persist(); }catch(e){}

  const cache = await caches.open(DOCS_CACHE);
  const keys = [...new Set(allDocLinks().map(a => docKey(a.getAttribute("href"))))];
  const todo = [];
  let have = 0;
  for(const k of keys){ if(await cache.match(k)) have++; else todo.push(k); }

  // 進度顯示「總數」：已存好的 + 這次下載完的。中途離開，已完成的會保留，
  // 回來再按一次只下載剩下的，數字接著跑，不會從 0 開始。
  const show = () => { status.textContent = `下載中 ${have}/${keys.length}…`; };
  show();
  let fail = 0;
  const queue = todo.slice();
  const worker = async () => {
    while(queue.length){
      const k = queue.shift();
      try{
        const res = await fetch(k, { cache: "no-cache" });
        if(!res.ok) throw new Error(res.status);
        await storeDoc(cache, k, res);
        have++;
      }catch(e){ fail++; }
      show();
      markCached(k);
    }
  };
  await Promise.all([worker(), worker(), worker()]);   // 同時下載 3 份
  downloading = false;
  await refreshOffline();
  showToast(fail ? `有 ${fail} 份下載失敗，請確認網路後再按一次` : "全部文件已存在手機，離線也能開", 3000);
}

// 單一文件存好後，馬上把它的 PDF 標示變綠色
async function markCached(key){
  try{
    const hit = !!(await (await caches.open(DOCS_CACHE)).match(key));
    allDocLinks().forEach(a => {
      if(docKey(a.getAttribute("href")) === key) a.querySelector(".doc-icon").classList.toggle("cached", hit);
    });
  }catch(e){}
}

/* ---- 背景檢查新版：每次打開／切回工具箱、有網路時（2 分鐘內不重複）----
 * 只送 HEAD（不下載內容）比對 ETag／Last-Modified，有變才重新下載那一份。
 * 舊存檔若沒有版本資訊，也直接重新下載一次。
 * 刻意不在打開 PDF 時做，避免 iPhone 顯示 PDF 時快取被寫入而空白。 */
let checking = false;
// 伺服器回報的檔案大小：優先用 Content-Length；沒有的話，從 GitHub Pages 的 ETag（"時間-大小"，16 進位）取大小
function fileSize(res){
  const len = Number(res.headers.get("content-length") || 0);
  if(len) return len;
  const m = (res.headers.get("etag") || "").match(/-([0-9a-f]+)"$/i);
  return m ? parseInt(m[1], 16) : 0;
}
// force = true：使用者手動點「檢查更新」，不受 2 分鐘限制，並一定回報結果
async function checkDocUpdates(force = false){
  if(downloading || checking) return;
  if(!navigator.onLine){ if(force) showToast("目前沒有網路，無法檢查更新"); return; }
  const KEY = "toolbox-doc-check";
  try{
    const last = Number(localStorage.getItem(KEY) || 0);
    if(!force && Date.now() - last < 2 * 60 * 1000) return;
    localStorage.setItem(KEY, String(Date.now()));
  }catch(e){}
  checking = true;
  if(force) showToast("檢查文件更新中…", 15000);
  const SAME_KEY = "toolbox-doc-same";
  let sameAs = {};
  try{ sameAs = JSON.parse(localStorage.getItem(SAME_KEY) || "{}"); }catch(e){}
  try{
    const cache = await caches.open(DOCS_CACHE);
    const keys = [...new Set(allDocLinks().map(a => docKey(a.getAttribute("href"))))];
    const queue = keys.slice();
    let updated = 0;
    const worker = async () => {
      while(queue.length){
        const k = queue.shift();
        try{
          const hit = await cache.match(k);
          if(!hit) continue;
          const head = await fetch(k, { method: "HEAD", cache: "no-store" });
          if(!head.ok) continue;
          const newTag = head.headers.get("etag") || head.headers.get("last-modified");
          const oldTag = hit.headers.get("etag") || hit.headers.get("last-modified");
          if(!newTag || newTag === oldTag || newTag === sameAs[k]) continue;
          // GitHub Pages 每次 commit 都會把「所有檔案」的 ETag／Last-Modified 換成部署時間，
          // 內容沒變也一樣。所以標記不同時再比對檔案大小：大小相同 → 視為沒改，
          // 只記下新標記（存在 localStorage，不寫快取、不重新下載），下次就不再比。
          const newSize = fileSize(head);
          const oldSize = (await hit.blob()).size;
          if(newSize && newSize === oldSize){ sameAs[k] = newTag; continue; }
          const res = await fetch(k, { cache: "no-store" });
          if(res.ok){ await storeDoc(cache, k, res); delete sameAs[k]; updated++; }
        }catch(e){ /* 網路不穩就略過，下次再檢查 */ }
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    try{ localStorage.setItem(SAME_KEY, JSON.stringify(sameAs)); }catch(e){}
    if(updated){ await refreshOffline(); showToast(`已更新 ${updated} 份文件到最新版`, 2500); }
    else if(force) showToast("所有文件都是最新版", 2000);
  }catch(e){
    if(force) showToast("檢查失敗，請稍後再試");
  }finally{ checking = false; }
}

/* ---- 叫醒 Service Worker ----
 * iPhone 會把閒置的 Service Worker 暫停；點 PDF 當下才叫醒，有時來不及而顯示「無法開啟」。
 * 手指一碰到文件（還沒放開）、或 App 切回前景時，先送訊號叫醒它。 */
let lastWarm = 0;
function warmUpSW(){
  if(!("serviceWorker" in navigator) || !navigator.serviceWorker.controller) return;
  const now = Date.now();
  if(now - lastWarm < 3000) return;   // 3 秒內不重複送
  lastWarm = now;
  try{ navigator.serviceWorker.controller.postMessage("warmup"); }catch(e){}
}

function initOffline(){
  if(!("caches" in window)) return;
  const docTypes = document.getElementById("docTypes");
  docTypes.addEventListener("touchstart", e => { if(e.target.closest("a.doc-link")) warmUpSW(); }, { passive: true });
  docTypes.addEventListener("pointerdown", e => { if(e.target.closest("a.doc-link")) warmUpSW(); });
  // 展開文件清單時也先叫醒一次（通常點開清單後才會點文件）
  document.getElementById("docTabs").addEventListener("click", e => { if(e.target.closest(".doc-tab")) warmUpSW(); });
  window.addEventListener("pageshow", warmUpSW);
  document.getElementById("offlineBtn").addEventListener("click", downloadAll);
  // 點頁尾的離線狀態（例如「✓ 文件已離線 40/40」）＝立刻檢查文件更新
  const statusEl = document.querySelector(".offline-text");
  statusEl.setAttribute("role", "button");
  statusEl.title = "點一下檢查文件更新";
  statusEl.addEventListener("click", () => { if(!downloading) checkDocUpdates(true).catch(() => {}); });
  // 點開文件後，過幾秒更新綠色標示（打開過的文件會自動存進手機）
  document.getElementById("docTypes").addEventListener("click", e => {
    if(e.target.closest("a.doc-link")) setTimeout(refreshOffline, 4000);
  });
  document.addEventListener("visibilitychange", () => {
    if(document.visibilityState === "visible"){
      warmUpSW(); refreshOffline();
      setTimeout(() => { checkDocUpdates().catch(() => {}); }, 3000);
    }
  });
  refreshOffline();
  // 首頁顯示幾秒後，才在背景檢查文件有沒有新版，不影響開啟速度
  setTimeout(() => { checkDocUpdates().catch(() => {}); }, 3000);
}

renderToolCategories();
renderDocTypes();
showActiveType();
initSearch();
renderFooter();
showAppVersion();
initOffline();

/* ---- PWA：Service Worker 註冊，自動偵測新版並刷新 ---- */
if("serviceWorker" in navigator){
  window.addEventListener("load", ()=>{
    navigator.serviceWorker.register("./sw.js").then(reg=>{
      // 每次載入都主動檢查有沒有新版 sw.js／快取內容
      reg.update();
    }).catch(err=>{
      console.error("Service worker registration failed:", err);
    });
  });

  // 新的 Service Worker 一旦接管頁面，代表已經套用新版，
  // 自動刷新一次讓桌面板拿到最新內容，不用手動清快取
  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", ()=>{
    if(refreshing) return;
    refreshing = true;
    window.location.reload();
  });
}
