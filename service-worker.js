// Digital Three Star PWA — online-first, no application or user-data cache.
// No API, OAuth, or cross-origin requests are intercepted.
self.addEventListener('install', event => { event.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || req.mode !== 'navigate' || url.origin !== self.location.origin || url.pathname !== '/' || url.search) return;
  event.respondWith(fetch(req, {cache: 'no-store'}).catch(() => new Response(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>디지털 쓰리스타</title><style>body{font:16px system-ui,sans-serif;background:#f2f4f6;color:#191f28;padding:32px;line-height:1.6}a{color:#1765c1}</style></head><body><h1>디지털 쓰리스타</h1><p>인터넷 연결을 확인해 주세요. 추천과 로그인에는 인터넷 연결이 필요합니다.</p><p><a href="/">다시 접속하기</a></p></body></html>`, {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});
