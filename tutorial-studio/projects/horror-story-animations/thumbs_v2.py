"""Video 4 thumbnails, round 2 (1280x720): bigger, punchier, from real frames of "The Second Knock".
python3 thumbs_v2.py <frames dir> -> out/thumb_C/D/E.png (+ _small). Frames: ffmpeg -ss <t> -i assets/The_Second_Knock.mp4 -frames:v 1 f_<t>.png
(t = 61 handprints, 66 shocked face, 12.5 door + light, 16.5 peephole). Bottom-right kept clear for YouTube's duration badge."""
import pathlib, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
P = pathlib.Path(__file__).parent
FR = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else P / "build/frames")
FONT = P.parents[1] / "shotlab/public/tm/Archivo.ttf"
W, H = 1280, 720
RED, YEL, WHITE, INK = (235, 30, 38), (255, 214, 10), (255, 255, 255), (8, 10, 20)

def F(s, wt=900, wd=112):
    f = ImageFont.truetype(str(FONT), s); f.set_variation_by_axes([wt, wd]); return f
def frame(t, box, gain=1.6, con=1.25, sat=1.2):
    im = Image.open(FR / f"f_{t}.png").convert("RGB").crop(box).resize((W, H), Image.LANCZOS)
    im = ImageEnhance.Brightness(im).enhance(gain); im = ImageEnhance.Contrast(im).enhance(con)
    return ImageEnhance.Color(im).enhance(sat)
def vignette(im, strength=200):
    m = Image.new("L", (W, H), 0); ImageDraw.Draw(m).ellipse((-W * 0.2, -H * 0.25, W * 1.2, H * 1.25), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(140)); dark = Image.new("RGB", (W, H), INK)
    return Image.composite(im, Image.blend(im, dark, strength / 255), m)
def text(im, xy, s, f, fill, stroke=8, sc=INK, anchor="la", glow=None):
    if glow:
        g = Image.new("RGBA", (W, H), 0); ImageDraw.Draw(g).text(xy, s, font=f, fill=glow + (255,), anchor=anchor, stroke_width=stroke + 6, stroke_fill=glow + (255,))
        g = g.filter(ImageFilter.GaussianBlur(18)); im.paste(g, (0, 0), g)
    ImageDraw.Draw(im).text(xy, s, font=f, fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=sc)
def badge(im, xy, top, big, col=YEL, fg=INK, ang=-6):
    fb, ft = F(66), F(26, 800, 100)
    d0 = ImageDraw.Draw(Image.new("RGB", (4, 4)))
    w = max(d0.textlength(big, font=fb), d0.textlength(top, font=ft)) + 50; h = 128
    L = Image.new("RGBA", (int(w), h), col + (255,)); d = ImageDraw.Draw(L)
    d.text((25, 14), top, font=ft, fill=fg); d.text((25, 44), big, font=fb, fill=fg)
    L = L.rotate(ang, expand=True, resample=Image.BICUBIC)
    sh = Image.new("RGBA", L.size, (0, 0, 0, 0)); sh.putalpha(L.split()[3].point(lambda a: a * 0.7))
    im.paste((0, 0, 0), (xy[0] + 8, xy[1] + 12), sh.filter(ImageFilter.GaussianBlur(10)).split()[3]); im.paste(L, xy, L)
def glow_spots(im, pts, r, col=(190, 215, 255), a=150):
    g = Image.new("RGBA", (W, H), 0); d = ImageDraw.Draw(g)
    for x, y in pts: d.ellipse((x - r, y - r, x + r, y + r), fill=col + (a,))
    g = g.filter(ImageFilter.GaussianBlur(r * 0.6)); im.paste(g, (0, 0), g)
def save(im, name):
    out = P / "out"; im.convert("RGB").save(out / f"{name}.png")
    im.convert("RGB").resize((320, 180), Image.LANCZOS).save(out / f"{name}_small.png")

def thumb_C():  # DON'T OPEN IT: the child's handprints on the closet door, zoomed in
    im = frame(61, (100, 333, 1300, 1008), gain=1.3, con=1.4, sat=0.9)   # crop around the handprints (they sit low-centre)
    im = vignette(im, 235)
    text(im, (60, 40), "DON'T", F(170), RED, stroke=10, glow=(120, 0, 0))
    text(im, (60, 200), "OPEN IT", F(170), WHITE, stroke=10)
    badge(im, (60, 470), "MADE WITH CLAUDE", "100% FREE")
    save(im, "thumb_C")
def thumb_D():  # the shocked face + "CLAUDE ANIMATED THIS"
    im = frame(66, (560, 138, 1720, 790), gain=1.5)
    im = vignette(im, 120)
    glow_spots(im, [(430, 330)], 260, col=(120, 160, 255), a=70)
    text(im, (1240, 60), "CLAUDE", F(150), YEL, stroke=10, anchor="ra")
    text(im, (1240, 220), "ANIMATED", F(104), WHITE, stroke=9, anchor="ra")
    text(im, (1240, 340), "THIS", F(150), WHITE, stroke=10, anchor="ra")
    badge(im, (830, 520), "NO DRAWING · NO APP", "$0", col=RED, fg=WHITE, ang=5)
    save(im, "thumb_D")
def thumb_E():  # WHO KNOCKED? through the peephole
    im = frame(16.5, (420, 120, 1500, 727), gain=1.5, con=1.35)
    im = vignette(im, 210)
    text(im, (40, 36), "WHO", F(160), WHITE, stroke=10)
    text(im, (40, 196), "KNOCKED?", F(126), RED, stroke=10, glow=(120, 0, 0))
    badge(im, (48, 470), "AI HORROR ANIMATION", "FREE · CLAUDE")
    save(im, "thumb_E")

if __name__ == "__main__":
    thumb_C(); thumb_D(); thumb_E()
