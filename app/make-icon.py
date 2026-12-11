# Draws the DC Trip launcher icons into the Android project (run once from app/: python make-icon.py).
# Legacy icons (square and round) for old launchers, plus the adaptive-icon foreground layer;
# the adaptive background colour is res/values/ic_launcher_background.xml.
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

RES = Path(__file__).parent / 'android/app/src/main/res'
NAVY, RED, WHITE = (11, 42, 91, 255), (200, 32, 46, 255), (255, 255, 255, 255)
FONT = 'C:/Windows/Fonts/segoeuib.ttf'
SIZES = {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}


def star(d, cx, cy, r, fill):
    import math
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rr = r if i % 2 == 0 else r * 0.42
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d.polygon(pts, fill=fill)


def mark(d, s, ox=0, oy=0):
    """The mark inside an s x s box at (ox, oy): a star, 'DC', a red bar."""
    star(d, ox + s * 0.5, oy + s * 0.24, s * 0.09, WHITE)
    f = ImageFont.truetype(FONT, int(s * 0.40))
    w = d.textlength('DC', font=f)
    d.text((ox + (s - w) / 2, oy + s * 0.30), 'DC', font=f, fill=WHITE)
    d.rounded_rectangle((ox + s * 0.30, oy + s * 0.78, ox + s * 0.70, oy + s * 0.83), radius=s * 0.02, fill=RED)


for dens, px in SIZES.items():
    big = px * 4  # draw large, shrink for smooth edges
    sq = Image.new('RGBA', (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(sq)
    d.rounded_rectangle((0, 0, big - 1, big - 1), radius=big * 0.18, fill=NAVY)
    mark(d, big)
    sq.resize((px, px), Image.LANCZOS).save(RES / f'mipmap-{dens}/ic_launcher.png')
    rd = Image.new('RGBA', (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(rd)
    d.ellipse((0, 0, big - 1, big - 1), fill=NAVY)
    mark(d, big * 0.9, big * 0.05, big * 0.05)
    rd.resize((px, px), Image.LANCZOS).save(RES / f'mipmap-{dens}/ic_launcher_round.png')
    # adaptive foreground: 108 dp canvas, the mark kept inside the central 66 dp safe zone
    fg_px = int(px * 108 / 48)
    fbig = fg_px * 4
    fg = Image.new('RGBA', (fbig, fbig), (0, 0, 0, 0))
    d = ImageDraw.Draw(fg)
    safe = fbig * 0.60
    mark(d, safe, (fbig - safe) / 2, (fbig - safe) / 2)
    fg.resize((fg_px, fg_px), Image.LANCZOS).save(RES / f'mipmap-{dens}/ic_launcher_foreground.png')

bg = RES / 'values/ic_launcher_background.xml'
bg.write_text(bg.read_text().replace('#FFFFFF', '#0B2A5B'))
print('icons written')
