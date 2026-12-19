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
