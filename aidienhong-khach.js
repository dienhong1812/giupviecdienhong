/* Khach moi tu website -> hien trong aidienhong va giao cho nhan vien.
   Tai tu https://giupviecdienhong.vn/aidienhong-khach.js  */
(function () {
  if (window.__dhKhach) return; window.__dhKhach = 1;
  var DEF_URL = 'https://script.google.com/macros/s/AKfycbz-I4N56aKuo2OijaFBNRG7wqqWe-9qKgPy0ecBopMy1ZOYEfmu2Nhh1CVAE5mDNzLj/exec';
  var CFG_KEY = 'tac3d_zerokey_cfg_v1', SEEN_KEY = 'dh_khach_seen_v1';
  var leads = [], staff = [], defStaff = '', open = false, timer = null, firstRun = true;

  function cfg() { try { return JSON.parse(localStorage.getItem(CFG_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function url() { var c = cfg(); return (c.bridgeUrl && String(c.bridgeUrl).trim()) || DEF_URL; }
  function key() { return String(cfg().accessKey || '').trim(); }
  function seen() { try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '[]') || []; } catch (e) { return []; } }
  function markSeen(ids) { try { localStorage.setItem(SEEN_KEY, JSON.stringify(ids.slice(0, 400))); } catch (e) { } }

  function call(body) {
    body.accessKey = key();
    return fetch(url(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); }).catch(function () { return { ok: false }; });
  }

  var CSS = '#dhkBtn{position:fixed;right:18px;bottom:92px;z-index:99998;background:linear-gradient(135deg,#ff2d55,#ff7a00);color:#fff;border:0;border-radius:999px;padding:12px 18px;font:700 14px/1 "Be Vietnam Pro",system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 28px rgba(255,45,85,.45);display:none}'
    + '#dhkBtn.on{display:block}#dhkBtn b{background:#fff;color:#c01030;border-radius:999px;padding:2px 8px;margin-left:8px;font-size:13px}'
    + '@keyframes dhkPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}#dhkBtn.ring{animation:dhkPulse 1s ease-in-out 6}'
    + '#dhkPanel{position:fixed;right:18px;bottom:150px;width:min(430px,calc(100vw - 36px));max-height:min(74vh,660px);overflow:auto;z-index:99999;background:#0b1622;border:1px solid #1f3b52;border-radius:16px;box-shadow:0 18px 60px rgba(0,0,0,.6);color:#dce9f3;font:14px/1.45 "Be Vietnam Pro",system-ui,sans-serif;display:none}'
    + '#dhkPanel.on{display:block}'
    + '.dhk-hd{position:sticky;top:0;background:#0e1d2c;border-bottom:1px solid #1f3b52;padding:13px 15px;display:flex;align-items:center;gap:9px;flex-wrap:wrap}'
    + '.dhk-hd h4{margin:0;font-size:15.5px;color:#ffd166;flex:1}'
    + '.dhk-x{background:none;border:0;color:#7f98ad;font-size:19px;cursor:pointer;line-height:1}'
    + '.dhk-def{width:100%;display:flex;align-items:center;gap:7px;font-size:12px;color:#8fa9bd}'
    + '.dhk-sel{background:#13293d;color:#dce9f3;border:1px solid #27465f;border-radius:8px;padding:6px 8px;font:inherit;font-size:12.5px;flex:1;min-width:0}'
    + '.dhk-it{border-bottom:1px solid #17293a;padding:13px 15px}'
    + '.dhk-it.new{background:rgba(255,45,85,.07);border-left:3px solid #ff2d55}'
    + '.dhk-it.done{opacity:.5}'
    + '.dhk-t{font-size:11.5px;color:#7f98ad;margin-bottom:3px}'
    + '.dhk-n{font-weight:700;font-size:16px;color:#fff}'
    + '.dhk-p{font-size:17px;font-weight:700;color:#4fd1c5;text-decoration:none;display:inline-block;margin:3px 0}'
    + '.dhk-m{font-size:12.5px;color:#9fb6c8;margin:4px 0 8px}'
    + '.dhk-row{display:flex;gap:7px;align-items:center;flex-wrap:wrap}'
    + '.dhk-b{background:#13293d;color:#dce9f3;border:1px solid #27465f;border-radius:8px;padding:7px 11px;font:inherit;font-size:12.5px;cursor:pointer}'
    + '.dhk-b.go{background:#0f7a5f;border-color:#0f7a5f;color:#fff;font-weight:700}'
    + '.dhk-b.zl{background:#0068d6;border-color:#0068d6;color:#fff}'
    + '.dhk-em{padding:26px 16px;text-align:center;color:#7f98ad;font-size:13px}';

  function esc(s) { return String(s == null ? '' : s).replace(/[<>&"]/g, function (c) { return ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]; }); }
  function hhmm(t) { var d = new Date(t); var p = function (n) { return (n < 10 ? '0' : '') + n; }; return p(d.getHours()) + ':' + p(d.getMinutes()) + ' ' + p(d.getDate()) + '/' + p(d.getMonth() + 1); }

  function beep() {
    try {
      var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      var c = new A(); var t = c.currentTime;
      [880, 1320, 880].forEach(function (f, i) {
        var o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + i * 0.22);
        g.gain.exponentialRampToValueAtTime(0.25, t + i * 0.22 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.22 + 0.2);
        o.connect(g); g.connect(c.destination); o.start(t + i * 0.22); o.stop(t + i * 0.22 + 0.22);
      });
      setTimeout(function () { try { c.close(); } catch (e) { } }, 1500);
    } catch (e) { }
  }

  function build() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var b = document.createElement('button'); b.id = 'dhkBtn'; b.innerHTML = '🔔 Khách mới <b>0</b>';
    b.onclick = function () { open = !open; document.getElementById('dhkPanel').classList.toggle('on', open); b.classList.remove('ring'); if (open) { markSeen(leads.map(function (l) { return l.id; })); paint(); } };
    document.body.appendChild(b);
    var p = document.createElement('div'); p.id = 'dhkPanel'; document.body.appendChild(p);
  }

  function paint() {
    var p = document.getElementById('dhkPanel'); if (!p) return;
    var sv = seen();
    var optStaff = function (sel) {
      return '<option value="">— chưa giao —</option>' + staff.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (s.name === sel ? ' selected' : '') + '>' + esc(s.name) + '</option>';
      }).join('');
    };
    var openLeads = leads.filter(function (l) { return l.status !== 'done'; });
    var h = '<div class="dhk-hd"><h4>🔔 Khách từ website</h4>'
      + '<button class="dhk-x" data-x="1">✕</button>'
      + '<div class="dhk-def">Mặc định giao cho: <select class="dhk-sel" data-def="1">' + optStaff(defStaff) + '</select></div></div>';
    if (!openLeads.length) h += '<div class="dhk-em">Chưa có khách nào đang chờ gọi.<br>Khách điền form trên website sẽ hiện ở đây.</div>';
    openLeads.forEach(function (l) {
      var isNew = sv.indexOf(l.id) < 0;
      var mo = [l.viec, l.hinhthuc, l.dotuoi, l.luong].filter(Boolean).join(' · ');
      h += '<div class="dhk-it' + (isNew ? ' new' : '') + '">'
        + '<div class="dhk-t">' + hhmm(l.at) + ' · nguồn ' + esc(l.src || 'direct') + ' · ' + esc(l.dev || '') + '</div>'
        + '<div class="dhk-n">' + esc(l.ten || '(không tên)') + '</div>'
        + '<a class="dhk-p" href="tel:' + esc(String(l.sdt).replace(/[^0-9+]/g, '')) + '">' + esc(l.sdt) + '</a>'
        + '<div class="dhk-m">' + esc(mo || '—') + '</div>'
        + '<div class="dhk-row">'
        + '<select class="dhk-sel" data-as="' + esc(l.id) + '">' + optStaff(l.assignedTo) + '</select>'
        + '<a class="dhk-b zl" href="https://zalo.me/84' + esc(String(l.sdt).replace(/[^0-9]/g, '').replace(/^0/, '')) + '" target="_blank" rel="noopener">Zalo</a>'
        + '<button class="dhk-b go" data-done="' + esc(l.id) + '">✅ Đã gọi</button>'
        + '</div></div>';
    });
    p.innerHTML = h;
    p.querySelector('[data-x]').onclick = function () { open = false; p.classList.remove('on'); };
    p.querySelector('[data-def]').onchange = function () { defStaff = this.value; call({ commandType: 'LEAD_SET', defaultStaff: defStaff }); };
    [].forEach.call(p.querySelectorAll('[data-as]'), function (s) {
      s.onchange = function () { var id = s.getAttribute('data-as'); call({ commandType: 'LEAD_SET', id: id, assignedTo: s.value }).then(load); };
    });
    [].forEach.call(p.querySelectorAll('[data-done]'), function (b) {
      b.onclick = function () { var id = b.getAttribute('data-done'); b.disabled = true; b.textContent = '...'; call({ commandType: 'LEAD_SET', id: id, status: 'done' }).then(load); };
    });
    var btn = document.getElementById('dhkBtn');
    var nNew = openLeads.filter(function (l) { return sv.indexOf(l.id) < 0; }).length;
    btn.classList.toggle('on', openLeads.length > 0);
    btn.querySelector('b').textContent = String(openLeads.length);
    btn.innerHTML = (nNew ? '🔔 Khách MỚI ' : '🔔 Khách chờ gọi ') + '<b>' + openLeads.length + '</b>';
  }

  function load() {
    if (!key()) return Promise.resolve();
    return call({ commandType: 'LEAD_LIST' }).then(function (r) {
      if (!r || !r.ok) return;
      var before = seen();
      leads = r.leads || []; staff = r.staff || []; defStaff = r.defaultStaff || '';
      var openLeads = leads.filter(function (l) { return l.status !== 'done'; });
      var fresh = openLeads.filter(function (l) { return before.indexOf(l.id) < 0; });
      paint();
      if (fresh.length && !firstRun) { beep(); var b = document.getElementById('dhkBtn'); b.classList.add('ring'); }
      if (firstRun) { firstRun = false; }
    });
  }

  function start() {
    build(); load();
    timer = setInterval(load, 30000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
    window.dhKhachReload = load;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
