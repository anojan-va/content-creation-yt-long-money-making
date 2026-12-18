# Makes assets/real/tmpl/tmpl_XX.jpg: 32 near-identical 'template channel' thumbnails from one real Shorts thumbnail.
# Run from the project folder: python3 tools_make_template_thumbs.py
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageOps
import numpy as np, random
src=Image.open('assets/real/slop_cHEnZV7p0OQ.jpg').convert('RGB'); W,H=src.size
font=ImageFont.truetype('../../assets/fonts/Anton-Regular.ttf', 96)
hsv=np.asarray(src.convert('HSV')).astype(float); h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
shirt=((h<12)|(h>245))&(s>150)&(v>90); shirt[:int(H*0.5)]=False
hues=[0,0,140,0,30,0,200,0,0,95,0,0,160,0,0,40,0,0,0,215,0,0,120,0,0,0,60,0,0,180,0,0]
rnd=random.Random(7)
for k in range(32):
    im=src.copy()
    if hues[k]:
        hh=hsv.copy(); hh[...,0]=np.where(shirt,(h+hues[k])%256,h)
        im=Image.fromarray(hh.astype('uint8'),'HSV').convert('RGB')
    z=1+rnd.uniform(0,0.06); dx=rnd.uniform(-0.03,0.03); dy=rnd.uniform(-0.02,0.02)
    cw,ch=W/z,H/z; x0=(W-cw)/2+dx*W; y0=(H-ch)/2+dy*H
    im=im.crop((int(x0),int(y0),int(x0+cw),int(y0+ch))).resize((W,H),Image.LANCZOS)
    if k%7==3: im=ImageOps.mirror(im)
    im=ImageEnhance.Brightness(im).enhance(rnd.uniform(0.94,1.06))
    d=ImageDraw.Draw(im); t=f"PART {k+1}"
    bw=d.textlength(t,font=font)+60
    d.rounded_rectangle((40,60,40+bw,60+140),radius=24,fill=(230,20,30))
    d.text((70,62),t,font=font,fill="white")
    im.save(f'assets/real/tmpl/tmpl_{k:02d}.jpg',quality=88)
print("ok")
