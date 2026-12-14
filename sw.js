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
// - 開啟時：先把整份檔案讀進記憶體，再交給畫面；開啟當下「絕對不寫入快取」。
//   （iPhone Safari：PDF 交給畫面的同時，若快取正在被寫入，畫面會一片空白。
//     v18 的 DM、v22 的手冊都是這樣壞的。）
// - 檢查新版：不在這裡做，改由頁面（app.js）在首頁打開時，於背景比對 ETag 再更新。
//
// 重要：每次更新這份 sw.js，記得把 CACHE_NAME 的版本號 +1。
// DOCS_CACHE 的名稱不要改，改了大家存好的文件會全部要重新下載。
// ============================================================

const CACHE_NAME = "toolbox-cache-v43";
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

// 存一份 PDF 進文件快取：整份讀成 blob 再存，保留 ETag／Last-Modified 供日後比對新版
async function storeDoc(docs, key, res) {
  const blob = await res.blob();
  const headers = { "Content-Type": "application/pdf" };
  const etag = res.headers.get("etag");
  const lm = res.headers.get("last-modified");
  if (etag) headers["ETag"] = etag;
  if (lm) headers["Last-Modified"] = lm;
  await docs.put(key, new Response(blob, { status: 200, headers }));
  return blob;
}

// 安裝：核心檔案必須成功；手冊逐一存進文件快取（已經存過的跳過，失敗也不影響安裝）
self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const core = await caches.open(CACHE_NAME);
    await core.addAll(CORE_URLS.map((u) => new Request(u, { cache: "no-cache" })));
    const docs = await caches.open(DOCS_CACHE);
    for (const u of MANUAL_URLS) {
      const key = docKey(u);
      if (await docs.match(key)) continue;
      try {
        const res = await fetch(key);
        if (res.ok) await storeDoc(docs, key, res);
      } catch (e) { /* 失敗就略過，下次打開時再存 */ }
    }
  })());
  self.skipWaiting();
});

// 啟用：只清掉「工具箱自己」的舊版程式快取（toolbox-cache- 開頭），並立刻接管。
// 注意：ecictechdiv.github.io 底下所有工具（浸染試染、CPB、能耗、技服資料庫、大師之路）共用同一個快取空間，
// 不能用「名稱不等於自己就刪」的寫法，否則會把別的工具的離線檔、或工具箱的 PDF（toolbox-docs）一起刪掉。
// （v43 前各工具都是這樣寫，更新任何一個工具後，工具箱的 PDF 就被清空要重新下載。）
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith("toolbox-cache-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// 交給畫面的 PDF：整份 blob 包成全新的 Response，不和快取共用資料流
// （保留 ETag／Last-Modified，頁面才能比對新版）
function pdfResponse(blob, src) {
  const headers = { "Content-Type": "application/pdf", "Content-Length": String(blob.size) };
  const etag = src && src.headers.get("etag");
  const lm = src && src.headers.get("last-modified");
  if (etag) headers["ETag"] = etag;
  if (lm) headers["Last-Modified"] = lm;
  return new Response(blob, { status: 200, headers });
}

// 取得一份 PDF：手機裡有就整份讀出來給畫面；沒有就先完整下載、存好，再給畫面
async function servePdf(event) {
  const key = docKey(event.request.url);
  const docs = await caches.open(DOCS_CACHE);
  const hit = await docs.match(key);
  // 已存好：直接把快取裡的檔案交給畫面（最快；開啟當下不會有任何快取寫入）
  if (hit) return hit;

  const res = await fetch(key);
  if (!res.ok) return res;
  const blob = await storeDoc(docs, key, res);   // 先存完（await），才交給畫面
  return pdfResponse(blob, res);
}

// 頁面送來的「叫醒」訊號：iPhone 會把閒置的 Service Worker 暫停，
// 點 PDF 時才臨時叫醒可能來不及（顯示無法開啟、退回重開又可以）。
// 頁面在手指碰到文件、或 App 切回前景時先送這個訊號，讓它事先醒著。
self.addEventListener("message", (event) => {
  if (event.data === "warmup") {
    event.waitUntil(caches.open(DOCS_CACHE).then(() => {
      if (event.ports && event.ports[0]) event.ports[0].postMessage("ready");
    }));
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;
  // 分段讀取（Range）請求不攔截，交給瀏覽器直接處理，
  // 否則手機的 PDF 檢視器會卡住或空白
  if (req.headers.has("range")) return;

  if (/\.pdf$/i.test(new URL(req.url).pathname)) {
    // 頁面「全部下載」「檢查新版」送出的請求（cache: no-cache / no-store）直接連伺服器，
    // 不能拿手機裡的舊檔回應，頁面自己會存
    if (req.mode !== "navigate" && (req.cache === "no-cache" || req.cache === "no-store")) return;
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
