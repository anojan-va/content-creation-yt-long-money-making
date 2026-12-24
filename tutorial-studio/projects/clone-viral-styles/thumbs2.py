"""Video 5, bolder thumbnails C/D/E (1280x720): dark or saturated grounds, <= 4 big words, one huge subject.
Subjects are 2x stills of our own Short (whatif-3d-studio render.mjs --stills ... --scale 2 -> build/hi/).
python3 thumbs2.py -> out/thumb_C.png, thumb_D.png, thumb_E.png (+ _small)"""
import pathlib
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
P = pathlib.Path(__file__).parent
FD = P.parents[1] / "shotlab/public/cv"
W, H = 1280, 720
NAVY, INK, BLUE, PINK, YEL, RED, GREEN, WHITE = (16, 20, 52), (20, 19, 28), (46, 91, 234), (255, 77, 157), (255, 214, 0), (240, 40, 50), (40, 200, 110), (255, 255, 255)

def DISP(s, wt=b"ExtraBold"):
    f = ImageFont.truetype(str(FD / "Bricolage.ttf"), s); f.set_variation_by_name(wt); return f

def hi(name, box, size):
    im = Image.open(P / f"build/hi/{name}").convert("RGB").crop(box).resize(size, Image.LANCZOS)
    im = ImageEnhance.Color(im).enhance(1.35); im = ImageEnhance.Contrast(im).enhance(1.15)
    return ImageEnhance.Sharpness(im).enhance(1.3)

def radial(col_in, col_out, cx=0.5, cy=0.5):
    g = Image.radial_gradient("L").resize((int(W * 1.6), int(W * 1.6)))
    g = g.crop((int(W * 0.8 - cx * W), int(W * 0.8 - cy * H), int(W * 0.8 - cx * W) + W, int(W * 0.8 - cy * H) + H))
    return Image.composite(Image.new("RGB", (W, H), col_out), Image.new("RGB", (W, H), col_in), g)

def big(im, xy, text, size, fill, stroke=INK, sw=10, shadow=(0, 0, 0), off=10, anchor="la", angle=0):
    """fat outlined title with a hard drop shadow; optional rotation"""
    f = DISP(size); d0 = ImageDraw.Draw(im)
    b = d0.textbbox((0, 0), text, font=f, stroke_width=sw, anchor=anchor)
    pad = sw + off + 20; w, h = b[2] - b[0] + pad * 2, b[3] - b[1] + pad * 2
    L = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(L); o = (pad - b[0], pad - b[1])
    d.text((o[0] + off, o[1] + off), text, font=f, fill=shadow + (200,), stroke_width=sw, stroke_fill=shadow + (200,), anchor=anchor)
    d.text(o, text, font=f, fill=fill, stroke_width=sw, stroke_fill=stroke, anchor=anchor)
    if angle: L = L.rotate(angle, expand=True, resample=Image.BICUBIC)
    im.paste(L, (xy[0] - pad, xy[1] - pad), L)
    return (xy[0], xy[1], xy[0] + b[2] - b[0], xy[1] + b[3] - b[1])

def panel(im, pic, xy, angle=0, border=12, col=WHITE, glow=None):
    w, h = pic.size; L = Image.new("RGBA", (w + border * 2, h + border * 2), col + (255,))
    m = Image.new("L", (w + border * 2, h + border * 2), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, w + border * 2 - 1, h + border * 2 - 1), 30, fill=255)
    L.paste(pic, (border, border)); L.putalpha(m)
    if angle: L = L.rotate(angle, expand=True, resample=Image.BICUBIC)
    if glow:
        g = Image.new("RGBA", (L.width + 120, L.height + 120), (0, 0, 0, 0)); g.paste(Image.new("RGBA", L.size, glow + (255,)), (60, 60), L.split()[3])
        g = g.filter(ImageFilter.GaussianBlur(36)); im.paste(g, (xy[0] - 60, xy[1] - 60), g)
    sh = Image.new("RGBA", L.size, (0, 0, 0, 170)); im.paste(sh, (xy[0] + 16, xy[1] + 18), Image.composite(sh, Image.new("RGBA", L.size), L.split()[3]).split()[3])
    im.paste(L, xy, L)

def badge(im, x, y, size=34):
    d = ImageDraw.Draw(im); f = DISP(size)
    for s, bg, fg in (("Claude", WHITE, INK), ("FREE", YEL, INK)):
        b = d.textbbox((0, 0), s, font=f); w, h = b[2] - b[0] + 40, b[3] - b[1] + 24
        d.rounded_rectangle((x + 5, y + 6, x + w + 5, y + h + 6), 12, fill=(0, 0, 0))
        d.rounded_rectangle((x, y, x + w, y + h), 12, fill=bg, outline=INK, width=4); d.text((x + 20, y + 12 - b[1]), s, font=f, fill=fg); x += w + 14

def mark(im, cxy, r, ok):
    """round tick / cross sticker"""
    d = ImageDraw.Draw(im); x, y = cxy
    d.ellipse((x - r + 6, y - r + 8, x + r + 6, y + r + 8), fill=(0, 0, 0))
    d.ellipse((x - r, y - r, x + r, y + r), fill=GREEN if ok else RED, outline=WHITE, width=8)
    k = r * 0.45
    if ok: d.line([(x - k, y + 2), (x - k * 0.25, y + k * 0.8), (x + k * 1.05, y - k * 0.75)], fill=WHITE, width=int(r * 0.26), joint="curve")
    else:
        d.line([(x - k, y - k), (x + k, y + k)], fill=WHITE, width=int(r * 0.26)); d.line([(x - k, y + k), (x + k, y - k)], fill=WHITE, width=int(r * 0.26))

def thumb_C():
    # STEAL THE STYLE: the goat about to steal the plant. One subject, three words, a dark ground
    im = radial((44, 60, 150), NAVY, 0.72, 0.5)
    pic = hi("86.6s_86.60.png", (100, 380, 1440, 1888), (560, 630))
    panel(im, pic, (660, 30), angle=-3, glow=YEL)
    big(im, (54, 60), "STEAL", 168, YEL, angle=0)
    big(im, (54, 245), "THE", 112, WHITE)
    big(im, (54, 375), "STYLE", 168, YEL)
    d = ImageDraw.Draw(im); f = DISP(44, b"Bold")
    d.rounded_rectangle((60, 590, 430, 660), 14, fill=PINK, outline=INK, width=4); d.text((82, 600), "not the video", font=f, fill=WHITE)
    badge(im, 500, 600, 30)
    im.save(P / "out/thumb_C.png"); return im

def thumb_D():
    # COPY x vs CLONE tick: a hard split, red-dim left, bright right
    im = Image.new("RGB", (W, H), NAVY); d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (690, 0), (590, H), (0, H)], fill=(60, 14, 24))
    d.polygon([(690, 0), (W, 0), (W, H), (590, H)], fill=(18, 58, 40))
    d.line([(690, 0), (590, H)], fill=WHITE, width=10)
    # left: the lazy clone, as a dimmed transcript card full of pink (copied) bars
    card = Image.new("RGB", (430, 470), (245, 240, 232)); cd = ImageDraw.Draw(card)
    rows = [(30, 360, 0), (30, 300, 1), (30, 380, 1), (30, 250, 0), (30, 370, 1), (30, 330, 1), (30, 280, 0), (30, 390, 1), (30, 310, 1)]
    for i, (x0, x1, hit) in enumerate(rows):
        y = 40 + i * 46; cd.rounded_rectangle((x0, y, x1, y + 24), 8, fill=(255, 120, 170) if hit else (205, 200, 195))
    card = ImageEnhance.Brightness(card).enhance(0.8)
    panel(im, card, (70, 170), angle=4, col=(200, 60, 80))
    mark(im, (470, 560), 70, False)
    big(im, (60, 30), "COPY", 130, (255, 120, 130), stroke=INK)
    # right: ours, bright
    pic = hi("41.5s_41.50.png", (150, 420, 1300, 1720), (470, 530))
    panel(im, pic, (710, 140), angle=-3, glow=GREEN)
    mark(im, (735, 205), 62, True)
    big(im, (740, 22), "CLONE", 130, WHITE)
    badge(im, 50, 652, 26)
    im.save(P / "out/thumb_D.png"); return im

def thumb_E():
    # yellow ground, the red tomatoes huge, "0% COPIED" as the hook
    im = radial((255, 230, 70), (255, 176, 0), 0.7, 0.45)
    pic = hi("4.6s_4.60.png", (0, 800, 1440, 1925), (700, 547))
    panel(im, pic, (560, 140), angle=3, border=14, col=INK)
    big(im, (50, 50), "ANY", 120, WHITE, stroke=INK)
    big(im, (50, 190), "VIRAL", 150, BLUE, stroke=INK, sw=12)
    big(im, (50, 360), "STYLE", 150, BLUE, stroke=INK, sw=12)
    big(im, (640, 22), "0% COPIED", 100, RED, stroke=WHITE, sw=10, shadow=INK, angle=3)
    badge(im, 56, 600, 32)
    im.save(P / "out/thumb_E.png"); return im

for name, fn in (("C", thumb_C), ("D", thumb_D), ("E", thumb_E)):
    im = fn(); im.resize((320, 180), Image.LANCZOS).save(P / f"out/thumb_{name}_small.png")
print("ok")
