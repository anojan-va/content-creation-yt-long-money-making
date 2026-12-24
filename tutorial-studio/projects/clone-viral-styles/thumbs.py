"""Video 5 thumbnails (1280x720), only from frames of our own Short (assets/short.mp4 -> build/tf/f_<t>.png).
python3 thumbs.py -> out/thumb_A.png, out/thumb_B.png (+ _small previews)
Riso Press look (Bricolage + Fragment Mono, warm paper, pink/blue misregistered ink), unlike videos 1-4."""
import json, pathlib, random
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
P = pathlib.Path(__file__).parent
FD = P.parents[1] / "shotlab/public/cv"
W, H = 1280, 720
PAPER, INK, BLUE, PINK, YEL = (243, 238, 227), (30, 29, 38), (46, 91, 234), (255, 77, 157), (255, 212, 71)

def DISP(s, wt=b"ExtraBold"):
    f = ImageFont.truetype(str(FD / "Bricolage.ttf"), s); f.set_variation_by_name(wt); return f
MONO = lambda s: ImageFont.truetype(str(FD / "FragmentMono.ttf"), s)

def paper(col=PAPER):
    im = Image.new("RGB", (W, H), col); rnd = random.Random(5); d = ImageDraw.Draw(im)
    for _ in range(9000):  # paper tooth
        x, y = rnd.randrange(W), rnd.randrange(H); v = rnd.randrange(-14, 6)
        c = tuple(max(0, min(255, ch + v)) for ch in col); d.point((x, y), fill=c)
    return im

def ink_text(im, xy, text, f, col, mis=(7, 5), shadow=PINK):
    """riso: a misregistered second colour under the main one"""
    d = ImageDraw.Draw(im)
    if shadow: d.text((xy[0] + mis[0], xy[1] + mis[1]), text, font=f, fill=shadow)
    d.text(xy, text, font=f, fill=col)
    return d.textbbox(xy, text, font=f)

def phone(frame, w, border, label=None, crop_y=0.08):
    im = Image.open(frame).convert("RGB"); im = ImageEnhance.Contrast(im).enhance(1.08); im = ImageEnhance.Color(im).enhance(1.12)
    h = int(w * 16 / 9); s = w / im.width
    im = im.resize((w, int(im.height * s)), Image.LANCZOS)
    oy = int((im.height - h) * crop_y) if im.height > h else 0
    im = im.crop((0, oy, w, oy + h))
    pad = 12; L = Image.new("RGBA", (w + pad * 2, h + pad * 2), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    d.rounded_rectangle((0, 0, w + pad * 2 - 1, h + pad * 2 - 1), 34, fill=border + (255,))
    m = Image.new("L", (w, h), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), 24, fill=255)
    L.paste(im, (pad, pad), m)
    return L

def paste_shadow(base, L, xy, col=INK, off=(14, 16)):
    sh = Image.new("RGBA", L.size, col + (255,)); base.paste(sh, (xy[0] + off[0], xy[1] + off[1]), L.split()[3])
    base.paste(L, xy, L)

def stamp(base, text, cxy, size, angle, col):
    f = DISP(size); d0 = ImageDraw.Draw(base); b = d0.textbbox((0, 0), text, font=f)
    w, h = b[2] - b[0] + 56, b[3] - b[1] + 40
    L = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    d.rounded_rectangle((3, 3, w - 3, h - 3), 12, fill=PAPER + (255,), outline=col + (255,), width=8)
    d.text((28, 20 - b[1]), text, font=f, fill=col + (255,))
    L = L.rotate(angle, expand=True, resample=Image.BICUBIC); base.paste(L, (cxy[0] - L.width // 2, cxy[1] - L.height // 2), L)

def chip(d, x, y, s, f, bg, fg, padx=18, pady=10):
    b = d.textbbox((0, 0), s, font=f); w, h = b[2] - b[0] + padx * 2, b[3] - b[1] + pady * 2
    d.rounded_rectangle((x, y, x + w, y + h), 10, fill=bg); d.text((x + padx, y + pady - b[1]), s, font=f, fill=fg); return x + w

def claude_free(im, x, y, size=40):
    d = ImageDraw.Draw(im); f = DISP(size)
    x2 = chip(d, x, y, "Claude", f, INK, PAPER, 22, 12)
    chip(d, x2 + 12, y, "FREE", f, YEL, INK, 22, 12)

def thumb_A():
    # left: the words. right: their style (an empty pink phone: we never show their footage) -> our Short (blue)
    im = paper(); d = ImageDraw.Draw(im)
    big = DISP(118)
    ink_text(im, (58, 70), "CLONE", big, INK)
    ink_text(im, (58, 190), "ANY VIRAL", big, BLUE, shadow=PINK)
    ink_text(im, (58, 310), "STYLE", big, INK)
    claude_free(im, 64, 470)
    d.text((66, 560), "same style · nothing copied", font=MONO(30), fill=(90, 88, 100))
    # ghost phone (theirs): only a pink outline and the word STYLE
    gx, gy, gw = 700, 150, 240; gh = int(gw * 16 / 9)
    G = Image.new("RGBA", (gw + 24, gh + 24), (0, 0, 0, 0)); gd = ImageDraw.Draw(G)
    gd.rounded_rectangle((0, 0, gw + 23, gh + 23), 34, fill=(255, 225, 238, 255), outline=PINK + (255,), width=8)
    for i in range(7):
        yy = 70 + i * 52; gd.rounded_rectangle((40, yy, gw - 16 - (i % 3) * 40, yy + 18), 9, fill=(255, 170, 205, 255))
    G = G.rotate(6, expand=True, resample=Image.BICUBIC); paste_shadow(im, G, (gx, gy), PINK, (10, 12))
    d.text((gx + 20, gy + gh + 52), "their style", font=MONO(26), fill=PINK)
    d.text((960, 44), "our Short", font=MONO(26), fill=BLUE)
    # our phone
    L = phone(P / "build/tf/f_42.png", 290, BLUE, crop_y=0.3)
    L = L.rotate(-4, expand=True, resample=Image.BICUBIC); paste_shadow(im, L, (930, 84), INK)
    stamp(im, "0 COPIED", (1110, 650), 58, 6, PINK)
    im.save(P / "out/thumb_A.png"); return im

def thumb_B():
    # the lazy clone: a real run-1 transcript with its copied phrases in pink, versus our Short's 0
    im = paper((247, 243, 234)); d = ImageDraw.Draw(im)
    D = json.load(open(P.parents[1] / "shotlab/src/custom/cv_data.json"))
    run = D["naive"][0]
    card = Image.new("RGBA", (620, 560), (0, 0, 0, 0)); cd = ImageDraw.Draw(card)
    cd.rounded_rectangle((0, 0, 619, 559), 16, fill=(255, 253, 248, 255), outline=PINK + (255,), width=6)
    f = MONO(27); words = run["text"].split(); words = words[[w.lower() for w in words].index("if"):]; hit = set()
    low = [w.lower().strip(".,!?;:'\"") for w in words]
    for ph in run["runs"]:
        p = ph.lower().split(); n = len(p)
        for i in range(len(low) - n + 1):
            if low[i:i + n] == p: hit.update(range(i, i + n))
    x, y = 34, 80; cd.text((34, 30), "claude · \"clone it\" · run 1", font=MONO(22), fill=(140, 135, 150))
    for i, wd in enumerate(words):
        b = cd.textbbox((0, 0), wd + " ", font=f); ww = b[2] - b[0]
        if x + ww > 590: x = 34; y += 40
        if y > 500: break
        if i in hit: cd.rectangle((x - 3, y - 2, x + ww - 6, y + 32), fill=(255, 196, 222, 255))
        cd.text((x, y), wd, font=f, fill=INK + (255,)); x += ww
    card = card.rotate(-3, expand=True, resample=Image.BICUBIC); paste_shadow(im, card, (40, 120), PINK, (12, 14))
    stamp(im, "1 IN 6 WORDS COPIED", (360, 96), 50, -4, PINK)
    # right: ours
    L = phone(P / "build/tf/f_14.png", 230, BLUE, crop_y=0.35)
    L = L.rotate(4, expand=True, resample=Image.BICUBIC); paste_shadow(im, L, (712, 150), INK)
    big = DISP(150)
    ink_text(im, (1012, 160), "0", big, BLUE, mis=(9, 7))
    d.text((1016, 345), "copied", font=DISP(46, b"Bold"), fill=INK)
    d.text((1016, 395), "phrases", font=DISP(46, b"Bold"), fill=INK)
    d.text((1016, 470), "in our Short", font=MONO(26), fill=(90, 88, 100))
    claude_free(im, 1014, 560, 25)
    im.save(P / "out/thumb_B.png"); return im

for name, fn in [("A", thumb_A), ("B", thumb_B)]:
    im = fn(); im.resize((320, 180), Image.LANCZOS).save(P / f"out/thumb_{name}_small.png")
print("ok")
