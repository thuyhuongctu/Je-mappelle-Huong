"""Vẽ thêm viền xanh (đường giữa thân, hai đường chữ V ở hông) và vòng cổ giày xanh–cam cho tranh Hương phi hành gia
ở cầu Ô Thước, cho giống bộ đồ ở các chặng khác (21/12/2026). Đọc bản -v1, ghi bản -v2, không ghi đè ảnh gốc.
Chạy: /usr/bin/python3 scripts/ve-vien-phi-hanh-gia-cau-o-thuoc.py assets/img/huong-phi-hanh-gia-cau-o-thuoc-v1.webp \
      assets/img/huong-phi-hanh-gia-cau-o-thuoc-v2.webp 615 640   (hai số cuối: hàng trên và hàng dưới của vòng cổ giày).
© 2026 Đỗ Thùy Hương."""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageChops
VAO, RA = sys.argv[1], sys.argv[2]
K = 4  # vẽ ở 4x rồi thu nhỏ cho mịn
goc = Image.open(VAO).convert('RGBA')
W, H = goc.size
alpha = goc.split()[3]

def bez(p0, p1, p2, n=40):
  return [((1-t)**2*p0[0]+2*(1-t)*t*p1[0]+t*t*p2[0], (1-t)**2*p0[1]+2*(1-t)*t*p1[1]+t*t*p2[1]) for t in [i/n for i in range(n+1)]]

DUONG = [
  [(264.5, 323), (264.3, 362), (264, 401)],                 # giữa thân, từ dưới đôi tay xuống đáy
  bez((196, 370), (226, 402), (263, 407)),                  # chữ V bên trái
  bez((332, 370), (303, 402), (266, 407)),                  # chữ V bên phải
]

def net(duong, rong, mau, dx=0, dy=0):
  l = Image.new('RGBA', (W*K, H*K), (0, 0, 0, 0)); d = ImageDraw.Draw(l)
  for pts in duong:
    q = [((x+dx)*K, (y+dy)*K) for x, y in pts]
    d.line(q, fill=mau, width=int(rong*K), joint='curve')
    for x, y in (q[0], q[-1]):
      r = rong*K/2; d.ellipse((x-r, y-r, x+r, y+r), fill=mau)
  return l.resize((W, H), Image.LANCZOS)

lop = Image.new('RGBA', (W, H), (0, 0, 0, 0))
lop.alpha_composite(net(DUONG, 6.4, (28, 22, 54, 150), 0.8, 1.4).filter(ImageFilter.GaussianBlur(1.2)))  # bóng đổ
lop.alpha_composite(net(DUONG, 5.0, (92, 132, 138, 255)))                                              # mép tối
lop.alpha_composite(net(DUONG, 3.6, (124, 166, 161, 255), -0.2, -0.2))                                 # thân dây
lop.alpha_composite(net(DUONG, 1.6, (164, 204, 198, 230), -0.6, -0.7))                                 # điểm sáng

# Vòng cổ giày: phần ống giày tím bẻ cuộn (các hàng từ khi ống giày nở ra) đổi sang màu cam san hô, giữ sáng tối của đất sét
cam = (222, 139, 133)
anh = goc.copy()
px = anh.load()
def doi_cam(x0, x1, y0, y1):
  for y in range(y0, y1):
    for x in range(x0, x1):
      r, g, b, a = px[x, y]
      if a < 200 or not (b > r and b > g): continue   # chỉ đổi điểm tím (không đụng chim, lông vũ)
      L = (0.3*r + 0.59*g + 0.11*b) / 92.0            # độ sáng so với tím trung bình của bộ đồ
      L = max(0.45, min(1.35, L))
      px[x, y] = (min(255, int(cam[0]*L)), min(255, int(cam[1]*L)), min(255, int(cam[2]*L)), a)
TREN, DUOI = int(sys.argv[3]), int(sys.argv[4])
doi_cam(190, 262, TREN, DUOI); doi_cam(272, 345, TREN, DUOI)
# dây xanh ngay trên vòng cam
VONG = [bez((205, TREN-1.5), (230, TREN+1.5), (255, TREN-1.5), 20), bez((284, TREN-1.5), (308, TREN+1.5), (333, TREN-1.5), 20)]
lop.alpha_composite(net(VONG, 5.0, (92, 132, 138, 255)))
lop.alpha_composite(net(VONG, 3.6, (124, 166, 161, 255), -0.2, -0.2))
lop.alpha_composite(net(VONG, 1.6, (164, 204, 198, 230), -0.6, -0.7))

# chỉ giữ nét nằm trên người (alpha đặc), co mép 1 px cho khỏi lem ra nền
mat = alpha.point(lambda v: 255 if v > 220 else 0).filter(ImageFilter.MinFilter(3))
lop.putalpha(ImageChops.multiply(lop.split()[3], mat))
anh.alpha_composite(lop)
anh.save(RA, 'WEBP', quality=92, method=6)
print('ok', RA)
