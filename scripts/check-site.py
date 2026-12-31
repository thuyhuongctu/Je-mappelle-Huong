#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""check-site.py — kiểm tra tính toàn vẹn của website tĩnh trước khi đẩy lên.

Ba lỗi từng xảy ra trong repo này đều âm thầm, không có thông báo nào:

1. sw.js liệt kê một tệp không tồn tại trong danh sách CORE. cache.addAll()
   thất bại nguyên khối, nên PWA offline không cài được — mà trang vẫn chạy
   bình thường khi có mạng, nên không ai thấy.
2. sitemap.xml thiếu trang, hoặc được thêm URL bằng tay, trong khi
   scripts/rebuild-sitemap.py ghi đè toàn bộ tệp này từ PAGE_CONF — nên
   thay đổi tay biến mất ở lần chạy workflow kế tiếp. (Chỉ đối chiếu tập
   URL; ngày <lastmod> đổi theo mỗi commit nên không so.)
3. Liên kết nội bộ trỏ tới tệp đã đổi tên, hoặc tới #neo không còn tồn tại.

Cách dùng:
    python3 scripts/check-site.py        # in kết quả, trả mã 1 nếu có lỗi
"""
from __future__ import annotations

import os
import re
import subprocess
import sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Site phục vụ ở gốc tên miền riêng jemappellehuong.com, nên đường dẫn
# tuyệt đối kiểu /blog.html là hợp lệ và quy về gốc repo.
BASE_PATH = '/'
SKIP_SCHEMES = ('http://', 'https://', 'mailto:', 'tel:', 'data:', 'javascript:', '//')
# Thư mục không được GitHub Pages phục vụ như trang thật.
SKIP_DIRS = {'.git', 'node_modules', '__pycache__'}

# Cả hai kiểu nháy đều hợp lệ trong HTML; chỉ bắt nháy kép sẽ bỏ sót liên kết
# và tạo báo động giả về neo không tồn tại.
RE_ID = re.compile(r'''\bid\s*=\s*["\']([^"\']+)["\']''')
RE_HREF = re.compile(r'''\bhref\s*=\s*["\']([^"\']{0,300})["\']''')
RE_JS_HREF = re.compile(r'''location\.href\s*=\s*["\']([^"\']{0,300})["\']''')


def deployed_pages() -> list[str]:
    """Mọi tệp .html được GitHub Pages phục vụ, kể cả trong thư mục con.

    Pages tải lên toàn bộ thư mục gốc, nên trang lồng như
    design-demos/*.html cũng nằm trên site thật và cũng có liên kết nội bộ.
    """
    out = []
    for folder, dirs, files in os.walk(REPO):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS and not d.startswith('.')]
        for f in files:
            if f.endswith('.html') and not f.endswith('.bak'):
                out.append(os.path.relpath(os.path.join(folder, f), REPO))
    return sorted(out)


_ids: dict[str, set[str]] = {}


def ids_of(page: str) -> set[str]:
    """Tập id khai báo trong một trang, dùng để kiểm tra neo #."""
    if page not in _ids:
        html = open(os.path.join(REPO, page), encoding='utf-8').read()
        _ids[page] = set(RE_ID.findall(html))
    return _ids[page]


# Trần dung lượng (chưa nén) của danh sách tải trước trong sw.js; trước 13/12/2026 danh sách nặng 8,6 MB.
CORE_TOI_DA = 3_500_000


def check_service_worker() -> list[str]:
    """Mọi mục trong danh sách CORE của sw.js phải tồn tại trên đĩa.

    cache.addAll() từ chối nguyên khối: chỉ một tệp thiếu là toàn bộ cache
    offline không cài được, trong khi trang vẫn chạy bình thường khi có mạng.
    """
    sw = open(os.path.join(REPO, 'sw.js'), encoding='utf-8').read()
    block = sw[sw.index('const CORE'):sw.index('];', sw.index('const CORE'))]
    errors = []
    count = 0
    nang = 0
    da_thay = set()
    for entry in re.findall(r"'([^']+)'", block):
        # Hai mục trùng nhau cũng làm cache.addAll() từ chối cả danh sách (InvalidStateError):
        # lỗi này đã nằm trên trang từ bản v120 tới v362 mà không ai thấy, vì trang vẫn chạy khi có mạng.
        if entry in da_thay:
            errors.append(f'sw.js: CORE co muc trung nhau — {entry}')
            continue
        da_thay.add(entry)
        if entry == './':
            continue
        count += 1
        if not os.path.exists(os.path.join(REPO, entry)):
            errors.append(f'sw.js: CORE tro toi tep khong ton tai — {entry}')
        else:
            nang += os.path.getsize(os.path.join(REPO, entry))
    # Danh sách này được tải ngầm ở lần ghé đầu và sau mỗi lần nâng số phiên bản, nên giữ nó nhỏ.
    if nang > CORE_TOI_DA:
        errors.append(f'sw.js: CORE nang {nang / 1e6:.2f} MB, vuot muc {CORE_TOI_DA / 1e6:.1f} MB — '
                      'bo tep lon khoi danh sach (tep van duoc luu dem khi trang dung toi)')
    print(f'  sw.js: {count} muc CORE, {nang / 1e6:.2f} MB chua nen' + ('' if errors else ' — tat ca deu ton tai, khong trung'))
    return errors


def check_sitemap() -> list[str]:
    """sitemap.xml phải chứa đúng tập URL mà rebuild-sitemap.py sinh ra.

    Chỉ so sánh *tập URL*, không so sánh cả tệp: trường <lastmod> lấy từ ngày
    commit của từng trang nên đổi theo mỗi lần sửa nội dung, và workflow
    update-sitemap.yml tự sinh lại nó. So cả tệp sẽ khiến một lần sửa lỗi
    chính tả trong songbook.html cũng làm CI đỏ — báo động giả kiểu đó chỉ
    dạy người ta phớt lờ CI.

    Tập URL mới là thứ mã hóa lỗi thật: thêm trang mà quên PAGE_CONF, hoặc
    thêm URL bằng tay vào sitemap.xml (sẽ bị workflow xóa ở lần chạy sau).
    """
    import importlib.util

    sys.dont_write_bytecode = True   # khong de lai scripts/__pycache__

    spec = importlib.util.spec_from_file_location(
        'rebuild_sitemap', os.path.join(REPO, 'scripts', 'rebuild-sitemap.py'))
    if spec is None or spec.loader is None:
        return ['khong nap duoc scripts/rebuild-sitemap.py']
    mod = importlib.util.module_from_spec(spec)
    try:
        spec.loader.exec_module(mod)          # chi nap ham, khong ghi tep nao
        expected_xml = mod.build_xml(mod.scan_blog(), True)
    except Exception as exc:                  # noqa: BLE001
        return [f'rebuild-sitemap.py loi khi sinh sitemap: {exc}']

    loc = re.compile(r'<loc>([^<]+)</loc>')
    expected = set(loc.findall(expected_xml))
    actual = set(loc.findall(open(os.path.join(REPO, 'sitemap.xml'), encoding='utf-8').read()))

    errors = []
    for url in sorted(expected - actual):
        errors.append(f'sitemap.xml: thieu URL ma generator sinh ra — {url} '
                      '(chay "python3 scripts/rebuild-sitemap.py --apply")')
    for url in sorted(actual - expected):
        errors.append(f'sitemap.xml: co URL generator khong sinh — {url} '
                      '(them trang do vao PAGE_CONF trong rebuild-sitemap.py, '
                      'neu khong no se bi xoa o lan chay workflow ke tiep)')
    if not errors:
        print(f'  sitemap.xml: {len(actual)} URL, trung khop voi rebuild-sitemap.py')
    return errors


def check_links() -> list[str]:
    """Mọi liên kết nội bộ và mọi neo # phải giải được.

    Liên kết được phân giải tương đối với trang chứa nó, nên trang trong thư
    mục con cũng được kiểm tra đúng như khi trình duyệt mở nó.
    """
    errors = []
    pages = deployed_pages()
    checked = 0
    for page in pages:
        html = open(os.path.join(REPO, page), encoding='utf-8').read()
        base = os.path.dirname(page)
        hrefs = set(RE_HREF.findall(html)) | set(RE_JS_HREF.findall(html))
        for href in hrefs:
            if href.startswith(SKIP_SCHEMES) or not href:
                continue
            raw, _, frag = href.partition('#')
            # Chuoi truy van khong phai mot phan ten tep: 'a.html?lang=en' van
            # tro toi a.html. Truoc day kiem tra thang ca phan '?...' nen mot
            # lien ket dung van bi bao la khong ton tai.
            raw, _, _q = raw.partition('?')
            if not raw:
                target = page                      # "#neo" tro chinh trang do
            else:
                if raw.startswith('/Je-mappelle-Huong/'):
                    errors.append(f'{page}: con tien to cu /Je-mappelle-Huong/ '
                                  f'(site da o goc ten mien) — {href}')
                    continue
                elif raw.startswith(BASE_PATH):
                    target = raw[len(BASE_PATH):]
                else:
                    target = os.path.normpath(os.path.join(base, raw))
                # "./", "thu-muc/" hay tien to Pages tran tro toi trang chi muc
                # cua thu muc do, khong phai trang hien tai
                if not target or raw.endswith('/') or target in ('.', './'):
                    target = os.path.normpath(os.path.join(target or '.', 'index.html'))
            checked += 1
            if not os.path.exists(os.path.join(REPO, target)):
                errors.append(f'{page}: lien ket toi tep khong ton tai — {href}')
            elif frag and target.endswith('.html') and frag not in ids_of(target):
                errors.append(f'{page}: neo khong ton tai — {href}')
    print(f'  lien ket noi bo: da kiem tra {checked} duong dan tren {len(pages)} trang')
    return errors


def check_trang_chu_dong_bo() -> list[str]:
    """Trang chủ chép tay ba tin mới nhất của tin-tuc.html (03/12/2026). Thêm tin mà
    quên chép lại thì trang chủ đứng yên ở tin cũ mà không ai hay, nên kiểm ở đây.
    04/12/2026: khối «Công bố tiêu biểu» đã bỏ khỏi trang chủ (danh mục ở publications.html)."""
    import re
    errors = []
    def doc(f):
        with open(os.path.join(REPO, f), encoding='utf-8') as fh:
            return fh.read()
    chu, tin = doc('index.html'), doc('tin-tuc.html')
    li_chu = re.findall(r'<li><time.*?</li>', chu.split('<ol class="tinmoi">', 1)[-1].split('</ol>', 1)[0])
    li_tin = re.findall(r'<li><time.*?</li>', tin)[:3]
    if li_chu != li_tin:
        errors.append('index.html: khoi «Tin moi» khac 3 tin dau cua tin-tuc.html — chep lai')
    if not errors:
        print(f'  trang chu: {len(li_chu)} tin moi khop tin-tuc.html')
    return errors


def check_so_dem() -> list[str]:
    """27/12/2026: các ô số ở mục Giảng dạy từng lệch với bảng ngay bên dưới (ghi 20 học liệu trong khi bảng
    liệt kê 24) và với trang Ứng dụng. Mỗi số phải đếm lại được: học phần, học liệu, trò chơi và cảnh 3D theo
    bảng học phần; số ứng dụng trên hai cửa hàng theo trang Ứng dụng."""
    import re
    errors = []
    def doc(f):
        with open(os.path.join(REPO, f), encoding='utf-8') as fh:
            return fh.read()
    chu, ud = doc('index.html'), doc('apps.html')
    muc = {}
    hang = re.findall(r'<tr data-nhom=.*?</tr>', chu, re.S)
    for h in hang:
        ds = re.findall(r'<a class="mat" data-loai="(\w+)" href="([^"]+)"', h)
        ma, tong = re.search(r'gd-ma">([^<]+)', h).group(1), re.search(r'gd-tong">(\d+)', h).group(1)
        if len(ds) != int(tong):
            errors.append(f'index.html: {ma} ghi {tong} hoc lieu, bang liet ke {len(ds)}')
        muc.update({href: loai for loai, href in ds})
    loai = list(muc.values())
    dung = {'học phần': len(hang), 'học liệu mở': len(muc), 'trò chơi mô phỏng': loai.count('game'), 'cảnh 3D': loai.count('ba'),
            'ứng dụng trên CH Play': len(set(re.findall(r'play\.google\.com/store/apps/details\?id=[\w.]+', ud))),
            'ứng dụng trên Microsoft Store': len(set(re.findall(r'apps\.microsoft\.com/detail/\w+', ud)))}
    o = re.findall(r'<b>(\d+)</b>\s*(?:<span>)?<span class="lang-vi">([^<:]+)', chu)
    for nhan, so in dung.items():
        ghi = [int(s) for s, n in o if n.strip() == nhan]
        if not ghi or any(g != so for g in ghi):
            errors.append(f'index.html: o «{nhan}» ghi {ghi}, dem lai duoc {so}')
    # 28/12/2026: hai thẻ cửa hàng – số to và các biểu tượng phải trùng danh sách ở trang Ứng dụng
    dem = {}
    for lop, mau in (('ch-play', r'play\.google\.com/store/apps/details\?id=[\w.]+'), ('ch-ms', r'apps\.microsoft\.com/detail/\w+')):
        m = re.search(r'<div class="ch-the ' + lop + r'">.*?</ul>', chu, re.S)
        the = m.group(0) if m else ''
        co, can = re.findall(mau, the), set(re.findall(mau, ud))
        so = re.search(r'<strong>(\d+)</strong>', the)
        if not so or int(so.group(1)) != len(can) or len(co) != len(can) or set(co) != can:
            errors.append(f'index.html: the {lop} ghi {so and so.group(1)}, co {len(co)} bieu tuong, trang Ung dung co {len(can)}')
        dem[lop] = set(re.findall(r'<a href.*?assets/img/apps/([\w-]+)\.webp', the))
        # 29/12/2026: ứng dụng đã có link tải thì không còn nằm ở ô «chờ duyệt» của cùng thẻ
        cho = set(re.findall(r'<li class="ch-cho">.*?assets/img/apps/([\w-]+)\.webp', the))
        if cho & dem[lop]:
            errors.append(f'index.html: the {lop} vua co link tai vua ghi «chờ duyệt»: {sorted(cho & dem[lop])}')
    chung, tong = len(dem['ch-play'] & dem['ch-ms']), len(dem['ch-play'] | dem['ch-ms'])
    if (tong, chung) != (10, 6) or 'Mười ứng dụng, hai cửa hàng' not in chu or 'Sáu ứng dụng có mặt ở cả hai nơi' not in chu:
        errors.append(f'index.html: khoi hai cua hang co {tong} ung dung, {chung} o ca hai — sua lai cau «Mười ứng dụng», «Sáu ứng dụng»')
    if not errors:
        print('  trang chu: o so khop bang hoc phan va trang Ung dung — ' + ', '.join(f'{v} {k}' for k, v in dung.items()))
    return errors


def check_chan_trang() -> list[str]:
    """29/12/2026: chân trang từng thiếu bốn ứng dụng (AIBIS, CHAM, Le Bureau, Le Domaine) vì danh sách viết tay.
    Ứng dụng nào có nút «Mở bản web» ở trang Ứng dụng thì cột Dự án ở chân trang phải có liên kết tới đó."""
    import re
    with open(os.path.join(REPO, 'apps.html'), encoding='utf-8') as fh:
        web = re.findall(r'<a class="mo-web" href="([^"]+)"', fh.read())
    with open(os.path.join(REPO, 'assets/js/site-chrome.js'), encoding='utf-8') as fh:
        m = re.search(r"t\('Dự án', 'Projects', 'Projets'\).*?class=\"sf-rule\"", fh.read(), re.S)
    cot = m.group(0) if m else ''
    thieu = [u for u in web if f'href="{u}"' not in cot]
    if not web or thieu:
        return [f'assets/js/site-chrome.js: cot Du an o chan trang thieu {thieu or "(khong doc duoc trang Ung dung)"}']
    print(f'  chan trang: du {len(web)} ung dung nhu trang Ung dung')
    return []


def main() -> int:
    """Chạy các phép kiểm tra, in kết quả, trả 0 nếu đạt và 1 nếu có lỗi."""
    print('Kiem tra website tinh:')
    errors = check_service_worker() + check_sitemap() + check_links() + check_trang_chu_dong_bo() + check_so_dem() + check_chan_trang()
    if errors:
        print(f'\nPhat hien {len(errors)} loi:', file=sys.stderr)
        for e in errors:
            print(f'  - {e}', file=sys.stderr)
        return 1
    print('\nTat ca deu dat.')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
