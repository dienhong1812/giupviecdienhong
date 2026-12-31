# -*- coding: utf-8 -*-
"""Ban va cho website giupviecdienhong.vn (ban 2, ngay 28/12/2026).
Chay duoc nhieu lan: lan thu hai tro di khong doi gi them.
Cach dung: dat file nay vao thu muc goc cua website (noi co index.html) roi chay
    python va-website.py
Thoat 0 neu sach, 1 neu con loi.
"""
import re, os, sys, glob, json, html

if not os.path.exists('index.html'):
    sys.exit('LOI: hay chay script nay trong thu muc goc cua website (noi co index.html)')

SITE = 'https://giupviecdienhong.vn'
TEL, ZALO = '0343958091', 'https://zalo.me/84343958091'
doi = 0

# ---------- 1) Bo anh stock Unsplash khoi og:image ----------
for f in glob.glob('*.html') + glob.glob('*/*.html') + glob.glob('*/*/*.html'):
    s = o = open(f, encoding='utf-8').read()
    s = re.sub(r'https://images\.unsplash\.com/[^"\']*', SITE + '/img/og-image.png', s)
    if s != o:
        open(f, 'w', encoding='utf-8').write(s); doi += 1; print('  bo anh stock:', f)

# ---------- 2) Rut gon 3 tieu de bot dat qua dai ----------
TITLES = {
 'bai-viet/doi-nguoi-giup-viec.html':
   '\u0110\u1ed5i ng\u01b0\u1eddi gi\u00fap vi\u1ec7c: Quy tr\u00ecnh v\u00e0 m\u1ed1c th\u1eddi gian | Di\u00ean H\u1ed3ng',
 'bai-viet/giup-viec-o-lai.html':
   'Gi\u00fap vi\u1ec7c \u1edf l\u1ea1i: Chu\u1ea9n b\u1ecb ch\u1ed7 \u0103n \u1edf cho ng\u01b0\u1eddi l\u00e0m | Di\u00ean H\u1ed3ng',
 'bai-viet/mot-tuan-thu-viec-nen-quan-sat-nhung-gi.html':
   'Tu\u1ea7n th\u1eed vi\u1ec7c: n\u00ean quan s\u00e1t nh\u1eefng g\u00ec? | Di\u00ean H\u1ed3ng',
 'bai-viet/thue-nguoi-cham-be-so-sinh-khac-gi-trong-tre-lon.html':
   'Ch\u0103m b\u00e9 s\u01a1 sinh kh\u00e1c g\u00ec tr\u00f4ng tr\u1ebb l\u1edbn? | Di\u00ean H\u1ed3ng',
}
for f, new in TITLES.items():
    if not os.path.exists(f):
        print('  (bo qua, khong co file)', f); continue
    s = open(f, encoding='utf-8').read()
    m = re.search(r'<title>(.*?)</title>', s, re.S)
    if not m or m.group(1).strip() == new: continue
    old = m.group(1).strip()
    s = s[:m.start(1)] + new + s[m.end(1):]
    for p in [r'(<meta property="og:title" content=")([^"]*)(")',
              r'(<meta name="twitter:title" content=")([^"]*)(")']:
        s = re.sub(p, lambda mm: mm.group(1) + (new if mm.group(2).strip() == old else mm.group(2)) + mm.group(3), s)
    open(f, 'w', encoding='utf-8').write(s); doi += 1
    print('  tieu de %d->%d: %s' % (len(old), len(new), f))

# ---------- 3) Bot bia link toi trang khong ton tai ----------
for f in glob.glob('*.html') + glob.glob('*/*.html') + glob.glob('*/*/*.html'):
    s = o = open(f, encoding='utf-8').read()
    s = s.replace('/dich-vu/cham-nguoi-gia.html', '/dich-vu/cham-soc-nguoi-gia.html')
    if s != o:
        open(f, 'w', encoding='utf-8').write(s); doi += 1; print('  sua link bia:', f)

# ---------- 4) Noi bai gia theo gio sang cac trang tien ----------
f = 'bai-viet/gia-thue-giup-viec-theo-gio-tai-ha-noi.html'
if os.path.exists(f):
    s = open(f, encoding='utf-8').read()
    h = re.search(r'<h1', s)
    if h:
        head = h.start()
        for phrase, url in [('d\u1ecbch v\u1ee5 theo gi\u1edd', '/dich-vu/giup-viec-theo-gio.html'),
                            ('thu\u00ea gi\u00fap vi\u1ec7c \u0103n \u1edf l\u1ea1i', '/dich-vu/giup-viec-o-lai.html'),
                            ('C\u1ea7u Gi\u1ea5y', '/khu-vuc/giup-viec-cau-giay.html'),
                            ('Thanh Xu\u00e2n', '/khu-vuc/giup-viec-thanh-xuan.html'),
                            ('T\u00e2y H\u1ed3', '/khu-vuc/giup-viec-tay-ho.html')]:
            if url in s: continue
            pos = head
            while True:
                i = s.find(phrase, pos)
                if i < 0: break
                truoc = s[max(0, i - 260):i]
                if truoc.rfind('<a ') > truoc.rfind('</a>'): pos = i + 1; continue
                if '<h' in s[max(0, i - 90):i] and '</h' not in s[max(0, i - 90):i]: pos = i + 1; continue
                s = s[:i] + '<a href="%s">%s</a>' % (url, phrase) + s[i + len(phrase):]
                doi += 1; print('  + link', phrase); break
        open(f, 'w', encoding='utf-8').write(s)

# ---------- 5) Tra lai form dung cho trang tuyen dung ----------
# Trang nay danh cho NGUOI LAO DONG xin viec, khong phai khach thue nguoi.
TD = 'tuyen-dung/tuyen-nguoi-giup-viec.html'


def form_lao_dong(trang, nextu):
    return ('<form class="lead" action="https://formsubmit.co/dienhong1812@gmail.com" method="POST">'
            '<input type="hidden" name="_captcha" value="false">'
            '<input type="hidden" name="_subject" value="\u1ee8ng vi\u00ean \u0111\u0103ng k\u00fd \u0111i l\u00e0m \u2013 %s">'
            '<input type="hidden" name="_next" value="%s">'
            '<input type="hidden" name="trang" value="%s">'
            '<input type="text" name="name" placeholder="H\u1ecd t\u00ean" required>'
            '<input type="tel" name="phone" placeholder="S\u1ed1 \u0111i\u1ec7n tho\u1ea1i" required>'
            '<textarea name="message" placeholder="%s"></textarea>'
            '<button type="submit">G\u1eedi \u0111\u0103ng k\u00fd</button></form>'
            % (html.escape(trang), nextu, html.escape(trang),
               'Tu\u1ed5i, qu\u00ea qu\u00e1n, kinh nghi\u1ec7m, '
               + ('mu\u1ed1n l\u00e0m theo gi\u1edd hay \u1edf l\u1ea1i' if trang == 'Tuy\u1ec3n ng\u01b0\u1eddi gi\u00fap vi\u1ec7c'
                  else 'c\u00f3 \u0111i l\u00e0m ngay \u0111\u01b0\u1ee3c kh\u00f4ng')))


if os.path.exists(TD):
    s = open(TD, encoding='utf-8').read()
    if 'dh-form' in s:
        s = re.sub(r'<div id="dh-form"[^>]*></div>',
                   form_lao_dong('Tuy\u1ec3n ng\u01b0\u1eddi gi\u00fap vi\u1ec7c', SITE + '/tuyen-dung/tuyen-nguoi-giup-viec.html'), s)
        s = s.replace('<script src="/dh-form.js" defer></script>', '')
        open(TD, 'w', encoding='utf-8').write(s); doi += 1
        print('  tra lai form nguoi lao dong cho trang tuyen dung')

# ---------- 6) Dung trang tin tuyen gap ----------
assert os.path.exists(TD), 'thieu ' + TD
src = open(TD, encoding='utf-8').read()
i, j = src.find('<div class="wrap">'), src.find('</article>')
assert i > 0 and j > i, 'khong tach duoc khuon trang'
TREN = re.sub(r'<script type="application/ld\+json">.*?</script>', '', src[:i], flags=re.S)
DUOI = src[j:]


def dung_trang(path, title, desc, body, jsonld):
    s = TREN
    s = re.sub(r'<title>.*?</title>', '<title>' + html.escape(title) + '</title>', s, flags=re.S)
    s = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1) + html.escape(desc) + m.group(2), s)
    for p in [r'(<meta property="og:title" content=")[^"]*(")', r'(<meta name="twitter:title" content=")[^"]*(")']:
        s = re.sub(p, lambda m: m.group(1) + html.escape(title) + m.group(2), s)
    for p in [r'(<meta property="og:description" content=")[^"]*(")', r'(<meta name="twitter:description" content=")[^"]*(")']:
        s = re.sub(p, lambda m: m.group(1) + html.escape(desc) + m.group(2), s)
    s = re.sub(r'(<link rel="canonical" href=")[^"]*(")', lambda m: m.group(1) + SITE + '/' + path + m.group(2), s)
    s = re.sub(r'(<meta property="og:url" content=")[^"]*(")', lambda m: m.group(1) + SITE + '/' + path + m.group(2), s)
    sch = ''.join('<script type="application/ld+json">' + json.dumps(o, ensure_ascii=False) + '</script>' for o in jsonld)
    s = s.replace('</head>', sch + '</head>', 1)
    os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
    open(path, 'w', encoding='utf-8').write(s + '<div class="wrap"><article>' + body + DUOI)


SLUG = 'nau-com-cham-ong-ba-o-lai'
P_TIN = 'tuyen-dung/viec/%s.html' % SLUG
P_HUB = 'tuyen-dung/viec-dang-tuyen.html'
TIEUDE = 'C\u1ea7n ng\u01b0\u1eddi \u0103n \u1edf l\u1ea1i n\u1ea5u c\u01a1m cho 2 \u00f4ng b\u00e0 t\u1ea1i H\u00e0 \u0110\u00f4ng'
MOTA_T = 'Trung t\u00e2m Di\u00ean H\u1ed3ng c\u1ea7n ng\u01b0\u1eddi gi\u00fap vi\u1ec7c \u0103n \u1edf l\u1ea1i, n\u1ea5u c\u01a1m cho 2 \u00f4ng b\u00e0 kh\u1ecfe m\u1ea1nh t\u1ea1i H\u00e0 \u0110\u00f4ng. L\u01b0\u01a1ng 8\u20139 tri\u1ec7u. G\u1ecdi 0343 958 091.'

body_tin = (
 '<div class="crumb"><a href="/">Trang ch\u1ee7</a> \u203a <a href="/tuyen-dung/tuyen-nguoi-giup-viec.html">Tuy\u1ec3n d\u1ee5ng</a> \u203a '
 '<a href="/tuyen-dung/viec-dang-tuyen.html">Vi\u1ec7c \u0111ang c\u1ea7n ng\u01b0\u1eddi</a> \u203a ' + html.escape(TIEUDE) + '</div>'
 '<h1>' + html.escape(TIEUDE) + '</h1>'
 '<p class="meta">\U0001f525 Tin tuy\u1ec3n g\u1ea5p \u00b7 \u0110\u0103ng ng\u00e0y 28/12/2026</p>'
 '<div class="stats">'
 '<div><b>8\u20139tr</b><span>l\u01b0\u01a1ng th\u00e1ng</span></div>'
 '<div><b>H\u00e0 \u0110\u00f4ng</b><span>khu v\u1ef1c l\u00e0m vi\u1ec7c</span></div>'
 '<div><b>5x \u2013 6x</b><span>\u0111\u1ed9 tu\u1ed5i</span></div>'
 '<div><b>\u0102n \u1edf l\u1ea1i</b><span>h\u00ecnh th\u1ee9c l\u00e0m</span></div>'
 '</div>'
 '<div class="cta">\U0001f449 Nh\u1eadn vi\u1ec7c n\u00e0y: g\u1ecdi <a href="tel:' + TEL + '">0343 958 091</a> '
 'ho\u1eb7c nh\u1eafn <a href="' + ZALO + '">Zalo</a>. N\u00f3i r\u00f5 l\u00e0 g\u1ecdi v\u1ec1 tin n\u1ea5u c\u01a1m \u1edf H\u00e0 \u0110\u00f4ng.</div>'
 '<h2>C\u00f4ng vi\u1ec7c c\u1ee5 th\u1ec3</h2>'
 '<p>Gia \u0111\u00ecnh c\u1ea7n m\u1ed9t c\u00f4 gi\u00fap vi\u1ec7c n\u1ea5u c\u01a1m cho <b>2 \u00f4ng b\u00e0 c\u00f2n kh\u1ecfe m\u1ea1nh</b>.</p>'
 '<p>C\u00f4ng vi\u1ec7c ch\u00ednh l\u00e0 n\u1ea5u \u0103n. \u00d4ng b\u00e0 t\u1ef1 sinh ho\u1ea1t \u0111\u01b0\u1ee3c n\u00ean kh\u00f4ng ph\u1ea3i ch\u0103m s\u00f3c y t\u1ebf hay h\u1ed7 tr\u1ee3 \u0111i l\u1ea1i. '
 '\u0110\u00e2y l\u00e0 vi\u1ec7c <b>\u0103n \u1edf l\u1ea1i nh\u00e0 ch\u1ee7</b>, kh\u00f4ng ph\u1ea3i theo gi\u1edd.</p>'
 '<h2>M\u1ee9c l\u01b0\u01a1ng</h2><p><b>8 tri\u1ec7u/th\u00e1ng, l\u00e0m t\u1ed1t c\u00f3 th\u1ec3 l\u00ean 9 tri\u1ec7u</b>. '
 '\u0110\u00e2y l\u00e0 vi\u1ec7c \u0103n \u1edf l\u1ea1i, gia \u0111\u00ecnh lo ch\u1ed7 \u1edf v\u00e0 \u0103n u\u1ed1ng. Ch\u1ed7 ng\u1ee7, gi\u1edd gi\u1ea5c v\u00e0 ng\u00e0y ngh\u1ec9 '
 'hai b\u00ean th\u1ed1ng nh\u1ea5t khi g\u1eb7p \u2014 g\u1ecdi <a href="tel:' + TEL + '">0343 958 091</a> \u0111\u1ec3 h\u1ecfi r\u00f5 tr\u01b0\u1edbc khi nh\u1eadn.</p>'
 '<h2>Y\u00eau c\u1ea7u</h2><ul>'
 '<li>N\u1eef, \u0111\u1ed9 tu\u1ed5i 5x \u2013 6x</li>'
 '<li>N\u1ea5u \u0103n \u0111\u01b0\u1ee3c, s\u1ea1ch s\u1ebd, th\u1eadt th\u00e0</li>'
 '<li>\u1ede l\u1ea1i \u0111\u01b0\u1ee3c t\u1ea1i nh\u00e0 ch\u1ee7</li>'
 '<li>L\u00fd l\u1ecbch r\u00f5 r\u00e0ng, c\u00f3 gi\u1ea5y t\u1edd tu\u1ef3 th\u00e2n</li></ul>'
 '<h2>L\u00e0m qua trung t\u00e2m \u0111\u01b0\u1ee3c g\u00ec</h2>'
 '<ul><li>C\u00f3 <b>h\u1ee3p \u0111\u1ed3ng 3 b\u00ean</b> r\u00f5 r\u00e0ng gi\u1eefa gia \u0111\u00ecnh, trung t\u00e2m v\u00e0 ng\u01b0\u1eddi l\u00e0m</li>'
 '<li>Gia \u0111\u00ecnh tr\u1ea3 l\u01b0\u01a1ng m\u1ed7i th\u00e1ng 1 l\u1ea7n v\u00e0o cu\u1ed1i th\u00e1ng; \u0111\u01b0\u1ee3c ngh\u1ec9 1 ng\u00e0y m\u1ed7i th\u00e1ng</li>'
 '<li>Trung t\u00e2m h\u1ed7 tr\u1ee3 gi\u1ea3i quy\u1ebft v\u01b0\u1edbng m\u1eafc trong su\u1ed1t th\u1eddi gian l\u00e0m vi\u1ec7c</li></ul>'
 '<h2 id="dangky">\u0110\u0103ng k\u00fd nh\u1eadn vi\u1ec7c n\u00e0y</h2>'
 '<p>\u0110\u1ec3 l\u1ea1i t\u00ean v\u00e0 s\u1ed1 \u0111i\u1ec7n tho\u1ea1i, trung t\u00e2m g\u1ecdi l\u1ea1i ngay. Ho\u1eb7c g\u1ecdi th\u1eb3ng <a href="tel:' + TEL + '">0343 958 091</a>.</p>'
 + form_lao_dong(TIEUDE, SITE + '/' + P_HUB) +
 '<p style="margin-top:22px"><a href="/tuyen-dung/viec-dang-tuyen.html">\u2190 Xem c\u00e1c vi\u1ec7c kh\u00e1c \u0111ang c\u1ea7n ng\u01b0\u1eddi</a> \u00b7 '
 '<a href="/tuyen-dung/tuyen-nguoi-giup-viec.html">\u0110\u0103ng k\u00fd l\u00e0m vi\u1ec7c l\u00e2u d\u00e0i v\u1edbi trung t\u00e2m</a></p>')

jp = {"@context": "https://schema.org", "@type": "JobPosting",
      "title": "Ng\u01b0\u1eddi gi\u00fap vi\u1ec7c \u0103n \u1edf l\u1ea1i n\u1ea5u c\u01a1m cho 2 \u00f4ng b\u00e0",
      "description": "<p>Gia \u0111\u00ecnh c\u1ea7n m\u1ed9t c\u00f4 gi\u00fap vi\u1ec7c <b>\u0103n \u1edf l\u1ea1i</b> n\u1ea5u c\u01a1m cho 2 \u00f4ng b\u00e0 c\u00f2n kh\u1ecfe m\u1ea1nh. \u00d4ng b\u00e0 t\u1ef1 sinh ho\u1ea1t \u0111\u01b0\u1ee3c, kh\u00f4ng ph\u1ea3i ch\u0103m s\u00f3c y t\u1ebf hay h\u1ed7 tr\u1ee3 \u0111i l\u1ea1i.</p><p>Y\u00eau c\u1ea7u: N\u1eef, \u0111\u1ed9 tu\u1ed5i 5x \u2013 6x; n\u1ea5u \u0103n \u0111\u01b0\u1ee3c, s\u1ea1ch s\u1ebd, th\u1eadt th\u00e0; \u1edf l\u1ea1i \u0111\u01b0\u1ee3c t\u1ea1i nh\u00e0 ch\u1ee7; l\u00fd l\u1ecbch r\u00f5 r\u00e0ng, c\u00f3 gi\u1ea5y t\u1edd tu\u1ef3 th\u00e2n.</p>",
      "datePosted": "2026-12-28", "validThrough": "2027-01-27T23:59:59+07:00",
      "employmentType": "FULL_TIME", "directApply": True,
      "hiringOrganization": {"@type": "Organization", "name": "Trung t\u00e2m gi\u00fap vi\u1ec7c Di\u00ean H\u1ed3ng",
                             "sameAs": SITE, "logo": SITE + "/img/logo.png"},
      "jobLocation": {"@type": "Place", "address": {"@type": "PostalAddress",
                      "addressLocality": "H\u00e0 \u0110\u00f4ng", "addressRegion": "H\u00e0 N\u1ed9i", "addressCountry": "VN"}},
      "baseSalary": {"@type": "MonetaryAmount", "currency": "VND",
                     "value": {"@type": "QuantitativeValue", "minValue": 8000000, "maxValue": 9000000, "unitText": "MONTH"}},
      "industry": "Gi\u00fap vi\u1ec7c gia \u0111\u00ecnh"}


def bc(items):
    return {"@context": "https://schema.org", "@type": "BreadcrumbList",
            "itemListElement": [{"@type": "ListItem", "position": k + 1, "name": n, "item": u}
                                for k, (n, u) in enumerate(items)]}


dung_trang(P_TIN, 'Tuy\u1ec3n ng\u01b0\u1eddi n\u1ea5u c\u01a1m \u0103n \u1edf l\u1ea1i H\u00e0 \u0110\u00f4ng \u2013 8\u20139 tri\u1ec7u', MOTA_T, body_tin,
           [jp, bc([('Trang ch\u1ee7', SITE + '/'),
                    ('Tuy\u1ec3n d\u1ee5ng', SITE + '/tuyen-dung/tuyen-nguoi-giup-viec.html'),
                    ('Vi\u1ec7c \u0111ang c\u1ea7n ng\u01b0\u1eddi', SITE + '/' + P_HUB),
                    (TIEUDE, SITE + '/' + P_TIN)])])

card = ('<div class="card"><h2><a href="/%s">%s</a></h2>'
        '<p>\U0001f525 <b>L\u01b0\u01a1ng 8 \u2013 9 tri\u1ec7u/th\u00e1ng</b> \u00b7 \u0103n \u1edf l\u1ea1i \u00b7 H\u00e0 \u0110\u00f4ng, H\u00e0 N\u1ed9i \u00b7 \u0111\u1ed9 tu\u1ed5i 5x \u2013 6x</p>'
        '<p>\u0102n \u1edf l\u1ea1i, n\u1ea5u c\u01a1m cho 2 \u00f4ng b\u00e0 c\u00f2n kh\u1ecfe m\u1ea1nh, kh\u00f4ng ph\u1ea3i ch\u0103m s\u00f3c y t\u1ebf.</p>'
        '<a class="more" href="/%s">Xem chi ti\u1ebft v\u00e0 \u0111\u0103ng k\u00fd \u2192</a></div>' % (P_TIN, html.escape(TIEUDE), P_TIN))
body_hub = (
 '<div class="crumb"><a href="/">Trang ch\u1ee7</a> \u203a <a href="/tuyen-dung/tuyen-nguoi-giup-viec.html">Tuy\u1ec3n d\u1ee5ng</a> \u203a Vi\u1ec7c \u0111ang c\u1ea7n ng\u01b0\u1eddi</div>'
 '<h1>Vi\u1ec7c \u0111ang c\u1ea7n ng\u01b0\u1eddi \u2013 tuy\u1ec3n g\u1ea5p</h1>'
 '<p>\u0110\u00e2y l\u00e0 nh\u1eefng gia \u0111\u00ecnh \u0111ang c\u1ea7n ng\u01b0\u1eddi <b>ngay l\u00fac n\u00e0y</b>. Th\u1ea5y vi\u1ec7c h\u1ee3p th\u00ec g\u1ecdi '
 '<a href="tel:' + TEL + '">0343 958 091</a>, trung t\u00e2m s\u1eafp x\u1ebfp g\u1eb7p gia \u0111\u00ecnh s\u1edbm nh\u1ea5t.</p>'
 '<div class="cta">\U0001f449 Ch\u01b0a th\u1ea5y vi\u1ec7c h\u1ee3p? C\u1ee9 <a href="/tuyen-dung/tuyen-nguoi-giup-viec.html">\u0111\u0103ng k\u00fd v\u1edbi trung t\u00e2m</a> \u2014 '
 'nh\u00e0 c\u1ea7n ng\u01b0\u1eddi m\u1edbi m\u1ed7i ng\u00e0y, c\u00f3 vi\u1ec7c h\u1ee3p l\u00e0 trung t\u00e2m g\u1ecdi.</div>'
 '<div class="grid">' + card + '</div>'
 '<h2 id="dangky">Ch\u01b0a c\u00f3 vi\u1ec7c h\u1ee3p? \u0110\u1ec3 l\u1ea1i th\u00f4ng tin</h2>'
 '<p>Trung t\u00e2m nh\u1eadn ng\u01b0\u1eddi li\u00ean t\u1ee5c, kh\u00f4ng gi\u1edbi h\u1ea1n s\u1ed1 l\u01b0\u1ee3ng. C\u00f3 vi\u1ec7c h\u1ee3p l\u00e0 g\u1ecdi ngay.</p>'
 + form_lao_dong('Vi\u1ec7c \u0111ang c\u1ea7n ng\u01b0\u1eddi', SITE + '/' + P_HUB) +
 '<p style="margin-top:22px"><a href="/tuyen-dung/tuyen-nguoi-giup-viec.html">\u2190 Quy\u1ec1n l\u1ee3i, y\u00eau c\u1ea7u v\u00e0 c\u00e1ch \u1ee9ng tuy\u1ec3n</a></p>')
dung_trang(P_HUB, 'Vi\u1ec7c Gi\u00fap Vi\u1ec7c \u0110ang C\u1ea7n Ng\u01b0\u1eddi G\u1ea5p T\u1ea1i H\u00e0 N\u1ed9i | Di\u00ean H\u1ed3ng',
           'Danh s\u00e1ch vi\u1ec7c gi\u00fap vi\u1ec7c, n\u1ea5u c\u01a1m, ch\u0103m ng\u01b0\u1eddi gi\u00e0 \u0111ang c\u1ea7n ng\u01b0\u1eddi ngay t\u1ea1i H\u00e0 N\u1ed9i. '
           'L\u01b0\u01a1ng r\u00f5 r\u00e0ng, h\u1ee3p \u0111\u1ed3ng 3 b\u00ean. G\u1ecdi 0343 958 091.',
           body_hub, [bc([('Trang ch\u1ee7', SITE + '/'),
                          ('Tuy\u1ec3n d\u1ee5ng', SITE + '/tuyen-dung/tuyen-nguoi-giup-viec.html'),
                          ('Vi\u1ec7c \u0111ang c\u1ea7n ng\u01b0\u1eddi', SITE + '/' + P_HUB)])])
print('  dung', P_TIN)
print('  dung', P_HUB)

# ---------- 7) Noi tu trang tuyen dung sang trang tin ----------
s = open(TD, encoding='utf-8').read()
if 'viec-dang-tuyen' not in s:
    BOX = ('<div class="cta" style="background:#ffe9e9;border-left:5px solid #e53935">'
           '\U0001f525 <b>\u0110ang c\u00f3 gia \u0111\u00ecnh c\u1ea7n ng\u01b0\u1eddi ngay.</b> '
           '<a href="/tuyen-dung/viec-dang-tuyen.html">Xem vi\u1ec7c \u0111ang c\u1ea7n ng\u01b0\u1eddi \u2192</a></div>')
    m = re.search(r'</h1>', s)
    k = s.find('</p>', m.end())
    s = s[:k + 4] + BOX + s[k + 4:]
    open(TD, 'w', encoding='utf-8').write(s); doi += 1
    print('  noi tu trang tuyen dung')

# ---------- 8) Sitemap phu ----------
sm = 'sitemap-bo-sung.xml'
if os.path.exists(sm):
    x = open(sm, encoding='utf-8').read(); add = ''
    for u, pr in [(P_HUB, '0.8'), (P_TIN, '0.7')]:
        if u not in x:
            add += ('\n  <url><loc>%s/%s</loc><lastmod>2026-12-28</lastmod>'
                    '<changefreq>weekly</changefreq><priority>%s</priority></url>' % (SITE, u, pr))
    if add:
        open(sm, 'w', encoding='utf-8').write(x.replace('\n</urlset>', add + '\n</urlset>')); doi += 1
        print('  them URL vao sitemap phu')

# ---------- 9) Kiem tra ----------
loi = 0
ALL = glob.glob('*.html') + glob.glob('*/*.html') + glob.glob('*/*/*.html')
for f in ALL:
    s = open(f, encoding='utf-8').read()
    for u in set(re.findall(r'href=["\'](/[a-zA-Z0-9._/-]*\.html)', s)):
        if not os.path.exists(u.lstrip('/')):
            loi += 1; print('  LINK HONG:', f, u)
    if 'images.unsplash.com' in s:
        loi += 1; print('  CON ANH STOCK:', f)
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try: json.loads(m.group(1))
        except Exception: loi += 1; print('  SCHEMA LOI:', f)
    t = re.search(r'<title>(.*?)</title>', s, re.S)
    if t and f not in ('404.html', 'google8986457eb19bc1fb.html') and len(t.group(1).strip()) > 60:
        loi += 1; print('  TIEU DE QUA DAI (%d):' % len(t.group(1).strip()), f)
print('\n  da sua %d cho, %d loi con lai' % (doi, loi))
sys.exit(1 if loi else 0)
