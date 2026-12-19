"""Copy fonts, real media and page crops into shotlab/public/md/ for the MicroDrama Remotion edit."""
import json, pathlib, shutil, subprocess
from PIL import Image
P = pathlib.Path(__file__).parent
PUB = P.parent.parent / "shotlab/public/md"; PUB.mkdir(parents=True, exist_ok=True)
FONTS = pathlib.Path("/tmp/claude-0/s/252804086375/scratchpad/fonts")
for f, n in [("BebasNeue-Regular.ttf", "bebas.ttf"), ("Anton-Regular.ttf", "anton.ttf"),
             ("PlayfairDisplay%5Bwght%5D.ttf", "playfair.ttf"), ("PlayfairDisplay-Italic%5Bwght%5D.ttf", "playfair_i.ttf"),
             ("SpaceGrotesk%5Bwght%5D.ttf", "grotesk.ttf")]:
    if (FONTS / f).exists(): shutil.copy(FONTS / f, PUB / n)
for f in (P / "assets/real").glob("*.jpg"): shutil.copy(f, PUB / f.name)
if not (PUB / "shorts_series_tv.mp4").exists():
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-stream_loop", "3", "-i", str(P / "assets/real/shorts_series_tv.gif"), "-vf", "fps=30,format=yuv420p",
                    "-c:v", "libx264", "-crf", "16", str(PUB / "shorts_series_tv.mp4")], check=True)
blog = Image.open(P / "assets/pages/yt_blog.png"); S = 2
crop = lambda box, name: blog.crop(tuple(int(v * S) for v in box)).save(PUB / name, quality=95)
crop((740, 1665, 1372, 1880), "blog_65b.jpg")      # "...microdramas on YouTube surpassed 6.5 billion views, ... over 50%"
crop((740, 1440, 1372, 1625), "blog_series.jpg")   # "With Shorts series, creators can now structure ... seasons and episodes"
crop((0, 60, 1440, 720), "blog_header.jpg")         # header: Shorts series image, title, SEP 23, 2026
json.dump(json.load(open(P / "assets/pages/yt_blog.json"))["finds"], open(PUB / "blog_finds.json", "w"))
print("ok", len(list(PUB.iterdir())))

# ── Part 2+: policy crops, Wrong Number episode + stills, a frame of video 1
pol = Image.open(P / "assets/pages/pol_story.png").convert("RGB")
pol.crop((400, 6300, 1800, 6600)).save(PUB / "pol_story_a.jpg", quality=95)    # CSS (200,3150)-(900,3300): same situation / same outcome
pol.crop((400, 12020, 1800, 12280)).save(PUB / "pol_story_b.jpg", quality=95)  # CSS (200,6010)-(900,6140): stitch unrelated/inconsistent AI clips
EP = P.parents[2] / "aitrends-2d-studio/projects/wrong-number-ep1"
shutil.copy(EP / "out/Wrong_Number_-_Episode_1.mp4", PUB / "ep1.mp4")
for i, t in enumerate([1.3, 4.5, 7.5, 9.3, 11.5, 15.4, 19.4, 23.5], 1):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", str(PUB / "ep1.mp4"), "-frames:v", "1", "-q:v", "2", str(PUB / f"ep_s{i}.jpg")], check=True)
V1 = P.parent / "faceless-ai-rules-2027/out/faceless-ai-rules-2027.mp4"
if V1.exists():
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "120", "-i", str(V1), "-frames:v", "1", "-q:v", "2", str(PUB / "v1_frame.jpg")], check=True)
print("ok p2+")
Image.open(EP / "build/sheets/sheet_01.png").convert("RGB").save(PUB / "ep_sheet.jpg", quality=92)
print("ok sheet")
# ── thumbnail crops of the real drama art (official App Store screenshots), store captions and phone frames removed
R = P / "assets/real"
for name, box in [("dramabox_ss4", (0, 260, 647, 1120)), ("reelshort_ss0", (100, 395, 490, 1110)), ("reelshort_ss1", (100, 395, 490, 1110)),
                  ("dramabox_ss2", (150, 445, 560, 850))]:
    Image.open(R / f"{name}.jpg").convert("RGB").crop(box).save(PUB / f"th_{name}.jpg", quality=95)
print("ok thumb crops")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "6.2", "-i", str(PUB / "ep1.mp4"), "-frames:v", "1", "-q:v", "2", str(PUB / "th_ep_clean.jpg")], check=True)  # message on screen, no caption word
