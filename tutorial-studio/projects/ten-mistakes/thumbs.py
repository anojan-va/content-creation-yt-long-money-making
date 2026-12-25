"""Thumbnails for video 7 (10 mistakes) in the Swiss Audit look. python3 thumbs.py -> out/thumb_A/B/C.png (+ _small)
Nothing important in the bottom-right corner (YouTube's duration badge). Policy wording shown is YouTube's own (25 Dec 2026)."""
import pathlib
from PIL import Image, ImageDraw, ImageFont, ImageFilter
P = pathlib.Path(__file__).parent
FD = P.parents[1] / "shotlab/public/tm"
W, H = 1280, 720
GROUND, INK, RED, GREEN, AMBER, WHITE, PAPER = (227, 230, 225), (17, 18, 20), (229, 38, 43), (14, 159, 102), (240, 165, 0), (250, 250, 247), (255, 255, 255)
TILES = [(62, 111, 176), (46, 140, 122), (122, 79, 176), (181, 138, 46), (90, 110, 126), (168, 80, 90)]

def disp(s, wt=900, wd=125):
    f = ImageFont.truetype(str(FD / "Archivo.ttf"), s); f.set_variation_by_axes([wt, wd]); return f
def mono(s, wt=700):
    f = ImageFont.truetype(str(FD / "RedHatMono.ttf"), s)
    try: f.set_variation_by_axes([wt])
    except Exception: pass
    return f
def ground(dark=False):
    im = Image.new("RGB", (W, H), INK if dark else GROUND); d = ImageDraw.Draw(im)
    ln = (32, 34, 37) if dark else (214, 218, 212)
    for x in range(0, W, 107): d.line((x, 0, x, H), fill=ln, width=1)
    for y in range(0, H, 60): d.line((0, y, W, y), fill=ln, width=1)
    return im
def shadow_paste(im, c, xy, blur=14, off=(0, 14), alpha=90):
    sh = Image.new("RGBA", im.size, 0); m = Image.new("RGBA", c.size, (0, 0, 0, alpha)); m.putalpha(Image.eval(c.split()[3], lambda v: min(v, alpha)))
    sh.paste(m, (xy[0] + off[0], xy[1] + off[1]), m); sh = sh.filter(ImageFilter.GaussianBlur(blur))
    im.paste(sh, (0, 0), sh); im.paste(c, xy, c)
def rot(c, ang): return c.rotate(ang, resample=Image.BICUBIC, expand=True)
def tag(text, f, bg, fg, pad=(26, 14)):
    b = ImageDraw.Draw(Image.new("RGB", (10, 10))).textbbox((0, 0), text, font=f)
    c = Image.new("RGBA", (b[2] - b[0] + 2 * pad[0], b[3] - b[1] + 2 * pad[1]), bg + (255,))
    ImageDraw.Draw(c).text((pad[0] - b[0], pad[1] - b[1]), text, font=f, fill=fg); return c
def tile(col, w, red=False):
    h = int(w * 9 / 16); c = Image.new("RGBA", (w, h), (RED if red else col) + (255,)); d = ImageDraw.Draw(c)
    if red:
        d.text((w // 2, h // 2), "$", font=disp(int(w * 0.32)), fill=WHITE, anchor="mm")
        d.line((w * 0.3, h * 0.78, w * 0.7, h * 0.22), fill=WHITE, width=max(4, w // 30))
    else: d.polygon([(w * 0.42, h * 0.3), (w * 0.42, h * 0.7), (w * 0.62, h * 0.5)], fill=(255, 255, 255, 200))
    return c
def ring(im, box, col=RED, wd=10):
    d = ImageDraw.Draw(im)
    for k in range(wd): d.ellipse((box[0] - k * 0.5, box[1] - k * 0.5, box[2] + k * 0.5, box[3] + k * 0.5), outline=col)
def save(im, name):
    out = P / "out"; out.mkdir(exist_ok=True)
    im.convert("RGB").save(out / f"{name}.png"); im.convert("RGB").resize((320, 180), Image.LANCZOS).save(out / f"{name}_small.png")

def thumb_A():  # 10 MISTAKES that get you DEMONETIZED: a channel grid gone red, stamp across it
    im = ground(); d = ImageDraw.Draw(im)
    for i in range(12):
        r, c = divmod(i, 4); w = 150
        shadow_paste(im, tile(TILES[i % 6], w, red=i not in (0, 5)), (650 + c * 158, 60 + r * 100), blur=6, off=(0, 6), alpha=60)
    st = rot(tag("DEMONETIZED", disp(62, 900, 108), RED, WHITE, (26, 14)), 7)
    shadow_paste(im, st, (660, 150))
    d.text((52, 70), "10", font=disp(300, 900), fill=RED)
    d.text((56, 380), "MISTAKES", font=disp(96, 900), fill=INK)
    d.rectangle((56, 510, 590, 590), fill=INK); d.text((76, 525), "+ THE FIX FOR EACH", font=mono(40), fill=WHITE)
    save(im, "thumb_A")
def thumb_B():  # YouTube's own line, circled: "will not be allowed to monetize" (AI personas)
    im = ground(); d = ImageDraw.Draw(im)
    pol = Image.open(FD / "pol_personas.png").convert("RGBA")
    pol = pol.crop((0, 0, 1020, 420)).resize((760, 313), Image.LANCZOS)
    head = Image.new("RGBA", (760, 40), INK + (255,)); ImageDraw.Draw(head).text((16, 9), "YOUTUBE HELP · MONETIZATION POLICIES", font=mono(20), fill=WHITE)
    slip = Image.new("RGBA", (760, 353), 0); slip.paste(head, (0, 0)); slip.paste(pol, (0, 40))
    # red pen band on the last lines ("will not be allowed to monetize")
    ov = Image.new("RGBA", slip.size, 0); sd = ImageDraw.Draw(ov)
    for y0, y1, x1 in [(285, 317, 952), (333, 365, 925), (381, 406, 618)]:
        k = 760 / 1020; sd.rectangle((40 * k, 40 + y0 * k - 3, x1 * k + 4, 40 + y1 * k + 3), fill=(229, 38, 43, 46)); sd.line((40 * k, 40 + y1 * k + 4, x1 * k + 4, 40 + y1 * k + 4), fill=RED, width=5)
    slip = Image.alpha_composite(slip, ov).resize((640, 297), Image.LANCZOS)
    shadow_paste(im, rot(slip, 2), (610, 60))
    d.text((48, 52), "AI", font=disp(170, 900), fill=RED)
    d.text((48, 232), "\"EXPERTS\"", font=disp(74, 900, 112), fill=INK)
    d.text((48, 352), "WON'T GET", font=disp(70, 900, 112), fill=INK)
    d.text((48, 432), "PAID", font=disp(110, 900), fill=RED)
    d.rectangle((48, 590, 520, 660), fill=INK); d.text((66, 603), "MISTAKE #7 OF 10", font=mono(38), fill=WHITE)
    save(im, "thumb_B")
def thumb_C():  # ONE MISTAKE -> WHOLE CHANNEL: damage ladder on ink
    im = ground(dark=True); d = ImageDraw.Draw(im)
    for i in range(10):
        r = i / 9; col = (int(240 + (229 - 240) * r), int(165 + (38 - 165) * r), int(0 + 43 * r))
        h = 60 + i * 34; x = 640 + i * 58
        d.rectangle((x, 560 - h, x + 46, 560), fill=col)
    d.text((640, 580), "ONE VIDEO", font=mono(26), fill=(170, 175, 171))
    d.text((1208, 100), "WHOLE\nCHANNEL", font=mono(28), fill=RED, anchor="ra", align="right")
    d.text((50, 70), "ONE", font=disp(150, 900), fill=WHITE)
    d.text((50, 230), "MISTAKE", font=disp(110, 900), fill=WHITE)
    d.text((50, 380), "CAN COST", font=disp(64, 900, 112), fill=(170, 175, 171))
    d.text((50, 455), "IT ALL", font=disp(130, 900), fill=RED)
    save(im, "thumb_C")

if __name__ == "__main__":
    thumb_A(); thumb_B(); thumb_C()
