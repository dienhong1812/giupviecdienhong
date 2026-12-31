/* Bảng điều hành cho quản lý. Dữ liệu lấy từ máy chủ Imedung bằng thẻ máy của app. */
(function () {
  'use strict';
  var MAY = 'https://script.google.com/macros/s/AKfycbz-I4N56aKuo2OijaFBNRG7wqqWe-9qKgPy0ecBopMy1ZOYEfmu2Nhh1CVAE5mDNzLj/exec';
  var doc = function (k, m) { try { var v = localStorage.getItem(k); return v === null ? m : JSON.parse(v); } catch (e) { return m; } };
  var luu = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var the = doc('dhThe', ''); if (!the) { location.replace('./?admin'); return; }
  var $ = function (i) { return document.getElementById(i); }, T = $('than');
  var S = { v: null, w: null, g: null, l: null, o: null, n: null, st: null, loi: {} }, N = doc('dhKt', 7), M = location.hash.slice(1) || 'tq', moi = null, hoi = '', ban = 0;
  var I = {
    tq: '<path d="M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1"/><path d="M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1"/><path d="M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1"/><path d="M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1"/>',
    kh: '<path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2"/><path d="M15 7a2 2 0 0 1 2 2"/><path d="M15 3a6 6 0 0 1 6 6"/>',
    db: '<path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3"/>',
    nv: '<path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/>',
    web: '<path d="M19.5 7a9 9 0 0 0 -7.5 -4a8.991 8.991 0 0 0 -7.484 4"/><path d="M11.5 3a16.989 16.989 0 0 0 -1.826 4"/><path d="M12.5 3a16.989 16.989 0 0 1 1.828 4"/><path d="M19.5 17a9 9 0 0 1 -7.5 4a8.991 8.991 0 0 1 -7.484 -4"/><path d="M11.5 21a16.989 16.989 0 0 1 -1.826 -4"/><path d="M12.5 21a16.989 16.989 0 0 0 1.828 -4"/><path d="M2 10l1 4l1.5 -4l1.5 4l1 -4"/><path d="M17 10l1 4l1.5 -4l1.5 4l1 -4"/><path d="M9.5 10l1 4l1.5 -4l1.5 4l1 -4"/>',
    ai: '<path d="M6 4m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M12 2v2"/><path d="M9 12v9"/><path d="M15 12v9"/><path d="M5 16l4 -2"/><path d="M15 14l4 2"/><path d="M9 18h6"/><path d="M10 8v.01"/><path d="M14 8v.01"/>',
    tai: '<path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/>', trang: '<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"/>',
    app: '<path d="M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-14z"/><path d="M11 4h2"/><path d="M12 17v.01"/>', ra: '<path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2"/><path d="M9 12h12l-3 -3"/><path d="M18 15l3 -3"/>'
  };
  var ic = function (k) { return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + I[k] + '</svg>'; };
  var TEN = { tq: 'Tổng quan', kh: 'Khách hàng', db: 'Đăng bài', nv: 'Nhân viên', web: 'Website và Google', ai: 'Đội AI' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function so(s) { return String(s || '').replace(/[^0-9+]/g, ''); }
  function lk(u) { return /^https?:\/\//.test(u || '') ? esc(u) : '#'; }
  function n(x) { return Number(x || 0).toLocaleString('vi-VN'); }
  function p2(x) { return (x < 10 ? '0' : '') + x; }
  function gio(t) { if (!t) return ''; var d = new Date(t), h = p2(d.getHours()) + ':' + p2(d.getMinutes()); return d.toDateString() === new Date().toDateString() ? h + ' hôm nay' : h + ' ' + d.getDate() + '/' + (d.getMonth() + 1); }
  function ng(t) { var d = new Date(t + 7 * 3600000); return d.toISOString().slice(0, 10); }
  function dn(s) { return Number(s.slice(8)) + '/' + Number(s.slice(5, 7)); }
  function ds(k, lui) { var a = [], t = Date.now() - (lui || 0) * 86400000; for (var i = k - 1; i >= 0; i--) a.push(ng(t - i * 86400000)); return a; }
  function bao(s, x) { var b = $('bao'); b.textContent = s; b.className = 'on' + (x ? ' loi' : ''); clearTimeout(bao.h); bao.h = setTimeout(function () { b.className = ''; }, x ? 5000 : 2600); }
  function goi(b) { b.the = the; b.accessKey = the; return fetch(MAY, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, mang: true, error: 'Mạng yếu, chưa kết nối được máy chủ.' }; }); }

  /* ---------- tải ---------- */
  function tai(chi) {
    ban++; $('luc').textContent = 'Đang tải số liệu...';
    var L = { v: 'APP_VIEC', l: 'LEAD_LIST', w: 'WEB_STATS', st: 'STATE_GET', g: 'GSC_STATS', o: 'DOI_GET', n: 'STAFF_SAN_NHOM' };
    return Promise.all((chi || Object.keys(L)).map(function (k) {
      return goi({ commandType: L[k] }).then(function (r) {
        if (k === 'v' && (r.la || (r.ok && !r.ql))) { location.replace(r.la ? './?admin' : './'); return; }
        if (r.ok) { S[k] = k === 'o' ? r.d : k === 'st' ? r.state : r; delete S.loi[k]; } else S.loi[k] = r.error || 'Lỗi';
        ve();
      });
    })).then(function () { ban--; if (!ban) $('luc').textContent = Object.keys(S.loi).length ? 'Một phần số liệu chưa tải được, bấm nút tải lại.' : 'Cập nhật lúc ' + gio(Date.now()).replace(' hôm nay', ''); });
  }

  /* ---------- tính ---------- */
  function viec() { /* mọi việc đã xong: đăng nhóm và trả lời khách */
    var s = (S.st || {}).sales || {}, gr = {}; (s.groups || []).forEach(function (g) { gr[g.id] = g; });
    return (s.posts || []).filter(function (p) { return p.status === 'posted' || p.status === 'failed'; }).map(function (p) { return { k: 'Đăng nhóm', t: (gr[p.groupId] || {}).name || 'Kênh đã xoá', ai: p.postedBy || p.failedBy || '', at: p.postedAt || p.failedAt || 0, ok: p.status === 'posted', note: p.failNote || '', u: p.postUrl || (gr[p.groupId] || {}).url }; })
      .concat((s.tasks || []).filter(function (t) { return t.status === 'done' || t.status === 'failed'; }).map(function (t) { return { k: 'Trả lời khách', t: t.title || '', ai: t.doneBy || '', at: t.doneAt || t.updatedAt || 0, ok: t.status === 'done', note: t.failNote || '', u: t.resultUrl || t.url }; })).sort(function (a, b) { return b.at - a.at; });
  }
  function webNgay(d, k) { var x = ((S.w || {}).days || {})[d]; return x ? Number(x[k] || 0) : 0; }
  function tong(a, f) { return a.reduce(function (t, d) { return t + f(d); }, 0); }
  function khach() { return ((S.l || {}).leads || []).filter(function (x) { return x.src !== 'test'; }); }
  function sanNgay(d) { return (((S.n || {}).ngay || {})[d] || {}); }
  function gop(k, lay) { var o = {}; ds(N).forEach(function (d) { var x = (((S.w || {}).days || {})[d] || {})[k] || {}; Object.keys(x).forEach(function (i) { if (!lay || lay(i)) o[i] = (o[i] || 0) + x[i]; }); }); return Object.keys(o).map(function (i) { return [i, o[i]]; }).sort(function (a, b) { return b[1] - a[1]; }); }

  /* ---------- mảnh giao diện ---------- */
  function the_(t, h, c, phu) { return '<div class="' + (c || 'col-12') + '"><div class="card h-100"><div class="card-header"><h2 class="card-title">' + t + '</h2>' + (phu ? '<div class="card-actions text-secondary">' + phu + '</div>' : '') + '</div>' + h + '</div></div>'; }
  function trong(s) { return '<div class="trong">' + s + '</div>'; }
  function cho(k, h) { return S[k] ? h() : trong(S.loi[k] ? esc(S.loi[k]) : 'Đang tải...'); }
  function cot(ngay, f, dv) {
    var a = ngay.map(f), m = Math.max.apply(null, a.concat(1));
    if (!tong(a, function (x) { return x; })) return trong('Chưa có số liệu trong ' + N + ' ngày này.');
    return '<div class="card-body"><div class="text-secondary small mb-1">Cao nhất ' + n(m) + ' ' + dv + ' một ngày</div><div class="bd">' + a.map(function (x, i) { var s = dn(ngay[i]) + ': ' + n(x) + ' ' + dv; return '<i tabindex="0" aria-label="' + s + '" data-chi="' + s + '" style="--h:' + (x / m * 100) + '%;--m:' + (x ? 3 : 0) + 'px"></i>'; }).join('') + '</div><div class="tr"><span>' + dn(ngay[0]) + '</span><span>' + dn(ngay[ngay.length - 1]) + '</span></div></div>';
  }
  function ngang(a, ten) { if (!a.length) return trong('Chưa có số liệu trong ' + N + ' ngày này.'); var m = a[0][1] || 1; a.forEach(function (x) { m = Math.max(m, x[1]); }); return '<div class="card-body">' + a.slice(0, 8).map(function (x) { return '<div class="ng"><span title="' + esc(ten ? ten(x[0]) : x[0]) + '">' + esc(ten ? ten(x[0]) : x[0]) + '</span><b>' + n(x[1]) + '</b><u style="--w:' + (x[1] / m * 100) + '%"></u></div>'; }).join('') + '</div>'; }
  /* trên điện thoại bảng xếp dọc, nên mỗi ô mang theo tên cột */
  function bang(h, d, ko) { d = d.map(function (r) { var i = -1; return r.replace(/<td>/g, function (t) { i++; return i && h[i] ? '<td data-l="' + h[i] + '">' : t; }); }); return d.length ? '<div class="table-responsive"><table class="table card-table bang"><thead><tr>' + h.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + d.join('') + '</tbody></table></div>' : trong(ko); }
  function td(a) { return '<tr>' + a.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }
  function kpi(t, a, b, coTruoc) {
    var c = a - b, s = !coTruoc ? 'Chưa đủ ngày để so' : c === 0 ? 'Bằng ' + N + ' ngày trước' : (c > 0 ? 'Tăng ' : 'Giảm ') + n(Math.abs(c)) + ' so với ' + N + ' ngày trước';
    return '<div class="col-6 col-lg-3"><div class="card h-100"><div class="card-body"><div class="text-secondary">' + t + '</div><div class="so my-1">' + n(a) + '</div><div class="small ' + (coTruoc && c > 0 ? 'text-green' : coTruoc && c < 0 ? 'text-red' : 'text-secondary') + '">' + s + '</div></div></div></div>';
  }
  var NGUON = { direct: 'Gõ thẳng hoặc không rõ', google: 'Google', facebook: 'Facebook', zalo: 'Zalo', tiktok: 'TikTok', youtube: 'YouTube', test: 'Bản thử' };
  var TRANG = { '/': 'Trang chủ', '/blog.html': 'Danh sách bài viết', '/blog': 'Danh sách bài viết', '/tuyen-dung/tuyen-nguoi-giup-viec.html': 'Tuyển dụng', '/chinh-sach/bao-hanh-doi-nguoi.html': 'Chính sách đổi người', '/dich-vu/giup-viec-theo-gio.html': 'Giúp việc theo giờ', '/dich-vu/giup-viec-o-lai.html': 'Giúp việc ở lại', '/dich-vu/cham-soc-nguoi-gia.html': 'Chăm người già', '/dich-vu/cham-tre-cham-be.html': 'Chăm trẻ', '/dich-vu/cham-nguoi-benh-vien.html': 'Chăm người ở bệnh viện', '/dich-vu/cham-nguoi-an-xong.html': 'Chăm người ăn xông', '/dich-vu/giup-viec-tet.html': 'Giúp việc Tết', '/khu-vuc/giup-viec-cau-giay.html': 'Khu vực Cầu Giấy', '/khu-vuc/giup-viec-tay-ho.html': 'Khu vực Tây Hồ', '/khu-vuc/giup-viec-thanh-xuan.html': 'Khu vực Thanh Xuân', '/khu-vuc/giup-viec-bac-tu-liem.html': 'Khu vực Bắc Từ Liêm', '/khu-vuc/giup-viec-nam-tu-liem.html': 'Khu vực Nam Từ Liêm', '/khu-vuc/giup-viec-phuc-dien-xuan-phuong.html': 'Khu vực Phúc Diễn, Xuân Phương' };
  function tenTrang(p) { return TRANG[p] || (/^\/bai-viet\//.test(p) ? 'Bài: ' : '') + p.replace(/^\/(dich-vu|bai-viet|khu-vuc|tuyen-dung|chinh-sach)\//, '').replace(/\.html?$/, '').replace(/^\//, '').replace(/-/g, ' '); }

  /* ---------- từng mục ---------- */
  function veTq() {
    var A = ds(N), B = ds(N, N), V = viec(), xong = {}, Q = S.v && S.v.ql; V.forEach(function (x) { if (x.ok) { var d = ng(x.at); xong[d] = (xong[d] || 0) + 1; } });
    var co = S.w && Object.keys(S.w.days).some(function (d) { return d <= B[0]; }), lh = function (d) { return webNgay(d, 'telPeople') + webNgay(d, 'zaloPeople') + webNgay(d, 'form'); };
    var o = function (t, s, m, g) { return '<div class="col-6 col-lg-3"><a href="#' + m + '" data-n="muc" data-v="' + m + '"><div class="card h-100 ' + (s ? 'co' : '') + '"><div class="card-body"><div class="so">' + n(s) + '</div><div>' + t + '</div><div class="small text-secondary">' + (s ? g : 'Không còn việc') + '</div></div></div></a></div>'; };
    var h = '<div class="row row-cards viec mb-3">' + (S.v ? o('Khách chờ gọi', khach().filter(function (x) { return x.status !== 'done'; }).length, 'kh', 'Bấm để giao người gọi') + o('Khách trên nhóm chờ trả lời', S.v.jobs.filter(function (j) { return j.kind === 'comment'; }).length, 'db', 'Câu trả lời đã soạn sẵn') + o('Bài chờ đăng nhóm', S.v.jobs.filter(function (j) { return j.kind === 'post'; }).length, 'db', 'Nhân viên đăng trong app') + o('Người xin vào', Q.cho.length, 'nv', 'Bấm để duyệt') : '<div class="col-12">' + cho('v') + '</div>') + '</div>';
    h += '<div class="row row-cards">' + kpi('Người vào web', tong(A, function (d) { return webNgay(d, 'people'); }), tong(B, function (d) { return webNgay(d, 'people'); }), co) + kpi('Lượt bấm gọi, Zalo, gửi form', tong(A, lh), tong(B, lh), co) + kpi('Bài đăng và trả lời', tong(A, function (d) { return xong[d] || 0; }), 0, false) + kpi('Khách AI tìm thấy', tong(A, function (d) { return sanNgay(d).khach || 0; }), 0, false);
    h += the_('Người vào web mỗi ngày', cho('w', function () { return cot(A, function (d) { return webNgay(d, 'people'); }, 'người'); }), 'col-lg-6') + the_('Việc nhân viên làm mỗi ngày', cho('st', function () { return cot(A, function (d) { return xong[d] || 0; }, 'việc'); }), 'col-lg-6');
    h += the_('Từ vào web tới để lại số', cho('w', function () { return ngang([['Người vào web', tong(A, function (d) { return webNgay(d, 'people'); })], ['Bấm Zalo', tong(A, function (d) { return webNgay(d, 'zaloPeople'); })], ['Bấm gọi', tong(A, function (d) { return webNgay(d, 'telPeople'); })], ['Gửi form', tong(A, function (d) { return webNgay(d, 'form'); })]]); }), 'col-lg-6') + the_('Ai làm được bao nhiêu', cho('st', function () { return xepNv(V, A); }), 'col-lg-6');
    var c = S.o && S.o.chienLuoc[0]; if (c) h += the_('AI nhận định', '<div class="card-body"><p class="cd">' + esc(c.nhanDinh) + '</p>' + ((c.chuTich || []).length ? '<b>Việc bạn nên tự làm</b><ul class="mb-0 cd">' + c.chuTich.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + '</div>', 'col-12', gio(c.at));
    return h + '</div>';
  }
  function xepNv(V, A) { var o = {}; V.forEach(function (x) { if (x.ok && A.indexOf(ng(x.at)) >= 0) o[x.ai || 'Không rõ'] = (o[x.ai || 'Không rõ'] || 0) + 1; }); return ngang(Object.keys(o).map(function (k) { return [k, o[k]]; }).sort(function (a, b) { return b[1] - a[1]; })); }
  function veKh() {
    return '<div class="row row-cards">' + the_('Khách để lại số trên web', cho('l', function () {
      var nguoi = S.v ? S.v.ql.ng.map(function (x) { return x.ten; }) : [];
      return bang(['Khách', 'Nhu cầu', 'Lúc', 'Giao cho', ''], khach().map(function (l) {
        var xong = l.status === 'done';
        return td(['<b>' + esc(l.ten || 'Chưa để tên') + '</b><br><a class="goi" href="tel:' + so(l.sdt) + '">' + esc(l.sdt) + '</a>', '<div class="cd">' + esc([l.viec, l.hinhthuc, l.dotuoi, l.luong, l.nhucau].filter(Boolean).join(', ')) + '</div>', gio(l.at), xong ? esc(l.doneBy) : '<select class="form-select" data-n="giao" data-v="' + esc(l.id) + '" aria-label="Giao cho"><option value="">Chưa giao</option>' + nguoi.concat(l.assignedTo && nguoi.indexOf(l.assignedTo) < 0 ? [l.assignedTo] : []).map(function (x) { return '<option' + (x === l.assignedTo ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select>', xong ? '<span class="badge bg-green-lt">Đã gọi ' + gio(l.doneAt) + '</span>' : '<button class="btn btn-primary" data-n="dagoi" data-v="' + esc(l.id) + '">Đã gọi xong</button>']);
      }), 'Chưa có khách nào để lại số. Khách điền form trên web sẽ hiện ở đây.');
    })) + '</div>';
  }
  function veDb() {
    var J = S.v ? S.v.jobs : [], V = viec();
    return '<div class="row row-cards">' + the_('Khách trên nhóm, chờ trả lời', cho('v', function () { return bang(['Khách cần gì', 'Bài của khách', 'Ai đang làm', ''], J.filter(function (j) { return j.kind === 'comment'; }).sort(function (a, b) { return b.at - a.at; }).map(function (j) { return td(['<b>' + esc(j.title) + '</b><br><span class="text-secondary">' + gio(j.at) + '</span>', '<div class="cd">' + esc(j.trich || j.rules) + '</div>', esc(j.claimedBy || 'Chưa ai nhận'), '<a class="btn" target="_blank" rel="noopener" href="' + lk(j.url) + '">Mở bài</a>']); }), 'Không còn khách nào chờ trả lời.'); }), 'col-12', '<a href="./">Mở app để trả lời</a>')
      + the_('Bài chờ đăng nhóm', cho('v', function () { return bang(['Nhóm', 'Nội dung', 'Ai đang làm', ''], J.filter(function (j) { return j.kind === 'post'; }).map(function (j) { return td(['<b>' + esc(j.title) + '</b>', '<div class="cd">' + esc(j.content.slice(0, 160)) + (j.content.length > 160 ? '...' : '') + '</div>', esc(j.claimedBy || 'Chưa ai nhận'), '<a class="btn" target="_blank" rel="noopener" href="' + lk(j.url) + '">Mở nhóm</a>']); }), 'Đã đăng hết bài. Cần soạn thêm bài mới.'); }))
      + the_('Đã làm gần đây', cho('st', function () { return bang(['Việc', 'Ở đâu', 'Ai làm', 'Lúc', 'Kết quả'], V.slice(0, 40).map(function (x) { return td([x.k, '<a target="_blank" rel="noopener" href="' + lk(x.u) + '">' + esc(x.t) + '</a>', esc(x.ai || 'AI'), gio(x.at), x.ok ? '<span class="badge bg-green-lt">Đã xong</span>' : '<span class="badge bg-orange-lt">Không đăng được</span> <span class="text-secondary">' + esc(x.note) + '</span>']); }), 'Chưa có bài nào được đăng.'); })) + '</div>';
  }
  function veNv() {
    if (!S.v) return cho('v');
    var Q = S.v.ql, V = viec(), A = ds(N), h = '<div class="row row-cards">';
    if (Q.cho.length) h += the_('Xin vào app', bang(['Tên', 'Máy', 'Lúc', ''], Q.cho.map(function (x) { var q = (x.may.match(/^QL(\d\d) /) || [])[1]; return td(['<b>' + esc(x.ten) + '</b>' + (x.trung ? '<br><span class="text-secondary">Trùng tên người đang có</span>' : ''), q ? 'Xin quyền quản lý, số trên máy họ là <b style="font-size:22px">' + q + '</b>' : esc(x.may), gio(x.at), '<div class="btn-list flex-nowrap">' + (q ? '' : '<button class="btn btn-primary" data-n="duyet" data-v="' + esc(x.id) + '" data-w="nv">Nhân viên</button>') + '<button class="btn" data-n="duyet" data-v="' + esc(x.id) + '" data-w="ql">Quản lý</button><button class="btn" data-n="duyet" data-v="' + esc(x.id) + '" data-w="khong">Từ chối</button></div>']); }), ''));
    h += the_('Mời người mới', '<div class="card-body">' + (moi ? '<p>Link của <b>' + esc(moi.ten) + '</b>, dùng một lần trong 3 ngày. Người nhận bấm vào là app biết ngay họ là ai.</p><input class="form-control mb-2" readonly value="' + esc(moi.link) + '" aria-label="Link mời"><div class="btn-list"><button class="btn btn-primary" data-n="chep">Chép lời mời</button><button class="btn" data-n="moikhac">Mời người khác</button></div>' : '<label class="form-label" for="tm">Tên người được mời</label><input class="form-control mb-2" id="tm" maxlength="40"><div class="btn-list"><button class="btn btn-primary" data-n="taomoi" data-w="nv">Tạo link nhân viên</button><button class="btn" data-n="taomoi" data-w="ql">Tạo link quản lý</button></div>') + '</div>', 'col-lg-5') + the_('Việc đã làm trong ' + N + ' ngày', cho('st', function () { return xepNv(V, A); }), 'col-lg-7');
    h += the_('Mọi người', bang(['Tên', 'Quyền', 'Hôm nay', N + ' ngày', 'Không đăng được', 'Thông báo', ''], Q.ng.map(function (x) {
      var m = V.filter(function (y) { return y.ai === x.ten && A.indexOf(ng(y.at)) >= 0; });
      return td(['<b>' + esc(x.ten) + '</b>' + (x.toi ? ' (bạn)' : ''), x.vai === 'ql' ? 'Quản lý' : 'Nhân viên', n(x.xong), n(m.filter(function (y) { return y.ok; }).length), n(m.filter(function (y) { return !y.ok; }).length), x.bao ? 'Đã bật' : 'Chưa bật', x.toi ? '' : '<div class="btn-list flex-nowrap"><button class="btn" data-n="sua" data-v="' + esc(x.id) + '" data-w="' + (x.vai === 'ql' ? 'nv' : 'ql') + '">' + (x.vai === 'ql' ? 'Chuyển nhân viên' : 'Chuyển quản lý') + '</button><button class="btn btn-outline-danger" data-n="xoa" data-v="' + esc(x.id) + '">' + (hoi === x.id ? 'Bấm lần nữa để gỡ' : 'Gỡ') + '</button></div>']);
    }), ''));
    return h + '</div>';
  }
  function veWeb() {
    var A = ds(N), G = S.g, gd = {}; ((G || {}).days || []).forEach(function (d) { gd[d.date] = d; });
    return '<div class="row row-cards">' + the_('Người vào web mỗi ngày', cho('w', function () { return cot(A, function (d) { return webNgay(d, 'people'); }, 'người'); }), 'col-lg-6') + the_('Khách đến từ đâu', cho('w', function () { return ngang(gop('src', function (i) { return i !== 'test'; }), function (k) { return NGUON[k] || k; }); }), 'col-lg-6')
      + the_('Lượt hiện trên Google', cho('g', function () { return cot(A, function (d) { return (gd[d] || {}).impressions || 0; }, 'lượt hiện'); }), 'col-lg-6', 'Google trả số chậm 2 đến 3 ngày') + the_('Lượt bấm từ Google', cho('g', function () { return cot(A, function (d) { return (gd[d] || {}).clicks || 0; }, 'lượt bấm'); }), 'col-lg-6')
      + the_('Trang được xem nhiều', cho('w', function () { return ngang(gop('pages', function (i) { return !/test|F:/.test(i); }), tenTrang); }), 'col-lg-5')
      + the_('Khách gõ gì trên Google, 28 ngày', cho('g', function () { return bang(['Từ khoá', 'Lượt hiện', 'Lượt bấm', 'Vị trí'], G.queries.slice(0, 12).map(function (q) { return td([esc(q.query), n(q.impressions), n(q.clicks), String(q.position).replace('.', ',')]); }), 'Google chưa có số liệu.'); }), 'col-lg-7') + '</div>';
  }
  var TT = { cho: ['Chờ làm', 'bg-secondary-lt'], xong: ['Đã làm', 'bg-green-lt'], bo: ['Đã bỏ', 'bg-secondary-lt'], loi: ['Lỗi', 'bg-red-lt'], hoan_tac: ['Đã trả lại', 'bg-secondary-lt'] };
  function veAi() {
    if (!S.o) return cho('o');
    var o = S.o, A = ds(N), c = o.chienLuoc[0], LOAI = { sua_trang: 'Sửa trang', chu_de: 'Viết blog', bai_kenh: 'Bài Facebook' };
    return '<div class="row row-cards">' + the_('Đội AI tự làm', '<div class="card-body"><label class="form-check form-switch"><input class="form-check-input" type="checkbox" data-n="auto"' + (o.auto ? ' checked' : '') + '><span class="form-check-label">' + (o.auto ? 'Đang tự chạy theo lịch' : 'Đang tạm dừng') + '</span></label><p class="text-secondary mb-0">6h đọc đối thủ, 7h thứ hai và thứ năm lên kế hoạch, 9h làm việc, 20h đo kết quả.</p><a class="btn mt-3" href="https://aidienhong.netlify.app/" target="_blank" rel="noopener">Mở aidienhong 3D</a></div>', 'col-lg-5')
      + the_('Khách AI tìm thấy', cho('n', function () { return cot(A, function (d) { return sanNgay(d).khach || 0; }, 'khách'); }), 'col-lg-7')
      + (c ? the_('Nhận định mới nhất', '<div class="card-body"><p class="cd mb-0">' + esc(c.nhanDinh) + '</p></div>', 'col-12', gio(c.at)) : '')
      + the_('Việc AI nhận', bang(['Việc', 'Mục tiêu', 'Trạng thái'], o.viec.slice(0, 15).map(function (v) { var t = TT[v.tt] || [v.tt, 'bg-secondary-lt']; return td([esc(LOAI[v.loai] || v.loai), '<div class="cd">' + esc(v.mucTieu) + '</div>', '<span class="badge ' + t[1] + '">' + esc(t[0]) + '</span>']); }), 'AI chưa nhận việc nào.'), 'col-lg-7')
      + the_('Đối thủ đang theo dõi', bang(['Đối thủ', 'Điểm yếu của họ'], o.doiThu.map(function (d) { return td(['<a target="_blank" rel="noopener" href="' + lk(d.url) + '">' + esc(d.ten) + '</a><br><span class="text-secondary">' + (d.lan ? 'Đọc ' + gio(d.lan) : 'Chưa đọc') + '</span>', '<div class="cd">' + esc((d.ho || {}).diem_yeu || d.loi || '') + '</div>']); }), 'Chưa có đối thủ.'), 'col-lg-5')
      + the_('Nơi AI đọc để tìm khách', cho('n', function () { return bang(['Nền tảng', 'Nơi đọc', 'Ai đã vào nhóm', 'Đọc lần cuối', 'Đã đọc', 'Khách thấy'], S.n.nhom.map(function (g) { return td([esc(g.nen || 'Facebook'), '<a target="_blank" rel="noopener" href="' + lk(g.url) + '">' + esc(g.ten) + '</a>', g.nen ? '' : esc(Object.keys(g.vao || {}).join(', ')) || 'Chưa có ai', g.lan ? gio(g.lan) : 'Chưa đọc', n(g.doc), n(g.khach)]); }), ''); }), 'col-12', 'Đọc theo khi nhân viên bấm Nhóm tiếp theo và lướt')
      + the_('Nhóm nên vào', cho('n', function () { return bang(['Nhóm', 'Thành viên', 'AI thấy lúc'], (S.n.goiY || []).slice(0, 40).map(function (g) { return td(['<a target="_blank" rel="noopener" href="' + lk(g.url) + '">' + esc(g.ten) + '</a>', esc(g.tv || ''), gio(g.at)]); }), 'AI chưa tìm thấy nhóm mới.'); }), 'col-12')
      + the_('Nhật ký', bang(['Lúc', 'Ai', 'Làm gì'], o.log.slice(0, 20).map(function (l) { return td([gio(l.at), esc(l.ai), '<div class="cd' + (l.loi ? ' text-red' : '') + '">' + esc(l.msg) + '</div>']); }), 'Chưa có gì.')) + '</div>';
  }

  var VE = { tq: veTq, kh: veKh, db: veDb, nv: veNv, web: veWeb, ai: veAi };
  function ve() {
    if (!VE[M]) M = 'tq'; var f = document.activeElement; if (f && f.id === 'tm' && f.value) return;
    var d = { kh: khach().filter(function (x) { return x.status !== 'done'; }).length, db: S.v ? S.v.jobs.length : 0, nv: S.v ? S.v.ql.cho.length : 0 };
    $('nav').innerHTML = Object.keys(TEN).map(function (k) { return '<li class="nav-item' + (k === M ? ' active' : '') + '"><a class="nav-link" href="#' + k + '" data-n="muc" data-v="' + k + '"' + (k === M ? ' aria-current="page"' : '') + '><span class="nav-link-icon">' + ic(k) + '</span><span class="nav-link-title">' + TEN[k] + '</span>' + (d[k] ? '<span class="badge bg-orange text-white">' + d[k] + '</span>' : '') + '</a></li>'; }).join('') + '<li class="nav-item mt-lg-4"><a class="nav-link" href="./"><span class="nav-link-icon">' + ic('app') + '</span><span class="nav-link-title">Mở app đăng bài</span></a></li><li class="nav-item"><a class="nav-link" href="#" data-n="thoat"><span class="nav-link-icon">' + ic('ra') + '</span><span class="nav-link-title">' + (hoi === 'thoat' ? 'Bấm lần nữa để thoát' : 'Đăng xuất') + '</span></a></li>';
    $('td').textContent = TEN[M]; document.querySelectorAll('#kt button').forEach(function (b) { var c = Number(b.dataset.v) === N; b.className = 'btn' + (c ? ' btn-primary' : ''); b.setAttribute('aria-pressed', c); });
    $('kt').style.display = M === 'kh' || M === 'db' ? 'none' : ''; T.innerHTML = VE[M]();
  }
  function lam(b, e, s, chi) { b.disabled = true; return goi(e).then(function (r) { hoi = ''; if (!r.ok) { b.disabled = false; bao(r.error, 1); return r; } bao(s); return tai(chi || ['v']).then(function () { return r; }); }); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-n]'); if (!b || b.tagName === 'SELECT' || b.type === 'checkbox') return;
    var k = b.dataset.n, v = b.dataset.v, w = b.dataset.w;
    if (k === 'muc') { e.preventDefault(); M = v; hoi = ''; history.replaceState(null, '', '#' + v); $('menu').classList.remove('show'); ve(); scrollTo(0, 0); }
    if (k === 'kt') { N = Number(v); luu('dhKt', N); ve(); }
    if (k === 'tai') tai();
    if (k === 'toi') { var t = document.documentElement.getAttribute('data-bs-theme') !== 'dark'; document.documentElement.setAttribute('data-bs-theme', t ? 'dark' : 'light'); try { localStorage.setItem('dhToi', t ? '1' : '0'); } catch (x) {} }
    if (k === 'thoat') { e.preventDefault(); if (hoi !== 'thoat') { hoi = 'thoat'; ve(); return; } ['dhThe', 'dhViec', 'dhSo', 'dhMo'].forEach(function (i) { localStorage.removeItem(i); }); if (window.caches) caches.delete('dh-the'); location.href = '/'; }
    if (k === 'dagoi') { var l = khach().filter(function (x) { return x.id === v; })[0] || {}; lam(b, { commandType: 'LEAD_SET', id: v, status: 'done', assignedTo: l.assignedTo || S.v.toi.ten }, 'Đã ghi nhận', ['l', 'v']); }
    if (k === 'duyet') lam(b, { commandType: 'APP_DUYET', id: v, vai: w }, w === 'khong' ? 'Đã từ chối' : 'Đã duyệt');
    if (k === 'sua') lam(b, { commandType: 'APP_SUA', id: v, vai: w }, 'Đã đổi quyền');
    if (k === 'xoa') { if (hoi !== v) { hoi = v; ve(); return; } lam(b, { commandType: 'APP_SUA', id: v, vai: 'xoa' }, 'Đã gỡ'); }
    if (k === 'taomoi') { var i = $('tm'), s = i.value.trim(); if (s.length < 2) { i.focus(); return bao('Nhập tên người được mời', 1); } b.disabled = true; goi({ commandType: 'APP_TAO_MOI', ten: s, vai: w }).then(function (r) { if (r.ok) { moi = r; i.value = ''; ve(); } else { b.disabled = false; bao(r.error, 1); } }); }
    if (k === 'chep') { navigator.clipboard.writeText('Chào ' + moi.ten + ', đây là app làm việc của Trung tâm Diên Hồng. Bấm link để cài, app tự nhận ra bạn: ' + moi.link).then(function () { bao('Đã chép, dán vào Zalo để gửi'); }, function () { bao('Chưa chép được, hãy chép link trong ô', 1); }); }
    if (k === 'moikhac') { moi = null; ve(); }
  });
  document.addEventListener('change', function (e) {
    var x = e.target; if (x.dataset.n === 'giao') { lam(x, { commandType: 'LEAD_SET', id: x.dataset.v, assignedTo: x.value }, x.value ? 'Đã giao cho ' + x.value : 'Đã bỏ giao', ['l', 'v']); }
    if (x.dataset.n === 'auto') lam(x, { commandType: 'DOI_SET', auto: x.checked }, x.checked ? 'Đội AI chạy lại theo lịch' : 'Đã tạm dừng Đội AI', ['o']);
  });
  function chi(e) { var i = e.target.closest && e.target.closest('[data-chi]'), c = $('chi'); if (!i) { c.style.opacity = 0; return; } c.textContent = i.dataset.chi; var r = i.getBoundingClientRect(), w = c.offsetWidth; c.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; c.style.top = (r.top - 34) + 'px'; c.style.opacity = 1; }
  document.addEventListener('mouseover', chi); document.addEventListener('focusin', chi); document.addEventListener('scroll', function () { $('chi').style.opacity = 0; }, true);
  $('mm').onclick = function () { var o = $('menu').classList.toggle('show'); this.setAttribute('aria-expanded', o); };
  window.addEventListener('hashchange', function () { M = location.hash.slice(1) || 'tq'; ve(); });
  $('nt').innerHTML = ic('tai'); $('nm').innerHTML = ic('trang'); ve(); tai();
  setInterval(function () { if (!document.hidden && !ban) tai(['v', 'l']); }, 60000);
})();
