"""Video 4 thumbnails (1280x720) from real frames of the showcase story.  python3 thumbs.py -> out/thumb_A.png, out/thumb_B.png
Night File look (DM Serif + Special Elite + Caveat, bone paper, rust stamps), unlike video 3's Big Shoulders / cyan."""
import pathlib, random
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
P = pathlib.Path(__file__).parent
FD = P.parents[1] / "shotlab/public/hs"
W, H = 1280, 720
SERIF = lambda s: ImageFont.truetype(str(FD / "DMSerif.ttf"), s)
TYPE = lambda s: ImageFont.truetype(str(FD / "SpecialElite.ttf"), s)
HAND = lambda s: ImageFont.truetype(str(FD / "Caveat.ttf"), s)
SANS = lambda s: ImageFont.truetype(str(FD / "PlexSans.ttf"), s)
BONE, PAPER, RUST, AMBER, INK, MINT = (243, 236, 221), (233, 225, 205), (181, 69, 47), (255, 180, 92), (28, 24, 19), (74, 222, 128)

def still(t, crop=None, gain=1.45):
    im = Image.open(FD / f"sk_{t}.jpg").convert("RGB")
    if crop: im = im.crop(crop)
    im = ImageEnhance.Brightness(im).enhance(gain); return ImageEnhance.Contrast(im).enhance(1.15)

def shadow_paste(base, layer, xy, blur=18, off=(0, 14)):
    sh = Image.new("RGBA", layer.size, (0, 0, 0, 0)); sh.putalpha(layer.split()[3].point(lambda a: a * 0.8))
    base.paste((0, 0, 0), (xy[0] + off[0], xy[1] + off[1]), sh.filter(ImageFilter.GaussianBlur(blur)).split()[3])
    base.paste(layer, xy, layer)

def stamp(base, text, xy, size, angle, col=RUST):
    f = TYPE(size); b = ImageDraw.Draw(base).textbbox((0, 0), text, font=f)
    w, h = b[2] - b[0] + 50, b[3] - b[1] + 40
    L = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    d.rounded_rectangle((3, 3, w - 3, h - 3), 10, outline=col + (255,), width=7); d.text((25, 20 - b[1]), text, font=f, fill=col + (255,))
    L = L.rotate(angle, expand=True, resample=Image.BICUBIC); base.paste(L, (xy[0] - L.width // 2, xy[1] - L.height // 2), L)

def pill(d, x, y, s, f, bg, fg):
    b = d.textbbox((0, 0), s, font=f); w, h = b[2] - b[0] + 40, b[3] - b[1] + 26
    d.rounded_rectangle((x, y, x + w, y + h), 12, fill=bg); d.text((x + 20, y + 13 - b[1]), s, font=f, fill=fg); return x + w

def thumb_A():
    # the hero: the real story frame (him on the floor, the closet that never quite shuts), text on the dark side
    bg = still("54.8", crop=(560, 60, 1920, 825), gain=1.6).resize((W, int(W * 765 / 1360)))
    im = Image.new("RGB", (W, H), (8, 9, 20)); im.paste(bg, (0, 0))
    grad = Image.linear_gradient("L").rotate(90).resize((W, H)); g2 = grad.point(lambda v: max(0, min(255, int((v - 60) * 1.9))))
    im.paste((6, 6, 14), (0, 0), g2.transpose(Image.FLIP_LEFT_RIGHT).point(lambda v: int(v * 0.0)) )
    shade = Image.new("L", (W, H), 0); ImageDraw.Draw(shade).rectangle((0, 0, 620, H), fill=235)
    im.paste((7, 7, 15), (0, 0), shade.filter(ImageFilter.GaussianBlur(120)))
    im = im.convert("RGBA"); d = ImageDraw.Draw(im)
    x = pill(d, 54, 52, "Claude", SANS(44), (255, 255, 255), (20, 20, 20)); pill(d, x + 14, 52, "FREE", SANS(44), MINT, (0, 0, 0))
    d.text((48, 150), "HORROR", font=SERIF(176), fill=BONE, stroke_width=4, stroke_fill=(0, 0, 0))
    d.text((52, 330), "STORIES", font=SERIF(132), fill=AMBER, stroke_width=4, stroke_fill=(0, 0, 0))
    d.text((58, 500), "animated by code", font=HAND(64), fill=BONE)
    # handwritten arrow to the closet door
    d.line([(450, 560), (620, 600), (790, 470)], fill=RUST, width=9, joint="curve"); d.polygon([(770, 452), (812, 446), (796, 488)], fill=RUST)
    return im.convert("RGB")

def thumb_B():
    # the case board: four identical "Baby Monitor" stories vs one original frame
    im = Image.new("RGB", (W, H), (20, 17, 14)); d = ImageDraw.Draw(im)
    pool = Image.new("L", (W, H), 0); ImageDraw.Draw(pool).ellipse((-100, -60, 900, 820), fill=90)
    im.paste((70, 58, 44), (0, 0), pool.filter(ImageFilter.GaussianBlur(170))); im = im.convert("RGBA")
    r = random.Random(4)
    for i in range(4):
        L = Image.new("RGBA", (230, 300), PAPER + (255,)); dd = ImageDraw.Draw(L)
        dd.text((18, 20), "RUN %d" % (i + 1), font=TYPE(20), fill=(110, 100, 86)); dd.text((18, 50), "The Baby", font=SERIF(40), fill=INK); dd.text((18, 94), "Monitor", font=SERIF(40), fill=INK)
        for k in range(7): dd.line((18, 160 + k * 18, 212, 160 + k * 18), fill=(190, 180, 160), width=3)
        L = L.rotate([-6, 3, -2, 7][i], expand=True, resample=Image.BICUBIC)
        shadow_paste(im, L, (30 + i * 135, 150 + [0, 30, 10, 40][i]))
    stamp(im, "SAME STORY x4", (330, 330), 58, -10)
    pol = Image.new("RGBA", (560, 390), BONE + (255,)); ph = still("12.0", crop=(480, 0, 1440, 1080 - 400), gain=1.35).resize((520, 300)); pol.paste(ph, (20, 20))
    ImageDraw.Draw(pol).text((150, 326), "an original", font=HAND(50), fill=INK)
    pol = pol.rotate(3, expand=True, resample=Image.BICUBIC); shadow_paste(im, pol, (680, 170))
    d = ImageDraw.Draw(im)
    d.text((40, 24), "STOP UPLOADING THIS", font=SERIF(84), fill=BONE, stroke_width=3, stroke_fill=(0, 0, 0))
    x = pill(d, 700, 600, "Claude", SANS(40), (255, 255, 255), (20, 20, 20)); pill(d, x + 14, 600, "FREE", SANS(40), MINT, (0, 0, 0))
    d.text((60, 620), "do this instead", font=HAND(64), fill=AMBER)
    d.line([(450, 668), (560, 668), (660, 610)], fill=AMBER, width=8, joint="curve"); d.polygon([(640, 592), (684, 596), (664, 632)], fill=AMBER)
    return im.convert("RGB")

out = P / "out"; out.mkdir(exist_ok=True)
for k, fn in [("A", thumb_A), ("B", thumb_B)]:
    t = fn(); t.save(out / f"thumb_{k}.png"); t.resize((320, 180), Image.LANCZOS).save(out / f"thumb_{k}_small.png")
print("ok")
