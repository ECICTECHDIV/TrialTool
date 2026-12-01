// ============================================================
// 紡織技術服務工具箱 - Service Worker
//
// 兩個快取：
// 1. CACHE_NAME（toolbox-cache-vN）：頁面本體、JS、圖示。
//    每次改版號就整個換新，確保大家拿到最新程式。
// 2. DOCS_CACHE（toolbox-docs）：所有 PDF（手冊、產品 DM、迷你卡）。
//    改版時「不清掉」，存過的文件不用重新下載。
//
// PDF 的規則：
// - 手冊：安裝時自動存進手機。
// - 產品 DM、迷你卡：打開過一次就存進手機；或在頁面按「全部下載」一次存好。
// - 開啟時一律「從手機裡存好的檔案」交給畫面顯示
//   （iPhone Safari 對「邊下載邊轉交」的 PDF 會一片空白，
//     先完整存好再從快取讀出來，跟手冊同一條路，才穩定）。
// - 有網路時，背景順便檢查 GitHub 上的檔案有沒有更新，有就換掉手機裡的舊版。
//
// 重要：每次更新這份 sw.js，記得把 CACHE_NAME 的版本號 +1。
// DOCS_CACHE 的名稱不要改，改了大家存好的文件會全部要重新下載。
// ============================================================

const CACHE_NAME = "toolbox-cache-v22";
const DOCS_CACHE = "toolbox-docs";

const CORE_URLS = [
  "./",
  "./index.html",
  "./data.js",
  "./app.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
];
const MANUAL_URLS = [
  "./everzol-manual.pdf",
  "./everzol-erc-solution.pdf",
  "./everacid-everset-manual.pdf",
  "./everzol-continuous-dyeing-manual.pdf",
  "./evercion-manual.pdf",
  "./everdirect-manual.pdf",
];

// 用「完整網址、不含 ?參數」當快取的鑰匙，頁面和 SW 兩邊才對得上
const docKey = (url) => {
  const u = new URL(url, self.location.href);
  u.search = "";
  u.hash = "";
  return u.href;
};

// 安裝：核心檔案必須成功；手冊逐一存進文件快取（已經存過的跳過，失敗也不影響安裝）
self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const core = await caches.open(CACHE_NAME);
    await core.addAll(CORE_URLS.map((u) => new Request(u, { cache: "no-cache" })));
    const docs = await caches.open(DOCS_CACHE);
    await Promise.all(MANUAL_URLS.map(async (u) => {
      const key = docKey(u);
      if (await docs.match(key)) return;
      try {
        const res = await fetch(key);
        if (res.ok) await docs.put(key, res);
      } catch (e) { /* 失敗就略過，下次打開時再存 */ }
    }));
  })());
  self.skipWaiting();
});

// 啟用：清掉舊版的程式快取（文件快取 DOCS_CACHE 保留），並立刻接管
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key !== DOCS_CACHE)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// 取得一份 PDF：手機裡有就直接用；沒有就完整下載、存好，再從快取讀出來
async function servePdf(event) {
  const key = docKey(event.request.url);
  const docs = await caches.open(DOCS_CACHE);
  const hit = await docs.match(key);

  if (hit) {
    // 有網路時在背景檢查有沒有新版（沒變的話伺服器只回 304，幾乎不耗流量）
    event.waitUntil(
      fetch(key, { cache: "no-cache" })
        .then((res) => (res.ok ? docs.put(key, res) : null))
        .catch(() => {})
    );
    return hit;
  }

  const res = await fetch(key);
  if (!res.ok) return res;
  await docs.put(key, res.clone());
  return (await docs.match(key)) || res;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;
  // 分段讀取（Range）請求不攔截，交給瀏覽器直接處理，
  // 否則手機的 PDF 檢視器會卡住或空白
  if (req.headers.has("range")) return;

  if (/\.pdf$/i.test(new URL(req.url).pathname)) {
    event.respondWith(servePdf(event));
    return;
  }

  // 其他檔案：網路優先，但 4 秒沒回應就退回快取，避免訊號差時整頁卡住
  event.respondWith(
    new Promise((resolve) => {
      let done = false;
      const fallback = () =>
        caches.match(req).then((cached) => cached || Response.error());
      const timer = setTimeout(() => {
        if (done) return;
        fallback().then((r) => { if (!done) { done = true; resolve(r); } });
      }, 4000);
      // cache: "no-cache"：每次都向伺服器確認是否有新版，
      // 避免瀏覽器沿用最多 10 分鐘的舊 data.js / app.js
      fetch(req, { cache: "no-cache" }).then((res) => {
        clearTimeout(timer);
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        if (!done) { done = true; resolve(res); }
      }).catch(() => {
        clearTimeout(timer);
        fallback().then((r) => { if (!done) { done = true; resolve(r); } });
      });
    })
  );
});
