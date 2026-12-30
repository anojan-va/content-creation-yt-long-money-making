"""Video 8 thumbnails (1280x720), in the video's own "Recipe Box" look (bottle teal, cream index cards, tangerine, Fraunces + DM Mono + Kalam).
python3 thumbs.py -> out/thumb_A/B/C.png (+ _small). Fonts: build/fonts/*.ttf (converted from shotlab/public/sp/*.woff2 with fontTools).
Bottom-right corner kept clear for YouTube's duration badge."""
import pathlib
from PIL import Image, ImageDraw, ImageFilter, ImageFont
P = pathlib.Path(__file__).parent
FD = P / "build/fonts"
W, H = 1280, 720
TEAL, DEEP, CARD, INK, INK2, TAN, MINT, BERRY = (15, 46, 42), (10, 33, 30), (247, 240, 225), (30, 36, 33), (74, 82, 77), (255, 122, 47), (125, 224, 180), (226, 64, 91)

def SER(s, wt=800, italic=False):
    f = ImageFont.truetype(str(FD / ("FrauncesI.ttf" if italic else "Fraunces.ttf")), s); f.set_variation_by_axes([min(144, s), wt, 100, 1]); return f
MONO = lambda s: ImageFont.truetype(str(FD / "DMMono.ttf"), s)
HAND = lambda s: ImageFont.truetype(str(FD / "Kalam.ttf"), s)

def ground(col=TEAL):
    im = Image.new("RGB", (W, H), col); d = ImageDraw.Draw(im)
    for y in range(0, H, 22):
        for x in range(0, W, 22): d.ellipse((x, y, x + 2, y + 2), fill=tuple(min(255, c + 12) for c in col))
    g = Image.new("L", (W, H), 0); ImageDraw.Draw(g).ellipse((-300, -300, 700, 500), fill=70); g = g.filter(ImageFilter.GaussianBlur(160))
    im.paste((255, 190, 130), (0, 0), g.point(lambda a: a // 3)); return im
def shadow(im, box, r=14, blur=22, off=(0, 16), a=150):
    s = Image.new("L", (W, H), 0); ImageDraw.Draw(s).rounded_rectangle((box[0] + off[0], box[1] + off[1], box[2] + off[0], box[3] + off[1]), r, fill=a)
    im.paste((0, 0, 0), (0, 0), s.filter(ImageFilter.GaussianBlur(blur)))
def card(w, h, n=None, title=None, tab=TAN, ruled=True, fs=40):
    L = Image.new("RGBA", (w, h + 40), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    if n is not None:
        f = SER(28, 800); t = f"No. {n}"; tw = d.textlength(t, font=f)
        d.rounded_rectangle((20, 0, 20 + tw + 30, 56), 10, fill=tab); d.text((35, 8), t, font=f, fill=INK)
    d.rounded_rectangle((0, 40, w, h + 40), 10, fill=CARD)
    if ruled:
        for y in range(40 + 110, h + 30, 40): d.line((0, y, w, y), fill=(200, 212, 222), width=2)
    d.line((0, 40 + 84, w, 40 + 84), fill=(236, 160, 170), width=3)
    if title: d.multiline_text((24, 40 + 16), title, font=SER(fs, 800), fill=INK, spacing=2)
    return L
def paste_rot(im, L, xy, ang):
    R = L.rotate(ang, expand=True, resample=Image.BICUBIC)
    sh = Image.new("RGBA", R.size, (0, 0, 0, 0)); sh.putalpha(R.split()[3].point(lambda a: a * 0.55))
    im.paste((0, 0, 0), (xy[0] + 6, xy[1] + 16), sh.filter(ImageFilter.GaussianBlur(14)).split()[3]); im.paste(R, xy, R)
def text(d, xy, s, f, fill, stroke=0, sc=DEEP, anchor="la"):
    d.text(xy, s, font=f, fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=sc)
def chip(im, xy, s, bg, fg, size=30):
    d = ImageDraw.Draw(im); f = MONO(size); w = d.textlength(s, font=f)
    d.rounded_rectangle((xy[0], xy[1], xy[0] + w + size * 1.4, xy[1] + size * 1.7), size, fill=bg); d.text((xy[0] + size * 0.7, xy[1] + size * 0.32), s, font=f, fill=fg)
def save(im, name):
    im.save(P / "out" / f"{name}.png"); im.resize((320, 180), Image.LANCZOS).save(P / "out" / f"{name}_small.png")

TITLES = ["Topic", "Detail", "Hook", "Copy?", "Facts", "Shots", "Upload"]

def thumb_A():  # giant 7 + a fanned hand of the seven index cards
    im = ground(); d = ImageDraw.Draw(im)
    text(d, (40, -60), "7", SER(560, 900, True), TAN)
    text(d, (390, 60), "CLAUDE", SER(124, 900), CARD)
    text(d, (390, 190), "PROMPTS", SER(124, 900), CARD)
    text(d, (398, 335), "I use for every faceless video", HAND(46), MINT)
    for i in range(7):
        L = card(190, 250, i + 1, TITLES[i], fs=34)
        paste_rot(im, L, (40 + i * 112, 420 + abs(i - 3) * 12), (3 - i) * 3)
    chip(im, (920, 470), "FREE PACK", TAN, INK, 34)
    save(im, "thumb_A")
def thumb_B():  # STOP TYPING THIS: the generic one-line prompt struck out
    im = ground(DEEP); d = ImageDraw.Draw(im)
    text(d, (60, 50), "STOP TYPING", SER(112, 900), CARD)
    text(d, (60, 175), "THIS:", SER(130, 900, True), BERRY)
    box = (60, 360, 1220, 490); shadow(im, box); d.rounded_rectangle(box, 30, fill=(22, 48, 44), outline=(90, 110, 105), width=3)
    text(d, (100, 400), "Write me a YouTube script about…", MONO(46), CARD)
    d.line((90, 440, 1080, 418), fill=BERRY, width=12)
    L = card(330, 190, 2, "The Detail\nOnly You Know", tab=MINT, ruled=False, fs=36)
    paste_rot(im, L, (880, 150), 5)
    text(d, (70, 540), "do these 7 instead", HAND(64), TAN)
    save(im, "thumb_B")
def thumb_C():  # the one thing AI can't write: [YOUR DETAIL]
    im = ground(); d = ImageDraw.Draw(im)
    L = card(680, 400, 2, None, tab=MINT)
    dd = ImageDraw.Draw(L)
    dd.text((26, 56), "Prompt 2", font=SER(44, 800), fill=INK)
    dd.text((26, 160), "Write the story in six beats.", font=MONO(30), fill=INK)
    dd.text((26, 200), "Build it around this real", font=MONO(30), fill=INK)
    dd.text((26, 240), "detail from my life:", font=MONO(30), fill=INK)
    dd.rounded_rectangle((22, 300, 420, 370), 12, fill=TAN); dd.text((40, 310), "[YOUR DETAIL]", font=MONO(40), fill=INK)
    paste_rot(im, L, (560, 170), -3)
    text(d, (50, 40), "THE PART", SER(104, 900), CARD)
    text(d, (50, 150), "AI CAN'T", SER(104, 900, True), TAN)
    text(d, (50, 260), "WRITE", SER(104, 900), CARD)
    chip(im, (54, 420), "7 CLAUDE PROMPTS", MINT, INK, 26)
    chip(im, (54, 490), "FREE", TAN, INK, 26)
    save(im, "thumb_C")

if __name__ == "__main__":
    (P / "out").mkdir(exist_ok=True); thumb_A(); thumb_B(); thumb_C()
