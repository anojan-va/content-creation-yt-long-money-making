"""Copy/crop the assets the video-1 thumbnails use into shotlab/public/v1/ (render with shotlab ThumbV1*)."""
import pathlib, shutil
from PIL import Image
P = pathlib.Path(__file__).parent; PUB = P.parent.parent / "shotlab/public/v1"; PUB.mkdir(parents=True, exist_ok=True)
for n in ["ai_doctor", "ai_finance", "ai_lawyer"]: shutil.copy(P / f"assets/gen/{n}.jpg", PUB / f"{n}.jpg")
for n in ["f_stickman_3", "f_whatif_3", "f_moon_3", "f_manim_3"]:
    if (P / f"assets/real/{n}.jpg").exists(): shutil.copy(P / f"assets/real/{n}.jpg", PUB / f"{n}.jpg")
# real YouTube Help page (1311392, AI personas list), CSS (200,440)-(900,610) at 2x
Image.open(P / "assets/pages/pol_personas.png").convert("RGB").crop((400, 945, 1800, 1250)).save(PUB / "pol_personas.jpg", quality=95)
print("ok", sorted(p.name for p in PUB.iterdir()))
