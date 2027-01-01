/* App Diên Hồng cho nhân viên và quản lý. Đăng bằng chính tài khoản Facebook trên máy từng người. */
(function () {
  'use strict';
  var MAY = 'https://script.google.com/macros/s/AKfycbz-I4N56aKuo2OijaFBNRG7wqqWe-9qKgPy0ecBopMy1ZOYEfmu2Nhh1CVAE5mDNzLj/exec';
  var UA = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(UA), AND = /Android/.test(UA), TRONG = /Zalo|FBAN|FBAV|FB_IAB|Messenger|Instagram|; wv\)/i.test(UA);
  var CAI = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var A = document.getElementById('a'), B = document.getElementById('b');
  var q = new URLSearchParams(location.search), MOI = q.get('moi') || '';
  var doc = function (k, m) { try { var v = localStorage.getItem(k); return v === null ? m : JSON.parse(v); } catch (e) { return m; } };
  var luu = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var ADMIN = q.has('admin'), the = doc('dhThe', ''), D = doc('dhViec', null), tab = ADMIN ? 'ql' : location.hash.slice(1).split('=')[0], uu = location.hash.split('=')[1] || '', tay = !!tab, maVp = false, sua = {}, sau = {}, lyDo = null, ban = '', cai = null, loi = '', moiLink = null, cauMo = {}, mat = false, boCai = doc('dhBoCai', 0);
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function so(s) { return String(s || '').replace(/[^0-9+]/g, ''); }
  function gio(t) { var d = new Date(t), p = function (n) { return (n < 10 ? '0' : '') + n; }, h = p(d.getHours()) + ':' + p(d.getMinutes()); return d.toDateString() === new Date().toDateString() ? h + ' hôm nay' : h + ' ngày ' + d.getDate() + '/' + (d.getMonth() + 1); }
  function bao(s, x) { B.textContent = s; B.className = 'on' + (x ? ' loi' : ''); clearTimeout(bao.h); bao.h = setTimeout(function () { B.className = ''; }, x ? 5000 : 2800); }
  function goi(b) { b.the = the; if (/^LEAD_/.test(b.commandType)) b.accessKey = the; return fetch(MAY, { method: 'POST', keepalive: b.commandType === 'STAFF_MARK', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, mang: true, error: 'Mạng yếu, chưa kết nối được.' }; }); }
  function giuThe(t) { the = t; luu('dhThe', t); if (window.caches) caches.open('dh-the').then(function (c) { return c.put('/app/the', new Response(t)); }).catch(function () {}); }
  function tenMay() { var m = UA.match(/Android [\d.]+; ([^;)]+)/); return IOS ? 'iPhone' : m && m[1] !== 'K' ? m[1].slice(0, 30) : AND ? 'Android' : 'Máy tính'; }

  /* ---------- vào app ---------- */
  function khung(h) { A.innerHTML = '<div class="g"><div class="vao"><img src="icon-192.png" alt="">' + h + '</div></div>'; }
  function moNgoai() {
    var u = location.host + location.pathname + location.search;
    khung('<h1>Mở bằng ' + (IOS ? 'Safari' : 'Chrome') + ' để cài app</h1>' + (AND ? '<p>Bấm nút dưới, điện thoại tự chuyển sang Chrome.</p><a class="to" href="intent://' + esc(u) + '#Intent;scheme=https;package=com.android.chrome;end">Mở bằng Chrome</a>' : '<ol><li>Bấm nút <b>•••</b> hoặc biểu tượng chia sẻ ở góc màn hình.</li><li>Chọn <b>Mở bằng Safari</b>.</li></ol>') + '<button class="nho" data-n="cheplink">Chép link để tự mở</button>');
  }
  function caiIos() {
    khung('<h1>Đưa app lên màn hình chính</h1><ol><li>Bấm biểu tượng <b>Chia sẻ</b> (ô vuông có mũi tên lên) của Safari.</li><li>Chọn <b>Thêm vào MH chính</b>, rồi bấm <b>Thêm</b>.</li><li>Mở app <b>Diên Hồng</b> vừa hiện trên màn hình.</li></ol><button class="nho" data-n="khoicai">Dùng luôn trong Safari</button>');
  }
  function xinTen(x) {
    khung('<h1>Bạn tên gì?</h1><p>Chỉ hỏi một lần. Quản lý duyệt xong, lần sau mở app là vào thẳng.</p>' + (x ? '<p style="color:#8f1d1d"><b>' + esc(x) + '</b></p>' : '') + '<input id="ten" autocomplete="name" maxlength="40" aria-label="Tên của bạn" placeholder="Ví dụ: Thu Trang"><button class="to" data-n="xin">Xin vào</button>');
  }
  /* vào từ menu Admin trên web: xin quyền quản lý, so số trên hai máy rồi mới duyệt */
  function vaoAdmin(x) {
    khung('<h1>Đăng nhập quản lý</h1>' + (maVp ? '<p>Dùng khi mất điện thoại quản lý. Nhập sai nhiều lần sẽ bị khoá.</p>' : '<p>Nhập tên, rồi bấm duyệt trên điện thoại đang có quyền quản lý. Máy này được nhớ, lần sau vào thẳng.</p>') + (x ? '<p style="color:#8f1d1d"><b>' + esc(x) + '</b></p>' : '') + '<input id="ten" autocomplete="name" maxlength="40" aria-label="Tên của bạn" placeholder="Tên của bạn">' + (maVp ? '<input id="mavp" type="password" inputmode="numeric" autocomplete="off" aria-label="Mã văn phòng" placeholder="Mã văn phòng"><button class="to" data-n="vaoma">Đăng nhập</button><button class="nho" data-n="doicach">Duyệt bằng điện thoại</button>' : '<button class="to" data-n="xin">Đăng nhập</button><button class="nho" data-n="doicach">Mất điện thoại quản lý</button>'));
  }
  function choDuyet() { var s = doc('dhSo', ''); if (s) return khung('<h1>Duyệt trên điện thoại</h1><p>Mở app Diên Hồng trên điện thoại quản lý, vào mục Quản lý. Thấy đúng số này thì bấm cho vào:</p><p style="font-size:56px;font-weight:700;line-height:1;margin:18px 0">' + esc(s) + '</p><p class="d">Trang này tự vào sau khi được duyệt.</p><button class="nho" data-n="lam">Kiểm tra lại</button><button class="nho" data-n="huyxin">Làm lại</button>'); khung('<h1>Đang chờ quản lý duyệt</h1><p>Quản lý bấm duyệt là app tự vào, bạn không cần làm gì thêm.</p><button class="nho" data-n="lam">Kiểm tra lại</button>'); }
  function vao() {
    if (TRONG && (!the || MOI)) return moNgoai();
    if (IOS && !CAI && !the && !mat && !ADMIN) return caiIos();
    if (MOI && doc('dhMoiXong', '') !== MOI) {
      A.innerHTML = '<div class="het">Đang nhận diện bạn...</div>';
      return goi({ commandType: 'APP_MOI', ma: MOI, may: tenMay() }).then(function (r) {
        if (r.mang) { khung('<h1>Mạng yếu</h1><p>Chưa kết nối được máy chủ.</p><button class="to" data-n="lam">Thử lại</button>'); return; }
        luu('dhMoiXong', MOI); if (!IOS || CAI) history.replaceState(null, '', './');
        if (r.ok) { giuThe(r.the); D = null; A.innerHTML = '<div class="het"><div class="h">Chào ' + esc(r.ten) + '</div>Đang tải việc...</div>'; bao('Chào ' + r.ten + (r.vai === 'ql' ? ', bạn là quản lý' : '')); return tai(); }
        return the ? tai() : xinTen(r.error + ' Bạn xin vào bằng tên cũng được.');
      });
    }
    if (!the) return ADMIN ? vaoAdmin(loi) : xinTen(loi);
    if (D) ve(); return tai();
  }
  /* máy chủ có gì đổi không: hỏi nhẹ 5 giây một lần khi app đang mở, có đổi mới tải lại việc */
  function nhip() {
    if (!the || !D || document.hidden || ban || nhip.b) return; nhip.b = 1;
    fetch(MAY, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: '{"commandType":"NHIP"}' }).then(function (r) { return r.json(); }).then(function (r) { nhip.b = 0; if (!r.ok || !r.n || r.n === nhip.n) return; var dau = !nhip.n; nhip.n = r.n; if (!dau || Date.now() - (tai.l || 0) > 8000) tai(); }).catch(function () { nhip.b = 0; });
  }
  /* việc đang hiện vừa có người khác làm: trả câu báo, bỏ việc đó khỏi máy này */
  function matViec(r) {
    var id = ve.id || '', mo = doc('dhMo', null); if (mo) id = mo.id; if (uu && !r.jobs.some(function (x) { return x.id === uu; })) { id = uu; uu = ''; }
    if (!id) return ''; var x = r.jobs.filter(function (y) { return y.id === id; })[0], me = r.toi.ten, v = (r.vua || []).filter(function (y) { return y.id === id; })[0];
    if (x && (!x.claimedBy || x.claimedBy === me)) { if (mo && mo.id === id && !x.claimedBy && Date.now() - (mo.t || 0) > 6000) { mo.t = Date.now(); luu('dhMo', mo); goi({ commandType: 'STAFF_MARK', kind: x.kind, id: id, action: 'claim' }); } return ''; }
    if (mo && mo.id === id) luu('dhMo', null); if (!x && v && v.by === me) return '';
    if (x) return x.claimedBy + (x.kind === 'comment' ? ' đang trả lời khách này' : ' đang đăng nhóm này');
    return v ? (v.by || 'Người khác') + (v.ok ? (v.kind === 'comment' ? ' đã trả lời khách này' : ' đã đăng nhóm này') : ' đã bỏ bài này') : '';
  }
  function tai() {
    if (!the) return Promise.resolve();
    tai.l = Date.now();
    return goi({ commandType: 'APP_VIEC' }).then(function (r) {
      if (r.ok) { var cu = D, matV = matViec(r); D = r; luu('dhViec', r); loi = ''; if (cu && r.jobs.some(function (j) { return j.san && !cu.jobs.some(function (k) { return k.id === j.id; }); })) { if (!matV) bao('AI vừa tìm thấy khách mới'); if (navigator.vibrate) try { navigator.vibrate(200); } catch (e) {} } if (matV) bao(matV); ve(!!matV); return; }
      if (r.cho) { D = null; choDuyet(); return; }
      if (r.la) { the = ''; D = null; luu('dhThe', ''); luu('dhViec', null); loi = 'Máy này không còn trong danh sách. Bạn xin vào lại giúp mình.'; vao(); return; }
      if (D) { loi = r.error; ve(); } else khung('<h1>Chưa tải được</h1><p>' + esc(r.error) + '</p><button class="to" data-n="lam">Thử lại</button>');
    });
  }

  /* ---------- việc ---------- */
  function an() { var o = doc('dhAn', {}), k = {}; Object.keys(o).forEach(function (i) { if (o[i] > Date.now()) k[i] = o[i]; }); return k; }
  function nguoiLam(tl) { var l = D.jobs.filter(function (j) { return j.kind === (tl ? 'comment' : 'post') && j.claimedBy && j.claimedBy !== D.toi.ten; }), t = []; l.forEach(function (j) { if (t.indexOf(j.claimedBy) < 0) t.push(j.claimedBy); }); return l.length ? t.join(', ') + (tl ? ' đang trả lời ' + l.length + ' khách.' : ' đang đăng ' + l.length + ' nhóm.') : ''; }
  function dangDoc(j) { return j.san && (j.cat || j.bl === 1) && j.giu && Date.now() - j.at < 240000; }
  function viec(k) {
    var x = an(), a = ((D && D.jobs) || []).filter(function (j) { return j.kind === k && (!j.claimedBy || j.claimedBy === D.toi.ten) && !x[j.id]; });
    a.sort(function (m, n) { return (sau[m.id] || 0) - (sau[n.id] || 0) || (m.lb === 'lam') - (n.lb === 'lam') || (k === 'comment' ? n.at - m.at : m.at - n.at); });
    /* bài AI đang đọc nốt thì khoan đưa ra, tối đa 4 phút */
    a = a.filter(function (j) { return !dangDoc(j) || j.id === uu; });
    if (uu) a.sort(function (m, n) { return (n.id === uu) - (m.id === uu); });
    var d = doc('dhMo', null); if (d) a.sort(function (m, n) { return (n.id === d.id) - (m.id === d.id); });
    return a;
  }
  function dang() { return viec(tab === 'tl' ? 'comment' : 'post')[0]; }
  function chu(j) { return sua[j.id] === undefined ? j.content : sua[j.id]; }
  function gan() { return doc('dhLuc', []).filter(function (t) { return Date.now() - t < 1800000; }); }
  /* tình trạng thông báo của riêng máy này: ok, chua, chan, loi, cai (iPhone chưa đưa app ra màn hình), khong */
  var dkLoi = '';
  function ttBao() {
    if (!('Notification' in window) || !('PushManager' in window) || !('serviceWorker' in navigator)) return IOS && !CAI ? 'cai' : 'khong';
    return Notification.permission === 'denied' ? 'chan' : Notification.permission === 'default' ? 'chua' : dkLoi ? 'loi' : 'ok';
  }
  function nhac() {
    var t = ttBao(), o = function (c, n, k) { return '<div class="tb"><span>' + c + '</span>' + (n ? '<button data-n="' + n + '">' + k + '</button>' : '') + '</div>'; };
    if (t === 'chua') return o('<b>Máy này chưa bật thông báo.</b> Có khách app sẽ không báo cho bạn.', 'bat', 'Bật ngay');
    if (t === 'cai') return o('<b>iPhone chưa báo được.</b> Phải đưa app ra màn hình chính trước.', 'cachios', 'Cách làm');
    if (t === 'chan') return o('<b>Thông báo đang bị chặn.</b> ' + (IOS ? 'Mở Cài đặt của iPhone, vào Thông báo, chọn Diên Hồng, bật Cho phép thông báo.' : AND ? 'Mở Cài đặt điện thoại, vào Ứng dụng, chọn Diên Hồng hoặc Chrome, vào Thông báo rồi bật lên.' : 'Bấm biểu tượng bên trái địa chỉ trang, bật Thông báo.'));
    if (t === 'loi') return o('<b>Chưa nhận được thông báo.</b> ' + esc(dkLoi), 'bat', 'Thử lại');
    if (!CAI && !IOS && Date.now() - boCai > 86400000) return o('Cài app ra màn hình chính để mở nhanh.', 'cai', 'Cài');
    return '';
  }
  function ve(ep) {
    if (!D) return;
    if (ADMIN && D.toi.vai === 'ql' && innerWidth >= 900) { location.replace('quan-tri.html'); return; }
    var f = document.activeElement; if (f && /TEXTAREA|INPUT|SELECT/.test(f.tagName) && A.contains(f) && !ban && !ep) return;
    var ql = D.toi.vai === 'ql', n1 = viec('comment').length, n2 = viec('post').length, n3 = D.goi.length, n4 = ql ? D.ql.cho.length : 0, y = (A.querySelector('.g') || {}).scrollTop || 0;
    if (!tay || (tab === 'ql' && !ql) || ['tl', 'dang', 'goi', 'da', 'ql'].indexOf(tab) < 0) tab = n3 ? 'goi' : n1 ? 'tl' : n2 ? 'dang' : ql ? 'ql' : 'tl';
    var nut = function (k, t, n) { return '<button data-n="tab" data-v="' + k + '" class="' + (tab === k ? 'on' : '') + '" style="flex:1 1 auto;white-space:nowrap' + (ql ? ';font-size:14px' : '') + '">' + t + (n ? '<b>' + n + '</b>' : '') + '</button>'; };
    var h = '<div class="t">' + nut('tl', 'Trả lời', n1) + nut('dang', 'Đăng', n2) + nut('goi', 'Gọi', n3) + nut('da', 'Đã đăng', 0) + (ql ? nut('ql', 'Quản lý', n4) : '') + '</div>' + nhac() + (loi ? '<div class="tb"><span>' + esc(loi) + '</span></div>' : '');
    A.innerHTML = h + (tab === 'goi' ? veGoi() : tab === 'da' ? veDa() : tab === 'ql' ? veQl() : veViec());
    /* cùng một bài thì giữ chỗ đang đọc, sang bài khác thì về đầu */
    var g = A.querySelector('.g'), jn = (tab === 'tl' || tab === 'dang') && dang(), kn = tab + (jn ? jn.id : ''); ve.id = jn ? jn.id : ''; if (g) g.scrollTop = ve.k === kn ? y : 0; ve.k = kn;
  }
  function veViec() {
    var j = dang(), tl = tab === 'tl', d = doc('dhMo', null);
    if (!j) return '<div class="g"><div class="het"><div class="h">Hết việc rồi, ' + esc(D.toi.ten) + '</div>' + (nguoiLam(tl) ? esc(nguoiLam(tl)) : tl && D.jobs.some(dangDoc) ? 'AI vừa thấy một bài, đang đọc cả bài rồi đưa ra đây.' : tl ? 'Khi AI tìm thấy khách cần người, app sẽ báo.' : 'Có bài mới sẽ hiện ở đây.') + (ttBao() === 'ok' ? '<p><button class="nho" data-n="thu">Gửi thử một thông báo</button></p>' : '') + '<p class="d">Cả nhóm đã xong ' + D.xong + ' việc hôm nay.</p></div></div>';
    if (lyDo === j.id) return '<div class="g"><div class="m ly"><div class="h">Vì sao không đăng được?</div>' + (tl ? (j.bl ? ['Không liên quan', 'Đã liên hệ rồi', 'Bình luận đã bị xoá', 'Tôi không trả lời được'] : ['Khách đã tìm được người', 'Bài của môi giới, không phải khách', 'Bài đã bị xoá', 'Tôi không bình luận được']) : ['Tôi chưa ở trong nhóm này', 'Nhóm chặn hoặc không duyệt', 'Nhóm không còn']).map(function (x) { return '<button data-n="hong" data-v="' + x + '">' + x + '</button>'; }).join('') + '<button class="nho" data-n="thoi">Quay lại</button></div></div>';
    var mo = d && d.id === j.id;
    var co = !tl || cauMo[j.id] || j.bl, gap = String(j.trich || j.rules || '').replace(/^Đoạn đầu bài, mở ra xem kỹ: /, '');
    return (!tl && gan().length >= 6 ? '<div class="tb"><span>Bạn đã đăng ' + gan().length + ' nhóm trong 30 phút. Nghỉ một lát để Facebook không khoá tài khoản.</span></div>' : '')
      + '<div class="g"><div class="tr"><div class="d">' + (tl ? (j.nguoi ? 'Bình luận của ' + esc(j.nguoi) + ' trên ' + esc(j.platform) + ', ' : '') + gio(j.at) + (j.nhom ? ', ' + esc(j.nhom) : '') : 'Đăng vào nhóm') + '</div><div class="h">' + esc(j.title) + '</div>' + (tl && j.ranh ? '<div class="d">Rảnh: ' + esc(j.ranh) + '</div>' : '') + (tl && j.nghi ? '<div class="d" style="color:#8f1d1d;font-weight:600">Người hoặc số này đã đăng ' + j.nghi + ' bài khác nhau, có thể là trung tâm.</div>' : '') + (tl && j.cat ? '<div class="d" style="color:#5b3a00;font-weight:600">Mới có đoạn đầu, AI chưa đọc được cả bài.</div>' : '') + '</div>'
      + (tl && gap ? '<div class="bai">' + esc(gap) + '</div>' : '') + (tl && j.bl ? lienHe(j) : '')
      + (co ? '<div class="du"><div class="d"><span>' + (tl ? 'Câu trả lời, sửa được' : 'Bài soạn sẵn, sửa được') + '</span>' + (j.san ? '<button class="nho" data-n="viet">Viết câu khác</button>' : '') + '</div><textarea id="chu" aria-label="Nội dung để dán">' + esc(chu(j)) + '</textarea></div>' : '<div class="xc"><button class="nho" data-n="xemcau">Xem câu trả lời soạn sẵn</button></div>') + '</div>'
      + '<div class="c">' + (mo ? '<button class="to xg" data-n="xong"' + (ban ? ' disabled' : '') + '>' + (ban ? 'Đang ghi...' : 'Đã đăng, sang bài tiếp') + '</button>' : '<button class="to" data-n="mo">' + (tl ? (j.bl ? 'Chép và mở bình luận' : 'Đúng khách, mở bài') : 'Chép và mở nhóm') + '</button>')
      + '<div class="p">' + (tl && j.san && !j.bl ? '<button class="nho" data-n="trungtam">Là trung tâm, bỏ</button>' : '') + (mo ? '<button class="nho" data-n="mo">Chép và mở lại</button>' : '<button class="nho" data-n="sau">Để sau</button>') + '<button class="nho" data-n="khong">' + (tl ? 'Lý do khác' : 'Không đăng được') + '</button></div></div>';
  }
  function lienHe(x) { return x.sdt ? '<div class="r" style="margin:0 16px 14px"><a class="ch" href="tel:' + esc(x.sdt) + '">Gọi ' + esc(x.sdt) + '</a><a href="https://zalo.me/' + esc(x.sdt) + '" target="_blank" rel="noopener">Zalo</a></div>' : ''; }
  /* ---------- quản lý: ai bình luận dưới bài của trung tâm ---------- */
  var UV = null, uvLuc = 0, xemUv = false, locUv = 'lam';
  function taiUv() { uvLuc = Date.now(); return goi({ commandType: 'STAFF_SAN_UV' }).then(function (r) { if (r.ok) UV = r.uv; else UV = UV || []; if (tab === 'ql') ve(); }); }
  function theUv() {
    if (!UV || Date.now() - uvLuc > 60000) taiUv();
    var l = UV || [], dem = function (k) { return l.filter(function (x) { return x.lb === k && !x.xong; }).length; };
    return '<h2>Bình luận dưới bài của trung tâm</h2><div class="so"><div><b>' + dem('lam') + '</b>muốn đi làm</div><div><b>' + dem('khach') + '</b>hỏi thuê</div><div><b>' + dem('hoi') + '</b>hỏi thêm</div></div><div class="r" style="margin:10px 0 0"><button class="ch" data-n="xemuv">' + (UV ? 'Xem danh sách' : 'Đang tải...') + '</button></div>';
  }
  function veUv() {
    if (!UV || Date.now() - uvLuc > 60000) taiUv();
    var ten = { lam: 'Muốn đi làm', khach: 'Hỏi thuê', hoi: 'Hỏi thêm', xong: 'Đã trả lời' }, lay = function (k) { return (UV || []).filter(function (x) { return k === 'xong' ? x.xong : x.lb === k && !x.xong; }); }, l = lay(locUv);
    return '<div class="g"><div class="m"><button class="nho" data-n="dongu" style="margin-bottom:8px">Quay lại Quản lý</button><div class="r" style="margin:0 0 14px">' + Object.keys(ten).map(function (k) { return '<button data-n="locuv" data-v="' + k + '" class="' + (locUv === k ? 'ch' : '') + '" style="min-width:44%">' + ten[k] + ' (' + lay(k).length + ')</button>'; }).join('') + '</div>'
      + (!UV ? '<div class="het">Đang tải...</div>' : !l.length ? '<div class="het">' + (locUv === 'xong' ? 'Chưa trả lời ai.' : 'Không còn ai đang chờ.') + '</div>' : l.map(function (x) {
        return '<div class="o"><b>' + esc(x.nguoi) + '</b><div class="d">' + gio(x.at) + (x.nhom ? ', ' + esc(x.nhom) : '') + '</div><div style="margin-top:6px;white-space:pre-wrap;overflow-wrap:anywhere">' + esc(x.trich) + '</div>' + (x.khu || x.ranh ? '<div class="d" style="margin-top:6px">' + esc([x.khu, x.ranh && 'rảnh ' + x.ranh].filter(Boolean).join(', ')) + '</div>' : '')
          + (x.xong ? '<div class="d" style="margin-top:6px">' + (x.goi ? esc(x.goi) + ' đã liên hệ' : x.by === 'Trả lời thẳng trên Facebook' ? 'Đã trả lời thẳng trên Facebook' : esc(x.by) + ' đã trả lời') + '</div>' : '')
          + (x.sdt ? '<div class="r"><a class="ch" href="tel:' + esc(x.sdt) + '">Gọi ' + esc(x.sdt) + '</a><a href="https://zalo.me/' + esc(x.sdt) + '" target="_blank" rel="noopener">Zalo</a></div>' : '')
          + '<div class="r">' + (x.xong ? '<button data-n="mouv" data-v="' + esc(x.id) + '">Xem bình luận</button>' : '<button' + (x.sdt ? '' : ' class="ch"') + ' data-n="tluv" data-v="' + esc(x.id) + '">Trả lời</button>') + (x.goi ? '' : '<button data-n="lhuv" data-v="' + esc(x.id) + '">Đã liên hệ</button>') + (x.xong ? '' : '<button data-n="bouv" data-v="' + esc(x.id) + '">Bỏ</button>') + '</div></div>';
      }).join('')) + '</div></div>';
  }
  /* ---------- đã đăng: theo dõi bài đã trả lời, gọi rồi thì ghi kết quả ---------- */
  var DA = null, daTai = 0, hoiSo = '', chiToi = false, soTT = '', soMoi = '';
  function taiDa() { daTai = Date.now(); return goi({ commandType: 'STAFF_SAN_DA' }).then(function (r) { if (r.ok) DA = r.da; else { DA = DA || []; bao(r.error, 1); } if (tab === 'da') ve(); }); }
  function veDa() {
    if (!DA || Date.now() - daTai > 60000) taiDa();
    var h = '<div class="g"><div class="m">' + '<div class="o"><label for="sott"><b>Lưu số của trung tâm</b></label><div class="d">Gọi thử thấy là trung tâm thì dán số vào đây, nhiều số cách nhau bằng dấu phẩy. Bài có số đó sẽ không hiện nữa.</div><input id="sott" inputmode="tel" autocomplete="off" style="margin:8px 0 0" placeholder="Ví dụ 0912 345 678" value="' + esc(soTT) + '"><div class="r"><button class="ch" data-n="luuso">Lưu là trung tâm</button></div></div>';
    if (!DA) return h + '<div class="het">Đang tải...</div></div></div>';
    var l = DA.filter(function (x) { return !chiToi || x.by === D.toi.ten; }), ng = '';
    h += '<div class="r" style="margin:0 0 4px"><button data-n="locda" data-v="" class="' + (chiToi ? '' : 'ch') + '">Cả nhóm (' + DA.length + ')</button><button data-n="locda" data-v="1" class="' + (chiToi ? 'ch' : '') + '">Của tôi (' + DA.filter(function (x) { return x.by === D.toi.ten; }).length + ')</button></div>';
    if (!l.length) h += '<div class="het">Chưa có bài nào đã trả lời.</div>';
    l.forEach(function (x) {
      var n = new Date(x.at).toDateString() === new Date().toDateString() ? 'Hôm nay' : 'Ngày ' + new Date(x.at).getDate() + '/' + (new Date(x.at).getMonth() + 1); if (n !== ng) { ng = n; h += '<h2>' + n + '</h2>'; }
      h += '<div class="o' + (x.kq === 'khach' ? ' gap' : '') + '"' + (x.kq === 'tt' ? ' style="opacity:.62"' : '') + '><b>' + esc(x.title) + '</b><div class="d">' + esc(x.by) + ' trả lời lúc ' + gio(x.at).replace(' hôm nay', '') + (x.nhom ? ', ' + esc(x.nhom) : '') + '</div>' + (x.trich ? '<div style="margin-top:6px;overflow-wrap:anywhere">' + esc(x.trich) + '</div>' : '');
      if (hoiSo === x.id) h += '<label for="somot" class="d" style="display:block;margin-top:10px">Số bạn vừa gọi, để lần sau chặn cả số này:</label><input id="somot" inputmode="tel" autocomplete="off" style="margin:6px 0 0" value="' + esc(soMoi) + '"><div class="r"><button class="ch" data-n="kqtt" data-v="' + esc(x.id) + '">Lưu là trung tâm</button><button data-n="kqthoi">Thôi</button></div>';
      else h += (x.kq ? '<div class="d" style="margin-top:8px"><b style="font-size:16px">' + (x.kq === 'tt' ? 'Trung tâm, không quét lại' : 'Khách thật') + '</b>' + (x.kqBy ? ', ' + esc(x.kqBy) + ' ghi' : '') + '</div>' : '')
        + '<div class="r"><button data-n="moda" data-v="' + esc(x.id) + '">Mở bài</button>' + (x.kq === 'tt' ? '' : '<button data-n="hoitt" data-v="' + esc(x.id) + '">Là trung tâm</button>') + (x.kq === 'khach' ? '' : '<button data-n="kqkh" data-v="' + esc(x.id) + '">' + (x.kq === 'tt' ? 'Nhầm, là khách' : 'Khách thật') + '</button>') + '</div>';
      h += '</div>';
    });
    return h + '</div></div>';
  }
  function ghiKq(b, q) {
    b.disabled = true; q.commandType = 'STAFF_SAN_KQ';
    return goi(q).then(function (r) {
      if (!r.ok) { b.disabled = false; return bao(r.error, 1); }
      DA = r.da; daTai = Date.now(); hoiSo = ''; soMoi = ''; if (!q.id) soTT = ''; var o = document.getElementById('sott'); if (o) o.blur();
      bao(q.kq === 'tt' ? 'Đã lưu là trung tâm' + (r.don ? ', bỏ luôn ' + r.don + ' bài đang chờ' : '') : 'Đã ghi là khách thật'); ve(); if (r.don) tai();
    });
  }
  function nd(l) { return esc([l.viec, l.hinhthuc, l.dotuoi, l.luong, l.nhucau].filter(Boolean).join(', ')); }
  function veGoi() {
    return '<div class="g"><div class="m">' + (D.goi.length ? D.goi.map(function (l) { return '<div class="o gap"><div class="d">Để số lúc ' + gio(l.at) + '</div><b>' + esc(l.ten || 'Khách chưa để tên') + '</b><div>' + nd(l) + '</div><div class="r"><a class="ch" href="tel:' + so(l.sdt) + '">Gọi ' + esc(l.sdt) + '</a><a href="https://zalo.me/' + so(l.sdt) + '" target="_blank" rel="noopener">Zalo</a></div><div class="r"><button data-n="dagoi" data-v="' + esc(l.id) + '">Đã gọi xong</button></div></div>'; }).join('') : '<div class="het">Chưa có khách nào cần gọi.<br>Khách điền form trên web sẽ hiện ở đây.</div>') + '</div></div>';
  }
  function veQl() {
    if (xemUv) return veUv();
    var Q = D.ql, h = '<div class="g"><div class="m">';
    if (Q.cho.length) h += '<h2>Xin vào app</h2>' + Q.cho.map(function (x) { var sq = (x.may.match(/^QL(\d\d) /) || [])[1]; if (sq) return '<div class="o gap"><b>' + esc(x.ten) + '</b> xin quyền quản lý<div class="d">' + esc(x.may.slice(5)) + ', lúc ' + gio(x.at) + '</div><div style="font-size:40px;font-weight:700;line-height:1.2">' + sq + '</div><div class="d">Chỉ cho vào khi số này giống số đang hiện trên máy của bạn. Quản lý xem được số điện thoại khách.</div><div class="r"><button class="ch" data-n="duyet" data-v="' + esc(x.id) + '" data-w="ql">Đúng số, cho vào</button><button data-n="duyet" data-v="' + esc(x.id) + '" data-w="khong">Từ chối</button></div></div>'; return '<div class="o gap"><b>' + esc(x.ten) + '</b><div class="d">' + esc(x.may) + ', lúc ' + gio(x.at) + (x.trung ? '. Trùng tên người đang có: duyệt nếu đúng là máy mới của họ.' : '') + '</div><div class="r"><button class="ch" data-n="duyet" data-v="' + esc(x.id) + '" data-w="nv">Nhận làm nhân viên</button></div><div class="r"><button data-n="duyet" data-v="' + esc(x.id) + '" data-w="ql">Quản lý</button><button data-n="duyet" data-v="' + esc(x.id) + '" data-w="khong">Từ chối</button></div></div>'; }).join('');
    h += '<h2>Hôm nay</h2><div class="so"><div><b>' + D.xong + '</b>đã đăng</div><div><b>' + Q.goiHomNay + '</b>đã gọi</div><div><b>' + Q.san.doc + '</b>bài AI đọc</div><div><b>' + Q.san.khach + '</b>khách AI thấy</div></div>';
    h += theUv();
    if (Q.khach.length) h += '<h2>Khách từ web, giao cho ai</h2>' + Q.khach.map(function (l) { return '<div class="o"><b>' + esc(l.ten || 'Khách') + '</b> ' + esc(l.sdt) + '<div class="d">' + nd(l) + '</div><div class="r"><select data-n="giao" data-v="' + esc(l.id) + '" aria-label="Giao cho"><option value="">Chưa giao</option>' + Q.ng.map(function (x) { return '<option' + (x.ten === l.assignedTo ? ' selected' : '') + '>' + esc(x.ten) + '</option>'; }).join('') + '</select></div></div>'; }).join('');
    h += '<h2>Mời người mới</h2><div class="o">' + (moiLink ? '<b>Link của ' + esc(moiLink.ten) + '</b><div class="d">Dùng được một lần, trong 3 ngày. Người nhận bấm vào là app biết ngay họ là ai.</div><div class="r"><button class="ch" data-n="guilink">Gửi qua Zalo</button><button data-n="cheplinkmoi">Chép link</button></div><button class="nho" data-n="moikhac">Mời người khác</button>' : '<label for="tenmoi">Tên người được mời</label><input id="tenmoi" maxlength="40" style="margin:8px 0 0"><div class="r"><button class="ch" data-n="taomoi" data-w="nv">Tạo link nhân viên</button><button data-n="taomoi" data-w="ql">Tạo link quản lý</button></div>') + '</div>';
    h += '<h2>Người trong nhóm</h2>' + Q.ng.map(function (x) { return '<div class="o"><b>' + esc(x.ten) + '</b> ' + (x.toi ? '(bạn)' : '') + '<div class="d">' + (x.vai === 'ql' ? 'Quản lý' : 'Nhân viên') + ', hôm nay đăng ' + x.xong + (x.bao ? '' : ', chưa bật thông báo') + '</div>' + (x.toi ? '' : '<button class="nho" data-n="doivai" data-v="' + esc(x.id) + '" data-w="' + (x.vai === 'ql' ? 'nv' : 'ql') + '">' + (x.vai === 'ql' ? 'Chuyển thành nhân viên' : 'Chuyển thành quản lý') + '</button><button class="nho do" data-n="xoa" data-v="' + esc(x.id) + '">' + (mat === x.id ? 'Bấm lần nữa để gỡ' : 'Gỡ khỏi app') + '</button>') + '</div>'; }).join('');
    if (ttBao() === 'ok') h += '<button class="nho" data-n="thu">Gửi thử một thông báo tới máy này</button><br>';
    h += '<a class="nho" style="display:inline-flex;align-items:center" href="quan-tri.html">Mở bảng điều hành đầy đủ</a><br><button class="nho do" data-n="thoat">' + (mat === 'thoat' ? 'Bấm lần nữa để đăng xuất' : 'Đăng xuất máy này') + '</button>';
    return h + '</div></div>';
  }

  /* ---------- hành động ---------- */
  function chep(t) {
    var x = document.createElement('textarea'), k = false; x.value = t; x.readOnly = true; x.style.cssText = 'position:fixed;opacity:0;font-size:16px'; document.body.appendChild(x); x.select(); x.setSelectionRange(0, t.length);
    try { k = document.execCommand('copy'); } catch (e) {} x.remove(); if (navigator.clipboard) navigator.clipboard.writeText(t).catch(function () {}); return k;
  }
  function moFb(u) {
    var goiApp = /tiktok\.com\//.test(u) ? 'com.ss.android.ugc.trill' : /youtube\.com\//.test(u) ? 'com.google.android.youtube' : 'com.facebook.katana';
    if (AND) location.href = 'intent://' + u.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=' + goiApp + ';S.browser_fallback_url=' + encodeURIComponent(u) + ';end';
    else window.open(u, '_blank', 'noopener');
  }
  function sauLenh(r, ok) { ban = ''; if (r.ok) { if (ok) bao(ok); return tai(); } bao(r.error, 1); if (r.la) return tai(); ve(); }
  function ghi(j, act, note, ok) {
    /* sang bài tiếp ngay, máy chủ ghi sau; ghi hỏng thì trả việc lại */
    var truoc = D.jobs; if (act !== 'release') D.jobs = D.jobs.filter(function (x) { return x.id !== j.id; });
    luu('dhMo', null); lyDo = null; ban = 1; ve(); ban = ''; tai.l = Date.now();
    return goi({ commandType: 'STAFF_MARK', kind: j.kind, id: j.id, action: act, note: note || '' }).then(function (r) {
      if (!r.ok) { D.jobs = truoc; if (/đã được làm|đã bị văn phòng/.test(r.error)) { luu('dhMo', null); bao(r.error, 1); return tai(); } bao(r.error, 1); ve(); return; }
      if (act === 'done' && j.kind === 'post') luu('dhLuc', gan().concat(Date.now()));
      D.jobs = r.jobs; D.xong = r.done.filter(function (x) { return x.ok; }).length; luu('dhViec', D); bao(ok); ve();
    });
  }
  function batBao() {
    Notification.requestPermission().then(function (p) {
      if (p !== 'granted') { bao('Chưa bật được. Vào cài đặt thông báo của máy để cho phép.', 1); ve(); return; }
      return dangKy().then(function (r) { if (r && r.ok) return thuBao('Đã bật. '); bao((r && r.error) || 'Chưa bật được', 1); ve(); });
    });
  }
  function thuBao(dau) {
    return goi({ commandType: 'APP_THU' }).then(function (r) { bao(r.ok && r.may ? (dau || '') + 'Vừa gửi một thông báo thử, vài giây nữa sẽ hiện.' : r.error || 'Máy chủ chưa gửi được, bạn thử lại giúp mình.', !(r.ok && r.may)); ve(); });
  }
  function dangKy() {
    return navigator.serviceWorker.ready.then(function (s) {
      return s.pushManager.getSubscription().then(function (c) {
        return c || goi({ commandType: 'APP_KHOA' }).then(function (k) { var b = atob(k.khoa.replace(/-/g, '+').replace(/_/g, '/')); return s.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(b, function (x) { return x.charCodeAt(0); }) }); });
      }).then(function (c) { return goi({ commandType: 'APP_PUSH', sub: { endpoint: c.endpoint } }).then(function (r) { if (r.ok) luu('dhPush', c.endpoint); dkLoi = r.ok || r.mang ? '' : r.error || 'Máy chủ chưa ghi nhận.'; return r; }); });
    }).catch(function () { dkLoi = 'Máy chưa đăng ký được với dịch vụ thông báo.'; return { ok: false, error: dkLoi }; });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-n]'); if (!b || b.tagName === 'SELECT') return;
    var n = b.dataset.n, v = b.dataset.v, w = b.dataset.w, j = D && (tab === 'tl' || tab === 'dang') ? dang() : null; b.focus();
    if (n === 'lam') { b.disabled = true; return vao(); }
    if (n === 'cheplink') { chep(location.href); return bao('Đã chép link'); }
    if (n === 'khoicai') { mat = 'saf'; return vao(); }
    if (n === 'xin') { var t = document.getElementById('ten').value.trim(); if (t.length < 2) { document.getElementById('ten').focus(); return bao('Bạn nhập tên giúp mình', 1); } b.disabled = true; var sx = ADMIN ? String(10 + Math.floor(Math.random() * 90)) : ''; luu('dhSo', sx); return goi({ commandType: 'APP_XIN', ten: t, may: (sx ? 'QL' + sx + ' ' : '') + tenMay() }).then(function (r) { if (r.ok) { giuThe(r.the); loi = ''; choDuyet(); } else { b.disabled = false; bao(r.error, 1); } }); }
    if (n === 'doicach') { maVp = !maVp; return vaoAdmin(); }
    if (n === 'huyxin') { the = ''; luu('dhThe', ''); luu('dhSo', ''); loi = ''; return vao(); }
    if (n === 'vaoma') {
      var tq = document.getElementById('ten').value.trim(), mq = document.getElementById('mavp').value.trim(); if (tq.length < 2 || !mq) return bao('Nhập đủ tên và mã', 1);
      b.disabled = true;
      return goi({ commandType: 'APP_TAO_MOI', accessKey: mq, ten: tq, vai: 'ql' }).then(function (r) { if (!r.ok) return r; return goi({ commandType: 'APP_MOI', ma: r.link.split('?moi=')[1], may: tenMay() }); }).then(function (r) { if (r.ok) { luu('dhSo', ''); giuThe(r.the); D = null; return tai(); } b.disabled = false; bao(/Sai hoặc thiếu/.test(r.error) ? 'Mã chưa đúng' : r.error, 1); });
    }
    if (n === 'cai') { if (cai) { cai.prompt(); cai.userChoice.then(function (c) { cai = null; if (c.outcome !== 'accepted') { boCai = Date.now(); luu('dhBoCai', boCai); } ve(); }); } else { boCai = Date.now(); luu('dhBoCai', boCai); ve(); bao('Bấm nút ⋮ của Chrome, chọn Thêm vào màn hình chính'); } return; }
    if (n === 'bat') { b.disabled = true; return batBao(); }
    if (n === 'thu') { b.disabled = true; return dangKy().then(function (r) { if (r.ok) return thuBao(); bao(r.error, 1); ve(); }); }
    if (n === 'cachios') return caiIos();
    if (n === 'xemuv' || n === 'dongu') { xemUv = n === 'xemuv'; ve.k = ''; return ve(); }
    if (n === 'locuv') { locUv = v; ve.k = ''; return ve(); }
    if (n === 'mouv') { var xu = (UV || []).filter(function (x) { return x.id === v; })[0]; if (xu) moFb(xu.url); return; }
    if (n === 'tluv') { if (!D.jobs.some(function (x) { return x.id === v && (!x.claimedBy || x.claimedBy === D.toi.ten); })) { bao('Người khác đang trả lời người này', 1); return taiUv(); } luu('dhMo', null); uu = v; tab = 'tl'; tay = true; return ve(); }
    if (n === 'lhuv' || n === 'bouv') { b.disabled = true; return goi({ commandType: 'STAFF_SAN_UV', id: v, viec: n === 'bouv' ? 'bo' : 'goi' }).then(function (r) { if (!r.ok) { b.disabled = false; return bao(r.error, 1); } UV = r.uv; uvLuc = Date.now(); bao(n === 'bouv' ? 'Đã bỏ' : 'Đã ghi là đã liên hệ'); ve(); tai(); }); }
    if (n === 'tab') { xemUv = false; tab = v; tay = true; lyDo = null; mat = false; A.querySelector('.g').scrollTop = 0; return ve(); }
    if (n === 'dagoi') { b.disabled = true; return goi(D.toi.vai === 'ql' ? { commandType: 'LEAD_SET', id: v, status: 'done', assignedTo: ((D.goi.filter(function (l) { return l.id === v; })[0] || {}).assignedTo) || D.toi.ten } : { commandType: 'STAFF_LEAD_DONE', id: v }).then(function (r) { return sauLenh(r, 'Đã ghi nhận'); }); }
    if (n === 'duyet') { b.disabled = true; return goi({ commandType: 'APP_DUYET', id: v, vai: w }).then(function (r) { return sauLenh(r, w === 'khong' ? 'Đã từ chối' : 'Đã duyệt'); }); }
    if (n === 'doivai') { b.disabled = true; return goi({ commandType: 'APP_SUA', id: v, vai: w }).then(function (r) { return sauLenh(r, 'Đã đổi quyền'); }); }
    if (n === 'thoat') { if (mat !== 'thoat') { mat = 'thoat'; return ve(); } mat = false; the = ''; D = null; ['dhThe', 'dhViec', 'dhSo', 'dhMo'].forEach(function (k) { luu(k, k === 'dhThe' || k === 'dhSo' ? '' : null); }); if (window.caches) caches.delete('dh-the'); loi = ''; return vao(); }
    if (n === 'xoa') { if (mat !== v) { mat = v; return ve(); } mat = false; b.disabled = true; return goi({ commandType: 'APP_SUA', id: v, vai: 'xoa' }).then(function (r) { return sauLenh(r, 'Đã gỡ'); }); }
    if (n === 'taomoi') { var m = document.getElementById('tenmoi').value.trim(); if (m.length < 2) { document.getElementById('tenmoi').focus(); return bao('Nhập tên người được mời', 1); } b.disabled = true; return goi({ commandType: 'APP_TAO_MOI', ten: m, vai: w }).then(function (r) { if (r.ok) moiLink = r; else bao(r.error, 1); ve(); }); }
    if (n === 'guilink') { var s = 'Chào ' + moiLink.ten + ', đây là app làm việc của Trung tâm Diên Hồng. Bấm link để cài, app tự nhận ra bạn: ' + moiLink.link; if (navigator.share) navigator.share({ text: s }).catch(function () {}); else { chep(s); bao('Đã chép lời mời, dán vào Zalo'); } return; }
    if (n === 'cheplinkmoi') { chep(moiLink.link); return bao('Đã chép link'); }
    if (n === 'moikhac') { moiLink = null; return ve(); }
    if (n === 'locda') { chiToi = !!v; return ve(); }
    if (n === 'moda') { var xd = (DA || []).filter(function (x) { return x.id === v; })[0]; if (xd) moFb(xd.url); return; }
    if (n === 'hoitt') { hoiSo = v; soMoi = ''; ve(); var os = document.getElementById('somot'); if (os) os.focus(); return; }
    if (n === 'kqthoi') { hoiSo = ''; return ve(); }
    if (n === 'kqtt') return ghiKq(b, { id: v, kq: 'tt', so: document.getElementById('somot').value });
    if (n === 'kqkh') return ghiKq(b, { id: v, kq: 'khach' });
    if (n === 'luuso') { var ss = document.getElementById('sott').value; if (!ss.trim()) { document.getElementById('sott').focus(); return bao('Nhập số điện thoại giúp mình', 1); } return ghiKq(b, { kq: 'tt', so: ss }); }
    if (!j || ban) return;
    if (n === 'mo') { chep(chu(j)); luu('dhMo', { id: j.id, t: Date.now() }); ve(); bao(j.nguoi ? 'Đã chép. Tìm bình luận của ' + j.nguoi + ', bấm Trả lời rồi dán.' : j.kind === 'comment' ? 'Đã chép. Nhấn giữ ô bình luận, chọn Dán.' : 'Đã chép. Bấm ô viết bài, nhấn giữ, chọn Dán.'); goi({ commandType: 'STAFF_MARK', kind: j.kind, id: j.id, action: 'claim' }).then(function (r) { if (!r.ok && !r.mang) { luu('dhMo', null); bao(r.error, 1); tai(); } }); return setTimeout(function () { moFb(j.url); }, 60); }
    if (n === 'xemcau') { cauMo[j.id] = 1; ve(); var oc = A.querySelector('.du'); if (oc) oc.scrollIntoView({ block: 'nearest' }); return; }
    if (n === 'xong') return ghi(j, 'done', '', 'Đã ghi nhận');
    if (n === 'sau') { sau[j.id] = Date.now(); if (j.claimedBy === D.toi.ten) return ghi(j, 'release', '', 'Đã để sau, người khác làm được'); return ve(); }
    if (n === 'trungtam') return ghi(j, 'failed', 'Bài của môi giới, không phải khách', 'Đã lưu là trung tâm, lần sau không hiện nữa');
    if (n === 'khong') { lyDo = j.id; return ve(); }
    if (n === 'thoi') { lyDo = null; return ve(); }
    /* chỉ vướng ở tài khoản của riêng người này thì trả việc lại cho người khác */
    if (n === 'hong') { if (/^Tôi /.test(v)) { var o = an(); o[j.id] = Date.now() + 3 * 86400000; luu('dhAn', o); return ghi(j, 'release', '', j.kind === 'post' ? 'Bấm xin vào nhóm trước, 3 ngày nữa app nhắc lại' : 'Đã chuyển cho người khác'); } return ghi(j, 'failed', v, 'Đã báo quản lý'); }
    if (n === 'viet') { b.disabled = true; b.textContent = 'Đang viết...'; return goi({ commandType: 'STAFF_SAN_VIET', id: j.id, cu: chu(j) }).then(function (r) { if (r.ok) sua[j.id] = r.content; else bao(r.error, 1); ve(); }); }
  });
  document.addEventListener('change', function (e) { if (e.target.dataset.n === 'giao') { var x = e.target; x.blur(); goi({ commandType: 'LEAD_SET', id: x.dataset.v, assignedTo: x.value }).then(function (r) { sauLenh(r, x.value ? 'Đã giao cho ' + x.value : 'Đã bỏ giao'); }); } });
  document.addEventListener('input', function (e) { if (e.target.id === 'sott') soTT = e.target.value; if (e.target.id === 'somot') soMoi = e.target.value; if (e.target.id === 'chu') { var j = dang(); if (j) sua[j.id] = e.target.value; } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && /^(ten|mavp)$/.test(e.target.id)) document.querySelector('[data-n=xin],[data-n=vaoma]').click(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { if (the) tai(); banMoi(); } });
  /* có bản app mới thì tự tải lại, trừ khi đang sửa dở câu trả lời */
  function banMoi() {
    if (Date.now() - (banMoi.l || 0) < 60000) return; banMoi.l = Date.now();
    fetch('app.js', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      if (!t) return; if (banMoi.t && banMoi.t !== t && the && !ban && !Object.keys(sua).length && !/TEXTAREA|INPUT|SELECT/.test((document.activeElement || {}).tagName || '')) return location.reload(); banMoi.t = banMoi.t || t;
    }).catch(function () {});
  }
  banMoi(); setInterval(function () { if (!document.hidden) banMoi(); }, 600000);
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); cai = e; if (D) ve(); });
  window.addEventListener('appinstalled', function () { cai = null; boCai = Date.now(); luu('dhBoCai', boCai); bao('Đã cài. Mở app Diên Hồng ngoài màn hình chính.'); if (D) ve(); });
  if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(function () {}); navigator.serviceWorker.addEventListener('message', function (e) { if (e.data && e.data.mo) { tab = e.data.mo; uu = e.data.id || uu; tay = true; if (D) ve(); if (the) tai(); } }); }
  setInterval(function () { if (!document.hidden && the && !ban && (!D || Date.now() - (tai.l || 0) > 90000)) tai(); }, 12000);
  setInterval(nhip, 5000);
  Promise.resolve(vao()).then(function () { if (the && D && 'Notification' in window && Notification.permission === 'granted' && 'PushManager' in window) dangKy().then(function () { if (dkLoi) ve(); }); });
})();
