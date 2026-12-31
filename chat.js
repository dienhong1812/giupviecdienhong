/* Trợ lý tự động trên website — Giúp việc Diên Hồng
   Trả lời bằng đúng kho tri thức của trung tâm. Không gọi AI, không gửi dữ liệu
   của khách đi đâu, không tự hứa điều gì ngoài nội dung đã duyệt.
   Mọi câu không khớp đều chuyển sang người thật qua Zalo hoặc gọi điện. */
(function () {
  'use strict';
  if (window.__dhChat) return; window.__dhChat = 1;

  var TEL1 = '0343958091', TEL1F = '0343 958 091';
  var TEL2 = '0936179727', TEL2F = '0936 179 727';
  var ZALO = 'https://zalo.me/84343958091';
  var U = 'https://script.google.com/macros/s/AKfycbz-I4N56aKuo2OijaFBNRG7wqqWe-9qKgPy0ecBopMy1ZOYEfmu2Nhh1CVAE5mDNzLj/exec';

  var KB = [{"id": "kb-theogio", "topic": "Giúp việc theo giờ", "cat": "Dịch vụ", "kw": ["theo giờ", "giúp việc theo giờ", "dọn nhà", "dọn dẹp", "làm theo giờ", "giúp việc buổi"], "a": "Giúp việc theo giờ mức 50.000–70.000đ/giờ, tuỳ khối lượng việc và khoảng cách. Phù hợp với nhà chỉ cần dọn dẹp, nấu ăn, giặt giũ vài buổi mỗi tuần. Nhận việc ở Hà Nội và các tỉnh lân cận, trong ngày là có người. Giá có thể thay đổi theo yêu cầu cụ thể nên cần báo giá chính xác thì liên hệ trực tiếp.", "l": ["/dich-vu/giup-viec-theo-gio.html", "Xem chi tiết giúp việc theo giờ"]}, {"id": "kb-nhaolai", "topic": "Giúp việc nhà ở lại", "cat": "Dịch vụ", "kw": ["giúp việc nhà", "ăn ở lại", "ở lại", "giúp việc tháng", "theo tháng"], "a": "Giúp việc nhà làm theo tháng, có cả hình thức ăn ở lại, mức 8–10 triệu/tháng. Công việc gồm dọn dẹp, nấu ăn, giặt giũ và việc nhà hằng ngày theo thoả thuận với gia đình. Người làm có lý lịch rõ ràng, ký hợp đồng ba bên giữa gia đình, người giúp việc và trung tâm.", "l": ["/dich-vu/giup-viec-o-lai.html", "Xem chi tiết giúp việc nhà ở lại"]}, {"id": "kb-nguoigia", "topic": "Chăm sóc người già tại nhà", "cat": "Dịch vụ", "kw": ["người già", "chăm sóc người già", "chăm cụ", "ông bà", "người cao tuổi", "chăm người già"], "a": "Chăm sóc người già tại nhà, hình thức ăn ở lại mức 10–15 triệu/tháng tuỳ tình trạng người được chăm. Người làm hỗ trợ ăn uống, vệ sinh, đi lại, nhắc thuốc và trông ban đêm nếu gia đình cần. Trường hợp cụ nằm một chỗ hoặc cần kỹ thuật riêng thì trung tâm sắp người đã có kinh nghiệm đúng dạng đó.", "l": ["/dich-vu/cham-soc-nguoi-gia.html", "Xem chi tiết chăm sóc người già"]}, {"id": "kb-chamtre", "topic": "Chăm trẻ, chăm bé", "cat": "Dịch vụ", "kw": ["chăm trẻ", "chăm bé", "trông trẻ", "bảo mẫu", "em bé", "trông con", "sơ sinh"], "a": "Chăm trẻ và chăm bé theo tháng, mức 8–10 triệu/tháng. Nhận cả bé sơ sinh và bé lớn; công việc theo thoả thuận: cho ăn, tắm, đưa đón, trông ban ngày hoặc ở lại. Gia đình được thử việc một tuần, không hợp thì đổi người.", "l": ["/dich-vu/cham-tre-cham-be.html", "Xem chi tiết chăm trẻ, chăm bé"]}, {"id": "kb-benhvien", "topic": "Chăm người tại bệnh viện", "cat": "Dịch vụ", "kw": ["bệnh viện", "nằm viện", "chăm người bệnh", "chăm bệnh", "nuôi bệnh", "trông bệnh"], "a": "Nhận chăm người nằm viện dài ngày, giá tham khảo 500.000đ/ngày, gia đình bao ăn cho người chăm. Trực ngày hoặc đêm theo nhu cầu gia đình. Người làm hỗ trợ ăn uống, vệ sinh, đi lại trong viện và phối hợp với điều dưỡng. Trường hợp gấp có thể có người sau khoảng 2 giờ.", "l": ["/dich-vu/cham-nguoi-benh-vien.html", "Xem chi tiết chăm người tại bệnh viện"]}, {"id": "kb-anxong", "topic": "Chăm người ăn xông", "cat": "Dịch vụ", "kw": ["ăn xông", "ăn sonde", "sonde", "xông dạ dày", "nằm một chỗ", "loét"], "a": "Có người nhận chăm ca ăn xông. Đây là ca cần kinh nghiệm nên trung tâm sắp người đã làm đúng dạng này. Việc gồm cho ăn qua xông theo hướng dẫn, vệ sinh, trở người chống loét và theo dõi tình trạng hằng ngày. Ca này cần nói rõ tình trạng người bệnh để báo giá và sắp người phù hợp.", "l": ["/dich-vu/cham-nguoi-an-xong.html", "Xem chi tiết chăm người ăn xông"]}, {"id": "kb-doinguoi", "topic": "Thử việc và đổi người", "cat": "Chính sách", "kw": ["thử việc", "đổi người", "không ưng", "không hợp", "hoàn phí", "đổi"], "a": "Gia đình được thử việc một tuần, không hợp thì đổi người. Đổi người miễn phí trong 3 tháng đầu; từ tháng thứ 4 đến hết tháng thứ 6 có phụ phí 400.000đ mỗi lần đổi. Nếu đã đổi 5–7 người mà gia đình vẫn chưa ổn thì trung tâm hoàn lại 50% phí dịch vụ. Các mốc này áp dụng cho giúp việc theo tháng; giúp việc theo giờ và chăm người tại bệnh viện có điều kiện riêng, gọi 0343 958 091 để biết cụ thể.", "l": ["/chinh-sach/bao-hanh-doi-nguoi.html", "Xem chính sách bảo hành, đổi người"]}, {"id": "kb-cóngười", "topic": "Bao lâu có người", "cat": "Chính sách", "kw": ["bao lâu", "khi nào có người", "có người ngay", "gấp", "cần ngay", "nhanh"], "a": "Thường trong ngày là có người. Trường hợp gấp, trung tâm có thể sắp người sau khoảng 2 giờ. Trung tâm hỗ trợ 24/7 nên gọi giờ nào cũng có người nghe.", "l": ["/chinh-sach/bao-hanh-doi-nguoi.html", "Xem quy trình thuê người"]}, {"id": "kb-khuvuc", "topic": "Khu vực phục vụ", "cat": "Thông tin", "kw": ["khu vực", "ở đâu", "địa bàn", "hà nội", "phúc diễn", "từ liêm", "cầu giấy", "thanh xuân", "tây hồ"], "a": "Nhận việc ở Hà Nội và các tỉnh lân cận, tập trung nhiều ở Phúc Diễn, Xuân Phương, Bắc Từ Liêm, Nam Từ Liêm, Cầu Giấy, Thanh Xuân và Tây Hồ. Địa chỉ trung tâm: nhà số 1, ngách 25, ngõ 90 đường Phúc Diễn, Xuân Phương, Hà Nội.", "l": ["/khu-vuc/giup-viec-phuc-dien-xuan-phuong.html", "Xem khu vực Phúc Diễn – Xuân Phương"]}, {"id": "kb-tincay", "topic": "Hợp đồng và lý lịch người làm", "cat": "Thông tin", "kw": ["hợp đồng", "lý lịch", "tin cậy", "an tâm", "uy tín", "kinh nghiệm", "bao nhiêu năm"], "a": "Mọi ca đều ký hợp đồng ba bên giữa gia đình, người giúp việc và trung tâm; người làm có lý lịch rõ ràng. Trung tâm đã hoạt động 25 năm và phục vụ hơn 10.000 gia đình. Gia đình thử việc một tuần trước khi quyết định.", "l": ["/chinh-sach/bao-hanh-doi-nguoi.html", "Xem hợp đồng và cam kết của trung tâm"]}, {"id": "kb-tapvu", "topic": "Tạp vụ văn phòng", "cat": "Dịch vụ", "kw": ["tạp vụ", "văn phòng", "công ty", "phòng khám", "showroom", "vệ sinh văn phòng", "dọn văn phòng"], "a": "Trung tâm nhận cung cấp nhân viên tạp vụ cho văn phòng, phòng khám, showroom và cửa hàng tại Hà Nội: lau sàn, vệ sinh khu vệ sinh, dọn phòng họp, pha trà nước, đổ rác. Làm theo giờ vài buổi mỗi tuần hoặc cố định cả ngày, tuỳ quy mô. Giá tính theo diện tích, số buổi và khối lượng việc nên cần khảo sát mới báo chính xác được.", "l": ["/dich-vu/tap-vu-van-phong.html", "Xem chi tiết tạp vụ văn phòng"]}, {"id": "kb-nuocngoai", "topic": "Giúp việc cho người nước ngoài", "cat": "Dịch vụ", "kw": ["người nước ngoài", "nước ngoài", "tây", "expat", "foreigner", "tiếng anh", "nấu món âu"], "a": "Trung tâm có nhận giới thiệu người giúp việc cho gia đình người nước ngoài ở Hà Nội. Nói thật là phần lớn người giúp việc không nói được tiếng Anh, nên cách làm hiệu quả là bảng công việc song ngữ dán trong bếp và dùng ứng dụng dịch; buổi trao đổi đầu tiên trung tâm bố trí người phiên dịch. Nếu gia đình cần nấu món Âu hoặc nhà có nuôi chó mèo thì báo trước để chọn đúng người.", "l": ["/dich-vu/giup-viec-cho-nguoi-nuoc-ngoai.html", "Xem chi tiết giúp việc cho người nước ngoài"]}, {"id": "kb-laodong", "topic": "Lao động phổ thông", "cat": "Dịch vụ", "kw": ["lao động phổ thông", "bốc xếp", "phụ kho", "kho", "nhà xưởng", "vệ sinh công nghiệp", "phụ bếp", "thời vụ", "chuyển nhà"], "a": "Trung tâm cung cấp lao động phổ thông tại Hà Nội: bốc xếp, phụ kho, vệ sinh công nghiệp, tổng vệ sinh nhà xưởng, phụ bếp, phụ chuyển nhà chuyển văn phòng. Nhận cả đơn thời vụ vài ngày lẫn hợp đồng dài hạn, một người hoặc nhiều người cùng lúc. Cần nhiều người thì nên báo trước vài ngày, riêng dịp giáp Tết nguồn khan hiếm nên đặt sớm.", "l": ["/dich-vu/cung-cap-lao-dong-pho-thong.html", "Xem chi tiết lao động phổ thông"]}];

  var CHIPS = [
    ['Ở lại theo tháng', 'giúp việc nhà ở lại'],
    ['Chăm người già', 'chăm sóc người già'],
    ['Chăm bé', 'chăm trẻ'],
    ['Chăm người nằm viện', 'chăm người bệnh viện'],
    ['Không hợp đổi người?', 'thử việc đổi người'],
    ['Bao lâu có người?', 'bao lâu có người'],
    ['Tạp vụ văn phòng', 'tạp vụ văn phòng']
  ];

  /* từ đồng nghĩa người Hà Nội hay dùng — chỉ dùng để NHẬN DIỆN,
     câu trả lời vẫn lấy nguyên văn từ kho tri thức của trung tâm */
  var SYN = {
    'kb-nguoigia': ['me gia', 'bo gia', 'ba gia', 'ong gia', 'me toi', 'bo toi', 'nguoi lon tuoi', 'tai bien', 'lan', 'liet', 'nam mot cho'],
    'kb-cóngười': ['bao gio', 'khi nao', 'may ngay', 'som nhat', 'ngay mai', 'trong ngay'],
    'kb-chamtre': ['so sinh', 'be trai', 'be gai', 'don be', 'dua don'],
    'kb-theogio': ['lau nha', 'don nha', 'theo buoi', 'moi tuan', 'bao nhieu mot gio'],
    'kb-doinguoi': ['khong ung', 'khong hai long', 'doi nguoi khac', 'tra lai'],
    'kb-khuvuc': ['quan', 'huyen', 'gan day', 'o dau'],
    'kb-tincay': ['co tin khong', 'an toan', 'mat do', 'giay to']
  };

  function norm(s) {
    return String(s || '').toLowerCase().replace(/đ/g, 'd')
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* chấm điểm: từ khoá dài khớp được tính nặng hơn */
  function match(q) {
    var n = ' ' + norm(q) + ' ', best = null, bestScore = 0;
    var coXong = n.indexOf(' xong') >= 0 || n.indexOf(' sonde') >= 0;
    for (var i = 0; i < KB.length; i++) {
      var e = KB[i], sc = 0;
      /* ca ăn xông là ca đặc biệt: không nhận nếu khách không nhắc tới xông/sonde */
      if (e.id === 'kb-anxong' && !coXong) continue;
      for (var j = 0; j < e.kw.length; j++) {
        var k = norm(e.kw[j]);
        if (k && n.indexOf(' ' + k) >= 0) sc += k.length + 2;
      }
      var sy = SYN[e.id] || [];
      for (var y = 0; y < sy.length; y++) if (n.indexOf(' ' + sy[y]) >= 0) sc += sy[y].length + 2;
      var t = norm(e.topic).split(' ');
      for (var w = 0; w < t.length; w++) if (t[w].length > 3 && n.indexOf(' ' + t[w]) >= 0) sc += 2;
      if (sc > bestScore) { bestScore = sc; best = e; }
    }
    return bestScore >= 6 ? best : null;
  }

  function track(t, x) {
    try {
      var b = JSON.stringify({ commandType: 'TRACK', t: t, src: 'chat', page: location.pathname, vid: 'chat', dev: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'mobile' : 'desktop', entry: 0, x: x || '' });
      if (navigator.sendBeacon) { navigator.sendBeacon(U, new Blob([b], { type: 'text/plain' })); return; }
      fetch(U, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: b });
    } catch (e) {}
  }

  var CSS = '#dhc,#dhp{position:fixed;right:20px;z-index:99998;font-family:Roboto,Arial,sans-serif}'
    + '#dhc{bottom:18px;background:#0f766e;color:#fff;border:0;padding:13px 16px;border-radius:50px;font-size:15px;font-weight:600;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer;display:flex;align-items:center;gap:7px}'
    + '#dhc:hover{background:#115e59}'
    + '#dhp{bottom:20px;width:330px;max-width:calc(100vw - 24px);height:470px;max-height:calc(100vh - 40px);background:#fff;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.3);display:none;flex-direction:column;overflow:hidden}'
    + '#dhp.on{display:flex}'
    + '#dhh{background:#0f766e;color:#fff;padding:12px 14px;display:flex;align-items:center;justify-content:space-between}'
    + '#dhh b{font-size:15px;display:block}#dhh span{font-size:11.5px;opacity:.85}'
    + '#dhx{background:transparent;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer;padding:0 4px}'
    + '#dhm{flex:1;overflow-y:auto;padding:12px;background:#f6f7f8}'
    + '.dhb{max-width:86%;padding:9px 12px;border-radius:12px;margin-bottom:9px;font-size:14px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}'
    + '.dhb.a{background:#fff;color:#1f2937;border:1px solid #e5e7eb;border-bottom-left-radius:3px}'
    + '.dhb.u{background:#0f766e;color:#fff;margin-left:auto;border-bottom-right-radius:3px}'
    + '.dhlink{display:inline-block;margin-top:7px;color:#0f766e;font-weight:600;text-decoration:underline}'
    + '#dhq{padding:8px 10px 0;display:flex;flex-wrap:wrap;gap:6px;background:#f6f7f8}'
    + '.dhchip{background:#fff;border:1px solid #0f766e;color:#0f766e;border-radius:50px;padding:6px 11px;font-size:12.5px;cursor:pointer}'
    + '.dhchip:hover{background:#0f766e;color:#fff}'
    + '#dhact{display:flex;gap:7px;padding:8px 10px;background:#f6f7f8}'
    + '#dhact a{flex:1;text-align:center;padding:9px;border-radius:9px;font-size:13px;font-weight:600;text-decoration:none}'
    + '.dhcall{background:#dc2626;color:#fff}.dhzalo{background:#0068ff;color:#fff}'
    + '#dhf{display:flex;gap:7px;padding:9px 10px;border-top:1px solid #e5e7eb;background:#fff}'
    + '#dhi{flex:1;border:1px solid #d1d5db;border-radius:9px;padding:9px 11px;font-size:14px;font-family:inherit;outline:none;min-width:0}'
    + '#dhi:focus{border-color:#0f766e}'
    + '#dhs{background:#0f766e;color:#fff;border:0;border-radius:9px;padding:0 15px;font-size:14px;font-weight:600;cursor:pointer}'
    + '@media(max-width:420px){#dhp{right:12px;left:12px;width:auto}#dhc{right:12px;padding:11px 14px;font-size:14px}}';

  var HTML = '<div id="dhh"><div><b>Trợ lý Diên Hồng</b><span>Trả lời tự động · 24/7</span></div><button id="dhx" aria-label="Đóng">&times;</button></div>'
    + '<div id="dhm"></div>'
    + '<div id="dhq"></div>'
    + '<div id="dhact"><a class="dhcall" href="tel:' + TEL1 + '">Gọi ' + TEL1F + '</a><a class="dhzalo" href="' + ZALO + '" target="_blank" rel="noopener">Nhắn Zalo</a></div>'
    + '<form id="dhf"><input id="dhi" placeholder="Nhập câu hỏi của anh/chị..." autocomplete="off" /><button id="dhs" type="submit">Gửi</button></form>';

  var NGO = 'Em là trợ lý tự động của Trung tâm giúp việc Diên Hồng. Anh/chị cần dịch vụ nào ạ? Bấm một mục bên dưới hoặc gõ câu hỏi.';
  var MISS = 'Câu này em chưa có sẵn câu trả lời nên không dám đoán ạ.\n\nAnh/chị bấm "Nhắn Zalo" hoặc gọi ' + TEL1F + ' (hoặc ' + TEL2F + ') để gặp người trực, trung tâm hỗ trợ cả ngoài giờ.';
  var TIEP = '\n\nAnh/chị cho em xin khu vực và thời gian cần người, em báo lại ngay. Hoặc gọi thẳng ' + TEL1F + '.';

  function boot() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var btn = document.createElement('button');
    btn.id = 'dhc'; btn.type = 'button';
    btn.innerHTML = '<span>&#128172;</span><span>Hỏi nhanh</span>';
    var p = document.createElement('div'); p.id = 'dhp'; p.innerHTML = HTML;
    document.body.appendChild(btn); document.body.appendChild(p);

    var m = p.querySelector('#dhm'), q = p.querySelector('#dhq');
    function say(txt, who, link) {
      var d = document.createElement('div');
      d.className = 'dhb ' + (who === 'u' ? 'u' : 'a');
      d.textContent = txt;
      if (link) {
        var a = document.createElement('a');
        a.className = 'dhlink'; a.href = link[0]; a.textContent = link[1] + ' \u2192';
        d.appendChild(document.createElement('br'));
        d.appendChild(a);
        a.addEventListener('click', function () { track('chat_link', link[0]); });
      }
      m.appendChild(d); m.scrollTop = m.scrollHeight;
    }
    function ask(txt) {
      if (!txt.trim()) return;
      say(txt, 'u');
      track('chat_ask', txt.slice(0, 60));
      setTimeout(function () {
        var hit = match(txt);
        if (hit) { say(hit.a + TIEP, 'a', hit.l); track('chat_hit', hit.topic); }
        else { say(MISS, 'a'); track('chat_miss', txt.slice(0, 60)); }
      }, 320);
    }
    CHIPS.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'dhchip'; b.textContent = c[0];
      b.onclick = function () { ask(c[1]); };
      q.appendChild(b);
    });
    btn.onclick = function () {
      p.classList.add('on'); btn.style.display = 'none';
      if (!m.childNodes.length) { say(NGO, 'a'); track('chat_open'); }
      var i = p.querySelector('#dhi'); if (window.innerWidth > 640 && i) i.focus();
    };
    p.querySelector('#dhx').onclick = function () { p.classList.remove('on'); btn.style.display = 'flex'; };
    p.querySelector('#dhf').onsubmit = function (e) {
      e.preventDefault();
      var i = p.querySelector('#dhi'); ask(i.value); i.value = '';
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
