#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""rebuild-sitemap.py — tự động tạo lại sitemap.xml từ cấu trúc thực tế của website.

Dùng khi có bài viết blog mới hoặc trang mới, thay vì sửa sitemap.xml thủ công.

Cách dùng:
    python3 scripts/rebuild-sitemap.py                 # chế độ xem trước (không ghi file)
    python3 scripts/rebuild-sitemap.py --apply         # ghi sitemap.xml
    python3 scripts/rebuild-sitemap.py --apply --commit  # ghi file + commit + push

Nguồn dữ liệu:
- blog.html   : dò mọi <article class="post ...">, lấy ngày đăng từ .post-meta
                (định dạng «DD · MM · YYYY») làm lastmod; slug sinh từ tên bài
                Việt ở .post-title.
- các trang tĩnh (cv.html, garden.html, trangvien.html,
                music.html) : ngày sửa đổi của file.
- index.html  : luôn ưu tiên lastmod mới nhất của toàn bộ các trang HTML.

URL dùng tiền tố công khai https://jemappellehuong.com/.
"""
from __future__ import annotations

import argparse
import os
import re
import subprocess
import sys
from datetime import date, datetime

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE_URL = 'https://jemappellehuong.com'

# ---------- đọc cấu trúc bài viết từ blog.html ----------
# Thuoc tinh class KHONG phai thu cuoi cung trong the <article>: bai dau trang
# luon mang them id="main" (moc cua skip-link). Mau cu doi dau '>' ngay sau
# class nen bo sot dung bai moi nhat, va nhanh 'featured -> 0.8' ben duoi vi the
# chua bao gio chay. Nay nhan them thuoc tinh phia sau.
POST_PATTERN = re.compile(
    r'<article class="post[ a-z]*"[^>]*>.*?'
    r'<div class="post-meta">(\d{2}) \u00b7 (\d{2}) \u00b7 (\d{4}) \u00b7 .*?</div>.*?'
    r'<h2 class="post-title">\s*<span class="lang-vi">(.*?)</span>',
    re.S | re.DOTALL,
)


NEO_TRUOC = re.compile(r'<span class="neo" id="([^"]+)"></span>\s*$')


def slugify(text: str) -> str:
    """Tạo slug URL thân thiện từ tiêu đề bài viết tiếng Việt."""
    import html as _html
    t = re.sub(r'\s*<[^>]+>', '', text)  # bỏ thẻ trong lang-vi
    t = _html.unescape(t).strip()  # '&amp;' thành '&' rồi mới bỏ, không thành '-amp-'
    t = t.lower()
    t = t.replace('đ', 'd').replace('Đ', 'd')
    # chuẩn hóa dấu thanh tiếng Việt
    import unicodedata
    t = unicodedata.normalize('NFD', t)
    t = ''.join(ch for ch in t if unicodedata.category(ch) != 'Mn')
    t = re.sub(r'[^a-z0-9]+', '-', t)
    t = t.strip('-')
    return t


def scan_blog() -> list[dict]:
    """Dò mọi bài viết trong blog.html, lấy ngày đăng và slug neo của từng bài."""
    path = os.path.join(REPO, 'blog.html')
    html = open(path, encoding='utf-8').read()
    posts = []
    for m in POST_PATTERN.finditer(html):
        dd, mm, yyyy, title = m.group(1), m.group(2), m.group(3), m.group(4)
        # Bài nào cũng có <span class="neo" id="..."> ngay trước <article>: neo trong
        # sitemap phải là id ấy, nếu không đường dẫn #slug trỏ vào chỗ không có.
        neo = NEO_TRUOC.search(html[max(0, m.start() - 400):m.start()])
        posts.append({
            'url': f'{BASE_URL}/blog.html',
            'lastmod': f'{yyyy}-{mm}-{dd}',
            'title': title.strip(),
            'slug': neo.group(1) if neo else slugify(title),
            'priority': '0.8' if 'featured' in m.group(0) else '0.7',
        })
    return posts


def file_lastmod(filename: str) -> str:
    """Ngày sửa đổi cuối (git log nếu có, ngược lại mtime)."""
    p = os.path.join(REPO, filename)
    if os.path.exists(p):
        try:
            out = subprocess.run(
                ['git', 'log', '-1', '--format=%ad', '--date=short', '--', filename],
                cwd=REPO, capture_output=True, text=True, check=True,
            ).stdout.strip()
            if re.fullmatch(r'\d{4}-\d{2}-\d{2}', out):
                return out
        except Exception:
            pass
    return date.fromtimestamp(os.path.getmtime(p)).isoformat()


# ---------- xây sitemap ----------
PAGE_CONF = [
    # (url_tail, lastmod_override_file, priority, changefreq)
    # lop hoc thuat - trang chu, cong bo, CV
    ('/', 'index.html', '1.0', 'weekly'),
    ('/publications.html', 'publications.html', '0.9', 'monthly'),
    ('/cv.html', 'cv.html', '0.8', 'monthly'),
    ('/blog.html', 'blog.html', '0.9', 'weekly'),
    ('/nghien-cuu.html', 'nghien-cuu.html', '0.8', 'monthly'),
    # lop vuon so
    ('/garden.html', 'garden.html', '0.6', 'monthly'),
    ('/music.html', 'music.html', '0.7', 'monthly'),
    ('/trangvien.html', 'trangvien.html', '0.5', 'monthly'),
    ('/vanphong.html', 'vanphong.html', '0.5', 'monthly'),
    ('/so-luu-niem.html', 'so-luu-niem.html', '0.5', 'monthly'),
    ('/apps.html', 'apps.html', '0.6', 'monthly'),
    ('/journey.html', 'journey.html', '0.5', 'monthly'),
    ('/tram.html', 'tram.html', '0.5', 'monthly'),
    # trang nen theo chuan trang quoc te (03/12/2026)
    ('/tin-tuc.html', 'tin-tuc.html', '0.7', 'weekly'),
    ('/lien-he.html', 'lien-he.html', '0.6', 'yearly'),
    ('/hop-tac.html', 'hop-tac.html', '0.7', 'monthly'),
    ('/chinh-sach-rieng-tu.html', 'chinh-sach-rieng-tu.html', '0.3', 'yearly'),
    ('/tiep-can.html', 'tiep-can.html', '0.3', 'yearly'),
]


def build_xml(posts: list[dict], dry: bool) -> str:
    """Dựng toàn bộ nội dung sitemap.xml từ PAGE_CONF và danh sách bài viết."""
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    # trang tĩnh
    for tail, lm_file, prio, freq in PAGE_CONF:
        lm = file_lastmod(lm_file) if lm_file else date.today().isoformat()
        lines += [
            '  <url>',
            f'    <loc>{BASE_URL}{tail}</loc>',
            f'    <lastmod>{lm}</lastmod>',
            f'    <priority>{prio}</priority>',
            f'    <changefreq>{freq}</changefreq>',
            '  </url>',
        ]
    # URL bài blog — theo cấu trúc neo #slug trên blog.html
    seen = set()
    for p in posts:
        key = (p['url'], p['lastmod'], p['slug'])
        if key in seen:
            continue
        seen.add(key)
        lines += [
            '  <url>',
            f'    <loc>{p["url"]}#{p["slug"]}</loc>',
            f'    <lastmod>{p["lastmod"]}</lastmod>',
            f'    <priority>{p["priority"]}</priority>',
            f'    <changefreq>yearly</changefreq>',
            f'    <!-- {p["title"][:80]} -->',
            '  </url>',
        ]
    lines.append('</urlset>')
    lines.append('')
    return '\n'.join(lines)


def main() -> int:
    """Sinh sitemap, in bản xem trước hoặc ghi đè sitemap.xml khi có --apply."""
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--apply', action='store_true', help='Ghi sitemap.xml thay vì xem trước')
    ap.add_argument('--commit', action='store_true', help='Commit + push sau khi ghi')
    args = ap.parse_args()

    posts = scan_blog()
    if not posts:
        print('LỖI: không dò được bài viết nào trong blog.html — kiểm tra mẫu .post-meta/.post-title.', file=sys.stderr)
        return 1

    xml = build_xml(posts, not args.apply)

    # in thông tin cho cả hai chế độ
    print(f'Đã dò {len(posts)} bài viết trong blog.html')
    for p in posts[:8]:
        print(f'  {p["lastmod"]}  {p["title"][:50]:50s}  #{p["slug"]}')

    out = os.path.join(REPO, 'sitemap.xml')
    if args.apply:
        open(out, 'w', encoding='utf-8').write(xml)
        print(f'Đã ghi {out}')
        if args.commit:
            subprocess.run(['git', 'add', 'sitemap.xml'], cwd=REPO, check=True)
            subprocess.run([
                'git', 'commit', '-m',
                'SEO: cập nhật sitemap.xml tự động từ blog.html (rebuild-sitemap.py)',
            ], cwd=REPO, check=True)
            subprocess.run(['git', 'push', 'origin', 'HEAD'], cwd=REPO, check=True)
            print('Đã commit + push.')
    else:
        print('\n--- Xem trước (chạy --apply để ghi file) ---')
        print(xml)
    return 0


if __name__ == '__main__':
    sys.exit(main())
