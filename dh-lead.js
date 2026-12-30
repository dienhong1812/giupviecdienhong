/* Luu ban sao khach dien form o cac trang dich vu, khu vuc, blog */
(function () {
  if (window.__dhLead) return; window.__dhLead = 1;
  var U = 'https://script.google.com/macros/s/AKfycbz-I4N56aKuo2OijaFBNRG7wqqWe-9qKgPy0ecBopMy1ZOYEfmu2Nhh1CVAE5mDNzLj/exec';
  document.addEventListener('submit', function (e) {
    try {
      var f = e.target; if (!f || f.tagName !== 'FORM' || f.classList.contains('dhf-f')) return;
      var g = function (n) { var x = f.querySelector('[name="' + n + '"]'); return x ? String(x.value || '') : ''; };
      var sdt = g('phone') || g('Số điện thoại'); if (sdt.replace(/[^0-9]/g, '').length < 8) return;
      var s = 'direct'; try { s = sessionStorage.getItem('dh_src') || s; } catch (x) {}
      var b = JSON.stringify({ commandType: 'LEAD', page: location.pathname, src: s, dev: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'mobile' : 'desktop', f: { ten: g('name') || g('Tên'), sdt: sdt, viec: g('trang') || g('Loại việc'), nhucau: g('message') } });
      if (!(navigator.sendBeacon && navigator.sendBeacon(U, new Blob([b], { type: 'text/plain' })))) fetch(U, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: b });
    } catch (x) {}
  }, true);
})();
