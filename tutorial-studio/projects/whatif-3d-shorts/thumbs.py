"""Video 3 thumbnails (1280x720) from real frames of the showcase reel.  python3 thumbs.py -> out/thumb_A.png, out/thumb_B.png"""
import pathlib, math
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps
P = pathlib.Path(__file__).parent
FD = P.parents[1] / "shotlab/public/wi"
W, H = 1280, 720
HEAD = lambda s: ImageFont.truetype(str(FD / "BigShoulders-Bold.ttf"), s)
UI = lambda s: ImageFont.truetype(str(FD / "InstrumentSans-Bold.ttf"), s)
CY, AM, RED, MINT, INK = (94, 231, 255), (255, 177, 59), (255, 77, 77), (74, 222, 128), (240, 246, 255)
th = P / "assets/thumb"

def space():
    im = Image.new("RGB", (W, H), (5, 10, 20)); d = ImageDraw.Draw(im)
    g = Image.new("L", (W, H), 0); ImageDraw.Draw(g).ellipse((700, -200, 1500, 700), fill=120)
    im.paste((20, 60, 110), (0, 0), g.filter(ImageFilter.GaussianBlur(160)))
    import random; r = random.Random(3)
    for _ in range(140):
        x, y, s = r.randrange(W), r.randrange(H), r.choice([1, 1, 2]); d.ellipse((x, y, x + s, y + s), fill=(200, 215, 255))
    return im

def card(src, w, angle=0, border=CY, crop=None):
    im = Image.open(src).convert("RGB")
    if crop: im = im.crop(crop)
    h = int(w * im.height / im.width); im = im.resize((w, h), Image.LANCZOS)
    pad = 6; c = Image.new("RGBA", (w + 2 * pad, h + 2 * pad), border + (255,)); c.paste(im, (pad, pad))
    m = Image.new("L", c.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, *c.size), 22, fill=255); c.putalpha(m)
    return c.rotate(angle, expand=True, resample=Image.BICUBIC)

def shadow_paste(base, layer, xy, blur=24, off=(0, 18)):
    sh = Image.new("RGBA", layer.size, (0, 0, 0, 0)); sh.putalpha(layer.split()[3].point(lambda a: a * 0.75))
    base.paste((0, 0, 0), (xy[0] + off[0], xy[1] + off[1]), sh.filter(ImageFilter.GaussianBlur(blur)).split()[3])
    base.paste(layer, xy, layer)

def text(d, xy, s, f, fill, stroke=0, sf=(0, 0, 0)):
    d.text(xy, s, font=f, fill=fill, stroke_width=stroke, stroke_fill=sf)

def pill(d, x, y, s, f, bg, fg):
    b = d.textbbox((0, 0), s, font=f); w, h = b[2] - b[0] + 44, b[3] - b[1] + 28
    d.rounded_rectangle((x, y, x + w, y + h), h // 2, fill=bg); d.text((x + 22, y + 14 - b[1]), s, font=f, fill=fg); return x + w

def thumb_A():
    im = space().convert("RGBA")
    for src, x, y, a, b in [("f_8.6.png", 690, 110, 7, CY), ("f_15.5.png", 870, 60, -2, AM), ("f_19.8.png", 1040, 120, -8, CY)]:
        shadow_paste(im, card(th / src, 205, a, b, crop=(0, 100, 1080, 1920)), (x, y))
    d = ImageDraw.Draw(im)
    x = pill(d, 56, 60, "Claude", UI(54), (255, 255, 255), (20, 20, 20)); pill(d, x + 18, 60, "FREE", UI(54), MINT, (0, 0, 0))
    text(d, (52, 170), "VIRAL", HEAD(190), INK, 6)
    text(d, (52, 345), "3D SHORTS", HEAD(150), AM, 6)
    text(d, (58, 520), "NO BLENDER · NO AI VIDEO", UI(38), (170, 190, 220))
    # arrow from text to cards
    d.line([(560, 600), (640, 610), (700, 560)], fill=AM, width=10, joint="curve"); d.polygon([(682, 540), (722, 532), (712, 574)], fill=AM)
    return im.convert("RGB")

def thumb_B():
    im = space().convert("RGBA"); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, W // 2 - 4, H), fill=(28, 8, 12)); d.rectangle((W // 2 + 4, 0, W, H), fill=(6, 22, 18))
    ai = [P / f"assets/gen/ai_earth_{i}.jpg" for i in (1, 2, 3)]
    for i, src in enumerate(ai):
        shadow_paste(im, card(src, 165, [-6, 2, 8][i], RED), (34 + i * 190, 200 + [10, -10, 14][i]))
    for i, (f, cr) in enumerate([("f_8.6.png", (0, 80, 1080, 1980)), ("f_30.5.png", (0, 80, 1080, 1980)), ("f_5.0.png", (0, 80, 1080, 1980))]):
        shadow_paste(im, card(th / f, 165, [-6, 2, 8][i], MINT, crop=(0, 0, 1080, 1920)), (690 + i * 190, 200 + [10, -10, 14][i]))
    d = ImageDraw.Draw(im)
    text(d, (40, 34), "AI VIDEO", HEAD(120), RED, 6); text(d, (W // 2 + 36, 34), "CLAUDE", HEAD(120), MINT, 6)
    for i, s in enumerate(["✗", "✗", "✗"]): pass
    text(d, (40, 600), "3 SHOTS = 3 PLANETS", HEAD(66), INK, 5); text(d, (W // 2 + 36, 600), "1 EARTH. EVERY SHOT.", HEAD(66), INK, 5)
    d.ellipse((W // 2 - 62, 300, W // 2 + 62, 424), fill=AM); text(d, (W // 2 - 38, 318), "VS", HEAD(80), (0, 0, 0))
    return im.convert("RGB")

out = P / "out"; out.mkdir(exist_ok=True)
for k, fn in [("A", thumb_A), ("B", thumb_B)]:
    t = fn(); t.save(out / f"thumb_{k}.png"); t.resize((320, 180), Image.LANCZOS).save(out / f"thumb_{k}_small.png")
print("ok")
