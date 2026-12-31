/* Form tim nguoi 5 buoc - dung chung cho moi trang cua giupviecdienhong.vn
   Cach dung: <div id="dh-form" data-viec="Chăm người già"></div>
              <script src="/dh-form.js" defer></script>
   data-viec / data-hinhthuc: dien san de khach bo bot buoc. */
(function () {
  if (window.__dhForm) return; window.__dhForm = 1;
  var TEL = '0343958091', ZALO = 'https://zalo.me/84343958091';
  var MAIL = 'https://formsubmit.co/16329337320254ccc4f7b48966178c46';
  var LEAD_URL = 'https://script.google.com/macros/s/AKfycbz-I4N56aKuo2OijaFBNRG7wqqWe-9qKgPy0ecBopMy1ZOYEfmu2Nhh1CVAE5mDNzLj/exec';
  var S = [
    { k: 'Loại việc', q: 'Bạn cần tìm người làm việc gì?', o: ['🏠 Giúp việc nhà', '🧹 Giúp việc theo giờ', '👶 Chăm trẻ, chăm bé', '👵 Chăm người già', '🏥 Chăm người ở bệnh viện', '🥣 Chăm người ăn xông', '🏢 Tạp vụ văn phòng'] },
    { k: 'Hình thức', q: 'Bạn muốn thuê theo hình thức nào?', o: ['🏡 Ăn ở lại', '🌙 Theo ngày, tối về', '⏰ Theo giờ', '❓ Chưa rõ, cần tư vấn'] },
    { k: 'Độ tuổi mong muốn', q: 'Độ tuổi người làm bạn mong muốn?', o: ['Dưới 35', 'Từ 35 đến 45', 'Từ 45 đến 55', 'Trên 55', 'Không quan trọng'] },
    { k: 'Mức lương', q: 'Mức lương bạn trả được?', o: ['Dưới 8 triệu/tháng', '8 – 10 triệu/tháng', '10 – 15 triệu/tháng', 'Trên 15 triệu/tháng', '500k/ngày (chăm nằm viện)', '50 – 70k/giờ', 'Cần tư vấn'] }
  ];
  var CSS = '.dhf{background:#fff;border:1px solid #d9e9ec;border-radius:16px;padding:20px;margin:26px 0;box-shadow:0 3px 14px rgba(0,0,0,.07)}'
    + '.dhf-h{color:#00606f;font-size:21px;font-weight:700;margin:0 0 4px}'
    + '.dhf-s{color:#5b7074;font-size:14px;margin:0 0 14px}'
    + '.dhf-bar{height:6px;background:#e8f1f3;border-radius:99px;overflow:hidden;margin-bottom:16px}'
    + '.dhf-bar i{display:block;height:100%;background:linear-gradient(90deg,#00a0b8,#ffc107);border-radius:99px;transition:width .35s ease}'
    + '.dhf-chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}'
    + '.dhf-chip{background:#e8f6f8;color:#00606f;border-radius:99px;padding:4px 11px;font-size:13px;font-weight:600}'
    + '.dhf-q{font-size:17px;font-weight:700;color:#124;margin:0 0 12px}'
    + '.dhf-opts{display:grid;grid-template-columns:1fr 1fr;gap:9px}'
    + '@media(max-width:430px){.dhf-opts{grid-template-columns:1fr}}'
    + '.dhf-o{display:block;width:100%;text-align:left;background:#f6fbfc;border:1.5px solid #d4e7ea;border-radius:12px;padding:13px 14px;font-size:15.5px;font-weight:600;color:#17424a;cursor:pointer;transition:.15s;font-family:inherit}'
    + '.dhf-o:hover,.dhf-o:focus{background:#00a0b8;border-color:#00a0b8;color:#fff;outline:none}'
    + '.dhf-in{width:100%;box-sizing:border-box;border:1.5px solid #d4e7ea;border-radius:12px;padding:13px 14px;font-size:16px;margin-bottom:10px;font-family:inherit}'
    + '.dhf-in:focus{outline:none;border-color:#00a0b8}'
    + '.dhf-go{width:100%;background:#e53935;color:#fff;border:0;border-radius:12px;padding:15px;font-size:17px;font-weight:700;cursor:pointer;font-family:inherit}'
    + '.dhf-go:hover{background:#c62828}'
    + '.dhf-back{background:none;border:0;color:#5b7074;font-size:14px;padding:10px 0 0;cursor:pointer;font-family:inherit}'
    + '.dhf-tel{display:block;text-align:center;margin-top:12px;color:#00606f;font-size:14.5px}'
    + '.dhf-ok{text-align:center}.dhf-ok h3{color:#00606f;margin:6px 0}'
    + '.dhf-zl{display:inline-block;background:#0084ff;color:#fff;text-decoration:none;border-radius:12px;padding:14px 20px;font-weight:700;margin-top:10px}';

  function mount() {
    var host = document.getElementById('dh-form');
    if (!host) {
      var p = document.querySelector('article.post, .post, main, article');
      if (!p) return;
      host = document.createElement('div'); host.id = 'dh-form'; p.appendChild(host);
    }
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

    var pre = { 'Loại việc': host.getAttribute('data-viec') || '', 'Hình thức': host.getAttribute('data-hinhthuc') || '' };
    var trang = host.getAttribute('data-trang') || (document.querySelector('h1') || {}).textContent || document.title;
    var ans = {}, order = [];
    S.forEach(function (s) { if (pre[s.k]) ans[s.k] = pre[s.k]; else order.push(s); });

    var box = document.createElement('div'); box.className = 'dhf';
    box.innerHTML = '<p class="dhf-h">Tìm người giúp việc trong 30 giây</p>'
      + '<p class="dhf-s">Trả lời ' + (order.length + 1) + ' câu, trung tâm gọi lại ngay. Có người nhanh trong ngày.</p>'
      + '<div class="dhf-bar"><i style="width:0"></i></div><div class="dhf-chips"></div><div class="dhf-body"></div>'
      + '<a class="dhf-tel" href="tel:' + TEL + '">hoặc gọi ngay 0343 958 091</a>'
      + '<iframe name="dhfSink" style="display:none"></iframe>';
    host.appendChild(box);
    var bar = box.querySelector('.dhf-bar i'), chips = box.querySelector('.dhf-chips'), body = box.querySelector('.dhf-body');
    var i = 0;

    function paintChips() {
      chips.innerHTML = '';
      S.forEach(function (s) { if (ans[s.k]) { var c = document.createElement('span'); c.className = 'dhf-chip'; c.textContent = ans[s.k]; chips.appendChild(c); } });
    }
    function step() {
      bar.style.width = (i / (order.length + 1) * 100) + '%';
      paintChips();
      if (i < order.length) {
        var s = order[i];
        body.innerHTML = '<p class="dhf-q">' + s.q + '</p><div class="dhf-opts"></div>'
          + (i > 0 ? '<button type="button" class="dhf-back">← Quay lại</button>' : '');
        var g = body.querySelector('.dhf-opts');
        s.o.forEach(function (t) {
          var b = document.createElement('button'); b.type = 'button'; b.className = 'dhf-o'; b.textContent = t;
          b.onclick = function () { ans[s.k] = t.replace(/^[^\p{L}\d]+/u, '').trim(); i++; step(); };
          g.appendChild(b);
        });
        var bk = body.querySelector('.dhf-back');
        if (bk) bk.onclick = function () { i--; delete ans[order[i].k]; step(); };
      } else { last(); }
    }
    function last() {
      bar.style.width = '100%';
      body.innerHTML = '<p class="dhf-q">Trung tâm gọi lại cho bạn nhé?</p>'
        + '<form class="dhf-f" action="' + MAIL + '" method="POST" target="dhfSink">'
        + '<input type="hidden" name="_captcha" value="false">'
        + '<input type="hidden" name="_subject" value="Khách tìm người giúp việc – Diên Hồng">'
        + '<input type="hidden" name="_template" value="table">'
        + '<input type="hidden" name="Trang" value="">'
        + S.map(function (s) { return '<input type="hidden" name="' + s.k + '" value="">'; }).join('')
        + '<input class="dhf-in" name="Tên" placeholder="Tên của bạn" required>'
        + '<input class="dhf-in" name="Số điện thoại" type="tel" inputmode="numeric" placeholder="Số điện thoại" required>'
        + '<button class="dhf-go" type="submit">Gửi yêu cầu &amp; mở Zalo</button></form>'
        + (order.length ? '<button type="button" class="dhf-back">← Quay lại</button>' : '');
      var f = body.querySelector('.dhf-f');
      f.querySelector('[name="Trang"]').value = String(trang).trim().slice(0, 120);
      S.forEach(function (s) { f.querySelector('[name="' + s.k + '"]').value = ans[s.k] || ''; });
      var bk = body.querySelector('.dhf-back');
      if (bk) bk.onclick = function () { i--; delete ans[order[i].k]; step(); };
      f.onsubmit = function () {
        var ten = f.querySelector('[name="Tên"]').value, sdt = f.querySelector('[name="Số điện thoại"]').value;
        try {
          if (String(sdt).replace(/[^0-9]/g, '').length >= 8) {
            var lsrc = 'direct'; try { lsrc = sessionStorage.getItem('dh_src') || 'direct'; } catch (e2) { }
            var lb = JSON.stringify({ commandType: 'LEAD', page: location.pathname, src: lsrc,
              dev: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
              f: { ten: ten, sdt: sdt, viec: ans['Loại việc'] || '', hinhthuc: ans['Hình thức'] || '',
                   dotuoi: ans['Độ tuổi mong muốn'] || '', luong: ans['Mức lương'] || '' } });
            if (!(navigator.sendBeacon && navigator.sendBeacon(LEAD_URL, new Blob([lb], { type: 'text/plain' }))))
              fetch(LEAD_URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: lb });
          }
        } catch (e) { }
        setTimeout(function () { done(ten, sdt); }, 400);
      };
    }
    function done(ten, sdt) {
      var d = new Date(), hai = function (n) { return (n < 10 ? '0' : '') + n; };
      var txt = 'Chào trung tâm Diên Hồng, tôi cần tìm người giúp việc.\n'
        + S.map(function (s) { return ans[s.k] ? '• ' + s.k + ': ' + ans[s.k] : ''; }).filter(Boolean).join('\n')
        + '\n• Tên: ' + ten + '\n• SĐT: ' + sdt
        + '\n(Gửi từ giupviecdienhong.vn lúc ' + hai(d.getHours()) + ':' + hai(d.getMinutes()) + ' ngày ' + hai(d.getDate()) + '/' + hai(d.getMonth() + 1) + ')';
      try {
        if (navigator.clipboard) navigator.clipboard.writeText(txt);
        else { var t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
      } catch (e) { }
      chips.innerHTML = '';
      body.innerHTML = '<div class="dhf-ok"><h3>✅ Đã gửi, cảm ơn ' + (ten ? String(ten).replace(/[<>&]/g, '') : 'bạn') + '!</h3>'
        + '<p>Trung tâm sẽ gọi lại số <b>' + String(sdt).replace(/[<>&]/g, '') + '</b> trong ít phút.</p>'
        + '<p style="font-size:14.5px;color:#5b7074">Muốn nhanh hơn? Nội dung đã được chép sẵn, mở Zalo rồi dán vào là xong.</p>'
        + '<a class="dhf-zl" href="' + ZALO + '" target="_blank" rel="noopener">💬 Mở Zalo và dán yêu cầu</a></div>';
    }
    step();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
