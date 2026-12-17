"""Regenerate committed covers with Pillow and system DejaVu fonts; not needed for builds."""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
root = Path(__file__).resolve().parent.parent
for locale, brand, title in [('uk','Взаємо','Практика Взаємомовчання'),('en','Vzayemo','The practice of Vzayemo-Silence')]:
    im = Image.new('RGB',(1200,630),'#030812')
    earth = Image.open(root/'src/earth-orbit.webp').resize((1200,600),Image.Resampling.LANCZOS)
    im.paste(earth,(0,95))
    shade=Image.new('RGBA',im.size)
    d=ImageDraw.Draw(shade)
    for y in range(630):
        d.line((0,y,1200,y),fill=(2,7,17,int(120*max(0,1-y/430))))
    im=Image.alpha_composite(im.convert('RGBA'),shade)
    d=ImageDraw.Draw(im)
    def text(y,s,size,font,color):
        f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/'+font,size)
        d.text((600,y),s,font=f,anchor='mt',fill=color)
    text(80,brand,94,'DejaVuSerif.ttf','#f5f1e6')
    d.line((565,207,635,207),fill='#b8a986',width=2)
    text(238,title,32,'DejaVuSans.ttf','#e0e7ee')
    im.convert('RGB').save(root/f'src/social-{locale}.png',optimize=True)
