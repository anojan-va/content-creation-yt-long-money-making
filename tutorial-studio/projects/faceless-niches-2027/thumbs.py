"""Thumbnails for video 6 (7 faceless niches) in the Scout Deck look. python3 thumbs.py -> out/thumb_A/B/C.png (+ _small)
Nothing important in the bottom-right corner (YouTube's duration badge)."""
import math, pathlib
from PIL import Image, ImageDraw, ImageFont, ImageFilter
P = pathlib.Path(__file__).parent
FD = P.parents[1] / "shotlab/public/fn"
W, H = 1280, 720
TABLE, LIME, ORANGE, SKY, CARD, INK, WHITE = (18, 21, 24), (200, 245, 66), (255, 106, 43), (127, 199, 255), (242, 238, 228), (18, 20, 23), (247, 245, 239)
NICHE = [((245, 197, 66), "BUSINESS"), ((232, 128, 74), "HISTORY 3D"), ((229, 72, 77), "RULE HORROR"), ((46, 196, 182), "MAPS"),
         ((139, 124, 246), "SPACE"), ((201, 160, 106), "MYTHOLOGY"), ((91, 141, 239), "SLEEP")]

def disp(s, wt=900):
    f = ImageFont.truetype(str(FD / "Unbounded.ttf"), s); f.set_variation_by_axes([wt]); return f
def mono(s, wt=700):
    f = ImageFont.truetype(str(FD / "MartianMono.ttf"), s)
    try: f.set_variation_by_axes([100, wt])
    except Exception: pass
    return f
def table():
    im = Image.new("RGB", (W, H), TABLE); d = ImageDraw.Draw(im)
    for y in range(0, H, 24):
        for x in range(0, W, 24): d.ellipse((x, y, x + 2, y + 2), fill=(38, 43, 48))
    glow = Image.new("L", (W, H), 0); ImageDraw.Draw(glow).ellipse((W * 0.25, -H * 0.3, W * 1.1, H * 0.9), fill=70)
    glow = glow.filter(ImageFilter.GaussianBlur(160))
    return Image.composite(Image.new("RGB", (W, H), (60, 70, 40)), im, glow)
def text(im, xy, s, f, fill, sw=0, stroke=INK, anchor="la", shadow=True):
    if shadow:
        sh = Image.new("RGBA", im.size, 0); ImageDraw.Draw(sh).text((xy[0] + 6, xy[1] + 8), s, font=f, fill=(0, 0, 0, 170), anchor=anchor, stroke_width=sw, stroke_fill=(0, 0, 0, 170))
        im.paste(sh.filter(ImageFilter.GaussianBlur(6)), (0, 0), sh.filter(ImageFilter.GaussianBlur(6)))
    ImageDraw.Draw(im).text(xy, s, font=f, fill=fill, anchor=anchor, stroke_width=sw, stroke_fill=stroke)
def card(col, label, n, w=200, h=280):
    c = Image.new("RGBA", (w, h), 0); d = ImageDraw.Draw(c)
    d.rounded_rectangle((0, 0, w - 1, h - 1), 20, fill=CARD)
    d.rounded_rectangle((0, 0, w - 1, int(h * 0.36)), 20, fill=col); d.rectangle((0, 30, w - 1, int(h * 0.36)), fill=col)
    d.text((16, 12), f"{n:02d}", font=disp(int(w * 0.24)), fill=INK)
    if w >= 250:
        f = disp(int(w * 0.095), 800); d.text((16, int(h * 0.42)), label, font=f, fill=INK)
    else:
        for k in range(3): d.rounded_rectangle((16, int(h * 0.46) + k * 26, 16 + int((w - 40) * (0.9 - k * 0.22)), int(h * 0.46) + k * 26 + 12), 6, fill=(205, 199, 186))
    return c
def paste_rot(im, c, cx, cy, ang):
    r = c.rotate(ang, resample=Image.BICUBIC, expand=True)
    sh = Image.new("RGBA", r.size, 0); sh.putalpha(r.split()[3].point(lambda a: int(a * 0.6)))
    sh = Image.composite(Image.new("RGBA", r.size, (0, 0, 0, 255)), Image.new("RGBA", r.size, 0), sh).filter(ImageFilter.GaussianBlur(14))
    im.paste(sh, (int(cx - r.width / 2 + 10), int(cy - r.height / 2 + 18)), sh)
    im.paste(r, (int(cx - r.width / 2), int(cy - r.height / 2)), r)
def fan(im, cx, cy, w=190, h=266, spread=11, radius=560):
    for i, (col, lab) in enumerate(NICHE):
        a = (i - 3) * spread; rad = math.radians(a)
        paste_rot(im, card(col, lab, i + 1, w, h), cx + math.sin(rad) * radius, cy - math.cos(rad) * radius + radius, -a)
def sticker(im, cx, cy, r, top, bot, col=LIME, ang=-10):
    s = Image.new("RGBA", (r * 2 + 40, r * 2 + 40), 0); d = ImageDraw.Draw(s)
    d.ellipse((20, 20, 20 + 2 * r, 20 + 2 * r), fill=col)
    d.text((20 + r, 20 + r - r * 0.12), top, font=disp(int(r * 0.44)), fill=INK, anchor="mm")
    d.text((20 + r, 20 + r + r * 0.48), bot, font=mono(int(r * 0.13)), fill=INK, anchor="mm")
    paste_rot(im, s, cx, cy, ang)
def save(im, name):
    out = P / "out"; out.mkdir(exist_ok=True)
    im.convert("RGB").save(out / f"{name}.png"); im.convert("RGB").resize((320, 180), Image.LANCZOS).save(out / f"{name}_small.png")

def thumb_A():  # 7 NICHES / STILL GET PAID / 2027 sticker, card fan right
    im = table().convert("RGBA")
    fan(im, 990, 200, w=150, h=210, spread=8, radius=520)
    text(im, (60, 70), "7", disp(330), LIME, 8)
    text(im, (300, 130), "FACELESS", disp(60), WHITE, 5)
    text(im, (300, 215), "NICHES", disp(60), WHITE, 5)
    text(im, (60, 450), "STILL GET", disp(92), WHITE, 7)
    text(im, (60, 565), "PAID", disp(118), LIME, 8)
    sticker(im, 1000, 470, 96, "2027", "AFTER THE RULES")
    save(im, "thumb_A")
def thumb_B():  # FACELESS ISN'T DEAD (DEAD struck) + 7 cards
    im = table().convert("RGBA")
    fan(im, 1010, 250, w=150, h=210, spread=8, radius=520)
    text(im, (60, 60), "FACELESS", disp(104), WHITE, 8)
    text(im, (60, 200), "ISN'T", disp(120), LIME, 8)
    f = disp(150); text(im, (60, 340), "DEAD", f, (120, 125, 130), 8)
    d = ImageDraw.Draw(im); bw = d.textlength("DEAD", font=f)
    d.line((40, 450, 80 + bw, 395), fill=ORANGE, width=26)
    text(im, (64, 560), "7 NICHES THAT STILL PAY", disp(40, 800), WHITE, 4)
    save(im, "thumb_B")
def thumb_C():  # real number: 252x its normal (RED STEP, Bonnie and Clyde 3D analysis, checked 24 Dec 2026)
    im = table().convert("RGBA"); d = ImageDraw.Draw(im)
    text(im, (60, 60), "THIS FACELESS", disp(64), WHITE, 5)
    text(im, (60, 140), "NICHE DID", disp(64), WHITE, 5)
    text(im, (50, 215), "252×", disp(230), LIME, 9)
    text(im, (60, 475), "ITS NORMAL VIEWS", disp(52, 800), WHITE, 4)
    # bars: normal vs this video (to scale, the normal is a sliver)
    d.rounded_rectangle((60, 570, 66, 610), 3, fill=SKY); d.text((80, 572), "normal", font=mono(26), fill=SKY)
    d.rounded_rectangle((60, 625, 760, 680), 10, fill=LIME); d.text((80, 634), "this video", font=mono(26), fill=INK)
    paste_rot(im, card(NICHE[1][0], "HISTORY 3D", 2, 270, 380), 1000, 300, -8)
    sticker(im, 1160, 110, 80, "1/7", "NICHES", col=ORANGE, ang=12)
    save(im, "thumb_C")
if __name__ == "__main__":
    thumb_A(); thumb_B(); thumb_C(); print("ok")
