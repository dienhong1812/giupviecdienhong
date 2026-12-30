/* Bang dieu hanh moi cho aidienhong: khach, doi AI, doi thu. */
(function () {
  if (window.__dhKhach) return; window.__dhKhach = 1;
  var U = 'https://script.google.com/macros/s/AKfycbz-I4N56aKuo2OijaFBNRG7wqqWe-9qKgPy0ecBopMy1ZOYEfmu2Nhh1CVAE5mDNzLj/exec';
  var NV = typeof IS_STAFF_MODE !== 'undefined' && IS_STAFF_MODE;
  function esc(s) { return String(s == null ? '' : s).replace(/[<>&"']/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function link(u) { return /^https?:\/\//i.test(u || '') ? esc(u) : ''; }
  function so(s) { return String(s || '').replace(/[^0-9+]/g, ''); }
  function gio(t) { if (!t) return 'chưa'; var d = new Date(t), p = function (n) { return (n < 10 ? '0' : '') + n; }; return p(d.getHours()) + ':' + p(d.getMinutes()) + ' ' + p(d.getDate()) + '/' + p(d.getMonth() + 1); }
  function post(url, b) { return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, error: 'Không kết nối được máy chủ' }; }); }
  function chep(t) { if (navigator.clipboard) navigator.clipboard.writeText(t).catch(function () {}); }
  function chuong() {
    try { var c = new (window.AudioContext || window.webkitAudioContext)(), t = c.currentTime; [880, 1320, 880].forEach(function (f, i) { var o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .22); g.gain.exponentialRampToValueAtTime(.25, t + i * .22 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .22 + .2); o.connect(g); g.connect(c.destination); o.start(t + i * .22); o.stop(t + i * .22 + .22); }); setTimeout(function () { c.close(); }, 1500); } catch (e) {}
  }

  /* Man nhan vien da chuyen sang app rieng, khong dung ma */
  if (NV) { location.replace('https://giupviecdienhong.vn/app/'); return; }

  /* ===== Van phong ===== */
  /* Va loi cu: doc du lieu truoc khi luu lai tu goi luu tiep, thanh vong lap 8 giay mot lan */
  (function () { var g = window.refreshFieldBeforeSave, s = window.scheduleRemoteSave, dang = false; if (!g || !s) return; window.scheduleRemoteSave = function () { if (!dang) s(); }; window.refreshFieldBeforeSave = async function () { dang = true; try { await g(); } finally { dang = false; } }; })();
  function url() { return (typeof cfg !== 'undefined' && cfg.bridgeUrl) || U; }
  function key() { return (typeof cfg !== 'undefined' && cfg.accessKey) || ''; }
  function goi(b) { b.accessKey = key(); return post(url(), b); }
  var S = { tab: 'nay', d: null, leads: [], staff: [], def: '', web: null, loi: '', ban: '', mo: true, thay: null, tim: '' };

  var CSS = ':root{--bg-glass:rgba(6,30,36,.96);--border-gold:rgba(64,190,207,.38);--gold:#2fc1d3;--gold-warm:#a8ecf3}'
    + '.float-win{background:#08262d}.win-header{background:#0b343d;border-bottom-color:rgba(64,190,207,.25)}.btn-gold,.brand-icon{background:#0d93a8;color:#fff}.today-num{color:#04181c}'
    + '.dashboard-dock{scrollbar-width:none;background:rgba(6,30,36,.95)}.dock-item:hover,.dock-item.active{background:rgba(47,193,211,.2)}#dock-today{background:rgba(255,255,255,.06)!important;color:#f8fafc!important}'
    + '#dhDock{background:#0d93a8;color:#fff}#dhDock b{background:#ffb84d;color:#3a2200;border-radius:9px;padding:0 7px;margin-left:4px}'
    + '#dh{position:fixed;z-index:30;left:14px;top:64px;bottom:84px;width:min(480px,calc(100vw - 28px));background:#08262d;border:1px solid rgba(64,190,207,.3);border-radius:14px;box-shadow:0 18px 50px rgba(0,20,25,.5);display:none;flex-direction:column;overflow:hidden;color:#eaf6f8;font:15px/1.5 "Be Vietnam Pro",sans-serif;user-select:text}'
    + '#dh.mo{display:flex}#dh *{box-sizing:border-box}#dh .dau{display:flex;align-items:center;gap:4px;padding:8px 8px 0 12px;background:#0b343d}'
    + '#dh .tab{flex:1;background:none;border:0;border-bottom:3px solid transparent;color:#a9cdd3;font:600 14.5px/1 inherit;font-family:inherit;padding:12px 4px;cursor:pointer;min-height:44px}#dh .tab.on{color:#fff;border-color:#2fc1d3}'
    + '#dh .dong{width:44px;height:44px;background:none;border:0;color:#a9cdd3;font-size:20px;cursor:pointer}'
    + '#dh .than{flex:1;overflow-y:auto;padding:14px}#dh h3{font-size:16px;margin:18px 0 8px;color:#fff}#dh h3:first-child{margin-top:0}#dh p{margin:0 0 8px}#dh .mo2{color:#a9cdd3;font-size:13.5px}'
    + '#dh .so{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid rgba(255,255,255,.12);border-radius:10px;margin-bottom:4px}#dh .so div{padding:10px 6px;text-align:center;font-size:12.5px;color:#a9cdd3}#dh .so div+div{border-left:1px solid rgba(255,255,255,.12)}#dh .so b{display:block;font-size:24px;line-height:1.2;color:#fff;font-variant-numeric:tabular-nums}#dh .so .gap b{color:#ffb84d}'
    + '#dh .o{border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:12px;margin-bottom:10px;background:#0b2f37}#dh .o.gap{border-color:#ffb84d}#dh .ten{font-weight:700;color:#fff;overflow-wrap:anywhere}#dh a{color:#7fe3ee}'
    + '#dh .hang{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center}#dh .n{min-height:44px;padding:0 14px;border-radius:9px;border:1px solid rgba(255,255,255,.2);background:#123f49;color:#fff;font:600 14px/1 inherit;font-family:inherit;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}#dh .n.ch{background:#0d93a8;border-color:#0d93a8}#dh .n:disabled{opacity:.5}#dh .n:focus-visible,#dh .tab:focus-visible{outline:2px solid #fff;outline-offset:2px}'
    + '#dh select,#dh input{min-height:44px;border-radius:9px;border:1px solid rgba(255,255,255,.25);background:#061d22;color:#fff;font:15px inherit;font-family:inherit;padding:0 10px;min-width:0;flex:1}'
    + '#dh .nhan{font-size:12.5px;font-weight:700;padding:2px 8px;border-radius:6px;background:#123f49;color:#a8ecf3;white-space:nowrap}#dh .nhan.x{background:#14532d;color:#bbf7d0}#dh .nhan.l{background:#5b2a12;color:#ffd9a8}#dh ul{margin:4px 0 0 18px;padding:0}#dh li{margin-bottom:4px}#dh .tb{background:#5b2a12;color:#ffe3c2;border-radius:9px;padding:10px 12px;margin-bottom:12px}#dh .bao{background:#123f49;border-radius:9px;padding:10px 12px;margin-bottom:12px}#dh .chu{white-space:pre-wrap}'
    + '@media(max-width:700px){#dh{left:6px;right:6px;top:6px;bottom:78px;width:auto}.zoom-hud{display:none}}';

  var DOI = [['trinh_sat', 'Trinh sát đối thủ', 'mỗi ngày 6h', 'Đọc web của 3 đối thủ, ghi giá, khuyến mãi và điểm thay đổi'], ['chien_luoc', 'Chiến lược', 'thứ 2, thứ 5 lúc 7h', 'So đối thủ với số liệu web, chọn tối đa 3 việc'], ['thuc_thi', 'Thực thi', 'mỗi ngày 9h', 'Tự sửa trang web, thêm chủ đề blog, viết bài Facebook'], ['do_luong', 'Đo lường', 'mỗi ngày 20h', 'Chốt số, chấm việc đã làm, trả trang về bản cũ nếu tụt hạng']];
  var LOAI = { sua_trang: 'Sửa trang web', chu_de: 'Chủ đề blog', bai_kenh: 'Bài Facebook' };
  var TT = { cho: ['đang chờ', ''], xong: ['đã làm', 'x'], chan: ['bị chặn', 'l'], hoan_tac: ['đã trả về cũ', ''], bo: ['đã bỏ', ''] };

  function tong(n, k) { var r = 0, d = (S.web || {}), ks = Object.keys(d).sort().slice(-n); ks.forEach(function (x) { r += d[x][k] || 0; }); return r; }
  function veNay() {
    if (!S.thay || !S.web) return '<p class="mo2">' + (S.loi ? 'Chưa tải được dữ liệu, máy sẽ tự thử lại.' : 'Đang tải số liệu...') + '</p>';
    var cho = S.leads.filter(function (l) { return l.status !== 'done'; }), d = S.d || {}, h = '';
    h += '<div class="so"><div class="' + (cho.length ? 'gap' : '') + '"><b>' + cho.length + '</b>khách chờ gọi</div><div><b>' + tong(7, 'tel') + '</b>bấm gọi</div><div><b>' + tong(7, 'zalo') + '</b>bấm Zalo</div><div><b>' + tong(7, 'entry') + '</b>lượt vào web</div></div><p class="mo2">Ba số bên phải tính trong 7 ngày có dữ liệu gần nhất.</p>';
    h += '<h3>Khách cần gọi</h3>';
    var opt = function (s) { return '<option value="">Chưa giao ai</option>' + S.staff.map(function (x) { return '<option' + (x.name === s ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join(''); };
    h += cho.length ? cho.map(function (l) { return '<div class="o gap"><div class="ten">' + esc(l.ten || 'Khách chưa để tên') + '</div><div class="mo2">' + gio(l.at) + ', từ ' + esc(l.src || 'web') + '</div><p>' + esc([l.viec, l.hinhthuc, l.dotuoi, l.luong, l.nhucau].filter(Boolean).join(' · ')) + '</p><div class="hang"><a class="n ch" href="tel:' + so(l.sdt) + '">Gọi ' + esc(l.sdt) + '</a><a class="n" target="_blank" rel="noopener" href="https://zalo.me/' + so(l.sdt) + '">Zalo</a><button class="n" data-a="goi" data-v="' + esc(l.id) + '">Đã gọi</button></div><div class="hang"><select data-a="giao" data-v="' + esc(l.id) + '" aria-label="Giao cho">' + opt(l.assignedTo) + '</select></div></div>'; }).join('') : '<p class="mo2">Chưa có khách nào đang chờ. Ai điền form trên web sẽ hiện ở đây.</p>';
    h += '<div class="hang"><span class="mo2">Khách mới tự giao cho</span><select data-a="mac" aria-label="Người phụ trách mặc định">' + opt(S.def) + '</select></div>';
    var bai = (d.bai || []).filter(function (b) { return b.tt === 'cho' && Date.now() - b.at < 4 * 86400000; });
    if (bai.length) h += '<h3>Bài Facebook chờ đăng</h3>' + '<p class="mo2">Sáng thứ 3 và thứ 6, Claude soát lại câu chữ rồi xếp lịch lên Trang qua Metricool. Anh đăng tay trước thì bấm Đã đăng để khỏi trùng.</p>' + bai.map(function (b) { return '<div class="o"><div class="chu">' + esc(b.chu) + '</div><div class="hang"><button class="n ch" data-a="chep" data-v="' + esc(b.id) + '">Chép bài</button><button class="n" data-a="dadang" data-v="' + esc(b.id) + '">Đã đăng</button><button class="n" data-a="bobai" data-v="' + esc(b.id) + '">Bỏ bài</button></div></div>'; }).join('');
    var tk = S.san || []; if (tk.length) h += '<h3>AI tìm thấy trên nhóm (' + tk.length + ')</h3>' + tk.slice(0, 3).map(function (j) { return '<div class="o"><div class="ten">' + esc(j.title) + '</div><div class="mo2">' + gio(j.at) + ', ' + esc(j.nhom) + '</div></div>'; }).join('') + '<a class="n ch" target="_blank" href="https://giupviecdienhong.vn/app/">Mở màn trả lời</a>';
    var ton = 0; try { ton = sales.posts.filter(function (p) { return p.status === 'approved'; }).length; } catch (e) {}
    if (ton) h += '<h3>Tin nhóm chưa đăng</h3><p>Còn ' + ton + ' tin đã duyệt chờ nhân viên đăng.</p><a class="n" target="_blank" href="https://giupviecdienhong.vn/app/">Mở màn đăng nhóm</a>';
    var cl = (d.chienLuoc || [])[0];
    if (cl && cl.chuTich.length) h += '<h3>Việc chỉ anh làm được</h3><ul>' + cl.chuTich.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    return h;
  }
  function veDoi() {
    var d = S.d; if (!d) return '<p class="mo2">Đang tải...</p>';
    var h = d.lich && d.auto ? '' : '<div class="tb">Đội AI đang tạm nghỉ, chưa chạy theo lịch.</div>';
    h += '<div class="hang" style="margin:0 0 12px"><button class="n" data-a="auto">' + (d.auto ? 'Cho cả đội nghỉ' : 'Cho đội chạy lại') + '</button></div>';
    var ten = { trinh_sat: 'Trinh sát', chien_luoc: 'Chiến lược', thuc_thi: 'Thực thi', do_luong: 'Đo lường' };
    h += DOI.map(function (x) { var l = d.log.filter(function (g) { return g.ai === ten[x[0]]; })[0]; return '<div class="o"><div class="ten">' + x[1] + '</div><div class="mo2">' + x[3] + '. Chạy ' + x[2] + '.</div>' + (l ? '<p style="margin-top:6px">' + gio(l.at) + ': ' + esc(l.msg) + (link(l.url) ? ' <a target="_blank" rel="noopener" href="' + link(l.url) + '">Xem</a>' : '') + '</p>' : '') + '<div class="hang"><button class="n" data-a="chay" data-v="' + x[0] + '"' + (S.ban ? ' disabled' : '') + '>' + (S.ban === x[0] ? 'Đang làm, chờ 1-3 phút' : 'Chạy ngay') + '</button></div></div>'; }).join('');
    var cl = d.chienLuoc[0];
    if (cl) h += '<h3>Chiến lược đang theo</h3><p>' + esc(cl.nhanDinh) + '</p><ul>' + cl.ds.map(function (x) { return '<li><b>' + esc(x.ten) + '</b><br><span class="mo2">Căn cứ: ' + esc(x.can_cu) + '</span></li>'; }).join('') + '</ul>';
    h += '<h3>Việc của đội</h3>' + (d.viec.length ? d.viec.slice(0, 25).map(function (v) { var t = TT[v.tt] || TT.cho; return '<div class="o"><div class="hang" style="margin:0 0 6px"><span class="nhan">' + LOAI[v.loai] + '</span><span class="nhan ' + t[1] + '">' + t[0] + '</span></div><div class="ten">' + esc(v.mucTieu) + '</div><div class="mo2">Căn cứ: ' + esc(v.canCu) + '</div>' + (v.lam ? '<p style="margin-top:6px">' + esc(v.lam) + '</p>' : '') + (v.ketQua ? '<p><b>' + esc(v.ketQua) + '</b></p>' : '') + '<div class="hang">' + (link(v.url) ? '<a class="n" target="_blank" rel="noopener" href="' + link(v.url) + '">Xem kết quả</a>' : '') + (v.coTruoc && v.tt === 'xong' ? '<button class="n" data-a="undo" data-v="' + esc(v.id) + '">Trả về bản cũ</button>' : '') + (v.tt === 'cho' ? '<button class="n" data-a="bo" data-v="' + esc(v.id) + '">Bỏ việc này</button>' : '') + '</div></div>'; }).join('') : '<p class="mo2">Chưa có việc nào.</p>');
    return h;
  }
  function veThu() {
    var d = S.d; if (!d) return '<p class="mo2">Đang tải...</p>';
    var ds = function (t, a) { return a && a.length ? '<p style="margin-top:8px"><b>' + t + '</b></p><ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; };
    var h = '<p class="mo2">Số liệu do AI đọc từ web công khai của họ. Giá có thể cũ hoặc thiếu, nên mở web kiểm lại trước khi dùng.</p>';
    h += d.doiThu.slice().sort(function (a, b) { return (b.doiLuc || 0) - (a.doiLuc || 0); }).map(function (x) { var o = x.ho || {}; return '<div class="o"><div class="ten">' + esc(x.ten) + ' <a target="_blank" rel="noopener" href="' + link(x.url) + '" style="font-weight:400;font-size:13.5px">mở web</a></div><div class="mo2">Đọc lần cuối: ' + gio(x.lan) + (x.loi ? '. Lỗi: ' + esc(x.loi) : '') + '</div>' + ((o.thay_doi || []).length ? '<div class="bao" style="margin:8px 0 0"><b>Mới thay đổi:</b> ' + esc(o.thay_doi.join('; ')) + '</div>' : '') + (o.diem_manh ? '<p style="margin-top:8px"><b>Mạnh:</b> ' + esc(o.diem_manh) + '</p>' : '') + (o.diem_yeu ? '<p><b>Hở:</b> ' + esc(o.diem_yeu) + '</p>' : '') + ds('Giá', (o.gia || []).map(function (g) { return g.muc + ': ' + g.gia; })) + ds('Khuyến mãi', o.khuyen_mai) + ds('Cam kết', o.cam_ket) + '<div class="hang"><button class="n" data-a="bothu" data-v="' + esc(x.url) + '">Thôi theo dõi</button></div></div>'; }).join('');
    return h + '<h3>Thêm đối thủ</h3><div class="hang"><input id="dhThu" placeholder="https://..." aria-label="Link web đối thủ" value="' + esc(S.tim) + '"><button class="n ch" data-a="themthu">Thêm</button></div>';
  }
  function ve() {
    var e = document.getElementById('dh'), t = e.querySelector('.than'), y = t.scrollTop, a = document.activeElement;
    if (a && t.contains(a) && /INPUT|SELECT/.test(a.tagName)) return;
    if (!key()) { var ch = localStorage.getItem('dhXinThe'); t.innerHTML = (S.ma ? '<h3>Mã văn phòng</h3><div class="hang"><input id="dhMa" type="password" inputmode="numeric" autocomplete="off" aria-label="Mã văn phòng"><button class="n ch" data-a="vao">Vào</button></div>' : ch ? '<h3>Đang chờ duyệt</h3><p>Mở app Diên Hồng trên điện thoại quản lý, vào mục Quản lý, bấm duyệt với quyền Quản lý. Trang này tự vào.</p>' : '<h3>Bạn tên gì?</h3><p>Chỉ hỏi một lần. Quản lý duyệt trên điện thoại là máy này vào thẳng.</p><div class="hang"><input id="dhTen" maxlength="40" autocomplete="name" aria-label="Tên của bạn"><button class="n ch" data-a="xin">Xin vào</button></div>') + (S.ma ? '' : '<p style="margin-top:16px"><button class="n" data-a="mavp">Mất điện thoại quản lý</button></p>') + (S.loi ? '<p class="tb" style="margin-top:12px">' + esc(S.loi) + '</p>' : ''); return; }
    [].forEach.call(e.querySelectorAll('.tab'), function (b) { var on = b.getAttribute('data-t') === S.tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    t.innerHTML = (S.loi ? '<div class="tb">' + esc(S.loi) + '</div>' : '') + (S.tin ? '<div class="bao">' + esc(S.tin) + '</div>' : '') + (S.tab === 'nay' ? veNay() : S.tab === 'doi' ? veDoi() : veThu());
    t.scrollTop = y;
    var n = S.leads.filter(function (l) { return l.status !== 'done'; }).length; document.getElementById('dhDock').innerHTML = 'Điều hành' + (n ? ' <b>' + n + '</b>' : '');
  }
  function mo(v) { S.mo = v; document.getElementById('dh').classList.toggle('mo', v); document.getElementById('dhDock').classList.toggle('active', v); if (v) ve(); }
  function taiKhach() { return goi({ commandType: 'LEAD_LIST' }).then(function (r) { if (!r.ok) { S.loi = r.error || 'Lỗi tải khách'; if (/Sai hoặc thiếu|chưa có quyền quản lý/.test(S.loi)) { cfg.accessKey = ''; saveCfg(); } return; } S.loi = ''; S.leads = r.leads || []; S.staff = r.staff || []; S.def = r.defaultStaff || ''; var ids = S.leads.map(function (l) { return l.id; }); if (S.thay && ids.some(function (i) { return S.thay.indexOf(i) < 0; })) { chuong(); S.tab = 'nay'; mo(true); } S.thay = ids; }); }
  function taiDoi() { return goi({ commandType: 'DOI_GET' }).then(function (r) { if (r.ok && r.d) S.d = r.d; }); }
  function tai() { if (!key()) { ve(); return; } Promise.all([taiKhach(), taiDoi(), goi({ commandType: 'STAFF_QUEUE' }).then(function (r) { if (r.ok) { S.san = r.jobs.filter(function (j) { return j.san; }).sort(function (x, y) { return y.at - x.at; }); } }), goi({ commandType: 'WEB_STATS' }).then(function (r) { if (r.ok) S.web = r.days || {}; })]).then(ve); }
  function doiThe() { var k = key(); if (!k || /^(the|ng)-/.test(k)) return Promise.resolve(); return goi({ commandType: 'DEVICE_LOGIN' }).then(function (r) { if (r.ok && r.token) { cfg.accessKey = r.token; saveCfg(); } else S.loi = r.error || ''; }); }

  function bam(e) {
    var b = e.target.closest('[data-a]'); if (!b || (e.type === 'click') === (b.tagName === 'SELECT')) return;
    var a = b.getAttribute('data-a'), v = b.getAttribute('data-v'), lai = function (r) { S.loi = r && r.ok === false ? r.error : ''; return Promise.all([taiKhach(), taiDoi()]).then(ve); };
    if (a === 'mavp') { S.ma = 1; ve(); return; }
    if (a === 'xin') { var tn = document.getElementById('dhTen').value.trim(); if (tn.length < 2) return; b.disabled = true; b.focus(); post(url(), { commandType: 'APP_XIN', ten: tn, may: 'Máy tính văn phòng' }).then(function (r) { S.loi = r.ok ? '' : r.error; if (r.ok) localStorage.setItem('dhXinThe', r.the); ve(); }); return; }
    if (a === 'vao') { cfg.accessKey = document.getElementById('dhMa').value.trim(); b.disabled = true; b.focus(); doiThe().then(function () { if (key().indexOf('the-') !== 0) { cfg.accessKey = ''; ve(); return; } S.loi = ''; if (typeof remoteReady !== 'undefined' && !remoteReady) remoteLoad(); tai(); }); return; }
    if (a === 'goi') { b.disabled = true; goi({ commandType: 'LEAD_SET', id: v, status: 'done' }).then(lai); }
    if (a === 'giao') { b.blur(); goi({ commandType: 'LEAD_SET', id: v, assignedTo: b.value }).then(lai); }
    if (a === 'mac') { b.blur(); goi({ commandType: 'LEAD_SET', defaultStaff: b.value }).then(lai); }
    if (a === 'chep') { var x = S.d.bai.filter(function (y) { return y.id === v; })[0]; chep(x.chu + '\n' + x.link); b.textContent = 'Đã chép'; }
    if (a === 'bobai') goi({ commandType: 'DOI_SET', boBai: v }).then(lai);
    if (a === 'dadang') goi({ commandType: 'DOI_SET', baiDaDang: v }).then(lai);
    if (a === 'auto') goi({ commandType: 'DOI_SET', auto: !S.d.auto }).then(lai);
    if (a === 'chay') { S.ban = v; S.tin = ''; ve(); goi({ commandType: 'DOI_RUN', viec: v }).then(function (r) { S.ban = ''; S.tin = r.ok ? r.kq : ''; lai(r); }); }
    if (a === 'undo' && confirm('Trả trang này về nội dung trước khi AI sửa?')) { b.disabled = true; goi({ commandType: 'DOI_UNDO', id: v }).then(lai); }
    if (a === 'bo') goi({ commandType: 'DOI_SET', boViec: v }).then(lai);
    if (a === 'bothu') goi({ commandType: 'DOI_SET', boUrl: v }).then(lai);
    if (a === 'themthu') { var i = document.getElementById('dhThu'), w = i.value.trim(); if (!/^https?:\/\/\S+\.\S+/.test(w)) { i.focus(); return; } b.focus(); goi({ commandType: 'DOI_SET', themUrl: w }).then(lai); }
  }
  function dung() {
    var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    document.title = 'Điều hành Diên Hồng';
    var bc = document.querySelector('.brand-chip h1'); if (bc) { bc.textContent = 'DIÊN HỒNG'; var sp = bc.parentNode.querySelector('span'); if (sp) sp.textContent = 'Trung tâm điều hành'; }
    var e = document.createElement('section'); e.id = 'dh'; e.setAttribute('aria-label', 'Bảng điều hành');
    e.innerHTML = '<div class="dau" role="tablist"><button class="tab" role="tab" data-t="nay">Hôm nay</button><button class="tab" role="tab" data-t="doi">Đội AI</button><button class="tab" role="tab" data-t="thu">Đối thủ</button><button class="dong" aria-label="Đóng bảng">✕</button></div><div class="than"></div>';
    document.body.appendChild(e);
    e.addEventListener('click', function (x) { var t = x.target.closest('.tab'); if (t) { S.tab = t.getAttribute('data-t'); S.tin = ''; ve(); e.querySelector('.than').scrollTop = 0; } else if (x.target.closest('.dong')) mo(false); else bam(x); });
    e.addEventListener('change', bam);
    e.addEventListener('keydown', function (x) { if (x.key === 'Enter' && /^dh(Ma|Ten)$/.test(x.target.id)) e.querySelector('[data-a=vao],[data-a=xin]').click(); });
    var k = document.createElement('button'); k.className = 'dock-item'; k.id = 'dhDock'; k.textContent = 'Điều hành'; k.onclick = function () { mo(!S.mo); };
    var dk = document.getElementById('mainDock'); dk.insertBefore(k, dk.firstChild);
    var td = document.getElementById('dock-today'); if (td) td.textContent = 'Quy trình đăng';
    var an = function () { ['win-today', 'win-chat'].forEach(function (i) { var w = document.getElementById(i); if (w) w.classList.add('hidden'); }); var c = document.getElementById('dock-chat'); if (c) c.classList.remove('active'); }; an(); setTimeout(an, 600);
    mo(true); doiThe().then(tai);
    setInterval(function () { var t = localStorage.getItem('dhXinThe'); if (key() || !t || document.hidden) return; post(url(), { commandType: 'APP_TOI', the: t }).then(function (r) { if (r.ok && r.tt === 'ok') { localStorage.removeItem('dhXinThe'); if (r.vai !== 'ql') { S.loi = 'Bạn là nhân viên, mời dùng app: giupviecdienhong.vn/app'; ve(); return; } cfg.accessKey = t; saveCfg(); S.loi = ''; if (typeof remoteReady !== 'undefined' && !remoteReady) remoteLoad(); tai(); } else if (r.la) { localStorage.removeItem('dhXinThe'); S.loi = 'Yêu cầu chưa được nhận.'; ve(); } }); }, 6000);
    setInterval(function () { if (!document.hidden && key() && !S.ban) doiThe().then(function () { if (!S.d || !S.web) return tai(); return taiKhach().then(ve); }); }, 45000);
    setInterval(function () { if (!document.hidden && !S.ban) tai(); }, 300000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dung); else dung();
})();
