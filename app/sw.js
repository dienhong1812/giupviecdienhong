const KHO = 'dh-app-7', MAY = 'https://script.google.com/macros/s/AKfycbz-I4N56aKuo2OijaFBNRG7wqqWe-9qKgPy0ecBopMy1ZOYEfmu2Nhh1CVAE5mDNzLj/exec';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(KHO).then((c) => c.addAll(['./', 'app.js', 'icon-192.png']))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith('/app/')) return;
  const khoa = u.pathname.endsWith('/') || u.pathname.endsWith('index.html') ? './' : e.request;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok) { const b = r.clone(); caches.open(KHO).then((c) => c.put(khoa, b)); } return r; }).catch(() => caches.match(khoa)));
});
const nhoThe = async () => { const r = await (await caches.open('dh-the')).match('/app/the'); return r ? r.text() : ''; };
const goiMay = async (b) => (await fetch(MAY, { signal: AbortSignal.timeout ? AbortSignal.timeout(9000) : undefined, method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ the: await nhoThe(), ...b }) })).json();
const hien = (t, c, tag, data, nut) => self.registration.showNotification(t, { body: c, icon: 'icon-192.png', badge: 'huy-hieu.png', tag: 'dh-' + tag, renotify: true, requireInteraction: !!nut, data, actions: nut || [] });
const hienKhach = (j) => hien(j.title || 'Có khách đang tìm người', (j.nghi ? 'Có thể là trung tâm: đã đăng ' + j.nghi + ' bài khác nhau.\n' : '') + j.trich + (j.nhom ? '\n\nNhóm: ' + j.nhom : ''), j.id, { mo: 'tl', id: j.id }, j.bl ? [{ action: 'mo', title: 'Trả lời' }] : [{ action: 'mo', title: 'Trả lời' }, { action: 'bo', title: 'Là trung tâm, bỏ' }]);
self.addEventListener('push', (e) => e.waitUntil((async () => {
  let d = {}; try { d = await goiMay({ commandType: 'APP_BAO' }); } catch (x) {}
  if (d.ok && d.thu) return hien('Thông báo đang hoạt động', 'Có khách là app báo ngay tại đây, đọc được nội dung bài và bấm bỏ qua nếu là trung tâm.', 'thu', { mo: '' });
  let n = 0;
  if (d.ok && d.goi) { n++; await hien('Có ' + d.goi + ' khách cần gọi', 'Khách vừa để lại số trên web. Gọi sớm dễ chốt hơn.', 'goi', { mo: 'goi' }); }
  if (d.ok && d.xin) { n++; await hien('Có người xin vào app', 'Bấm để duyệt.', 'ql', { mo: 'ql' }); }
  if (d.ok && d.ds) {
    /* mỗi khách một thông báo; khách đã báo rồi thì không báo lại, việc đã có người làm thì gỡ xuống */
    const k = await caches.open('dh-the'), c = await k.match('/app/dabao'), cu = c ? await c.json() : [];
    (await self.registration.getNotifications()).forEach((x) => { if (x.data && x.data.id && !d.ds.some((j) => j.id === x.data.id)) x.close(); });
    const moi = d.ds.filter((j) => !cu.includes(j.id)).slice(0, 4);
    for (const j of moi) { n++; await hienKhach(j); }
    await k.put('/app/dabao', new Response(JSON.stringify(cu.concat(moi.map((j) => j.id)).slice(-200))));
    /* nhiều người muốn đi làm thì gộp một thông báo */
    const lam = (d.lam || []).filter((j) => !cu.includes(j.id)); if (lam.length) { n++; moi.push(...lam); await hien(lam.length + ' người muốn đi làm', lam.map((j) => j.nguoi + (j.khu ? ', ' + j.khu : '')).join('\n'), 'lam', { mo: 'tl', id: lam[0].id }); await k.put('/app/dabao', new Response(JSON.stringify(cu.concat(moi.map((j) => j.id)).slice(-200)))); }
    if (!n && d.ds.length) { n++; await hienKhach(d.ds[0]); }
  }
  if (!n) await hien('Có việc mới', 'Bấm để mở app Diên Hồng.', 'viec', { mo: '' });
})()));
self.addEventListener('notificationclick', (e) => {
  const x = e.notification.data || {}; e.notification.close();
  if (e.action === 'bo') return e.waitUntil((async () => {
    let r = {}; try { r = await goiMay({ commandType: 'STAFF_MARK', kind: 'comment', id: x.id, action: 'failed', note: 'Bài của môi giới, không phải khách' }); } catch (y) {}
    if (!r.ok) await hien('Chưa lưu được', r.error || 'Mạng yếu. Bấm để mở app và bỏ lại.', x.id, x);
  })());
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => { const w = l.find((y) => y.url.includes('/app/')); if (w) { w.postMessage({ mo: x.mo || 'tl', id: x.id }); return w.focus(); } return self.clients.openWindow('/app/#' + (x.mo || '') + (x.id ? '=' + x.id : '')); }));
});
/* trình duyệt tự đổi địa chỉ nhận thông báo: đăng ký lại ngay, không chờ mở app */
self.addEventListener('pushsubscriptionchange', (e) => e.waitUntil((async () => {
  const r0 = await (await caches.open('dh-the')).match('/app/the'); if (!r0) return; const the = await r0.text();
  const g = async (b) => (await fetch(MAY, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ the, ...b }) })).json();
  const k = await g({ commandType: 'APP_KHOA' }), b = atob(k.khoa.replace(/-/g, '+').replace(/_/g, '/'));
  const s = await self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(b, (x) => x.charCodeAt(0)) });
  await g({ commandType: 'APP_PUSH', sub: { endpoint: s.endpoint } });
})()));
