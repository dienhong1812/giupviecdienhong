const KHO = 'dh-app-1', MAY = 'https://script.google.com/macros/s/AKfycbz-I4N56aKuo2OijaFBNRG7wqqWe-9qKgPy0ecBopMy1ZOYEfmu2Nhh1CVAE5mDNzLj/exec';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(KHO).then((c) => c.addAll(['./', 'app.js', 'icon-192.png']))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith('/app/')) return;
  const khoa = u.pathname.endsWith('/') || u.pathname.endsWith('index.html') ? './' : e.request;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok) { const b = r.clone(); caches.open(KHO).then((c) => c.put(khoa, b)); } return r; }).catch(() => caches.match(khoa)));
});
self.addEventListener('push', (e) => e.waitUntil((async () => {
  let t = 'Có việc mới', c = 'Bấm để mở app Diên Hồng.', m = '';
  try {
    const r0 = await (await caches.open('dh-the')).match('/app/the');
    const the = r0 && await r0.text();
    const d = await (await fetch(MAY, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ commandType: 'APP_BAO', the }) })).json();
    if (d.ok && d.goi) { t = 'Có ' + d.goi + ' khách cần gọi'; c = 'Khách vừa để lại số trên web. Gọi sớm dễ chốt hơn.'; m = 'goi'; }
    else if (d.ok && d.xin) { t = 'Có người xin vào app'; c = 'Bấm để duyệt.'; m = 'ql'; }
    else if (d.ok && d.san) { t = d.san > 1 ? d.san + ' khách đang tìm người' : 'Có khách đang tìm người'; c = d.moi + '. Câu trả lời đã soạn sẵn.'; m = 'tl'; }
  } catch (x) {}
  await self.registration.showNotification(t, { body: c, icon: 'icon-192.png', badge: 'huy-hieu.png', tag: 'dh-' + (m || 'viec'), renotify: true, data: m });
})()));
self.addEventListener('notificationclick', (e) => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => { const w = l.find((x) => x.url.includes('/app/')); if (w) { w.postMessage({ mo: e.notification.data }); return w.focus(); } return self.clients.openWindow('/app/#' + (e.notification.data || '')); })); });
