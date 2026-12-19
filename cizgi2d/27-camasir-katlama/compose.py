"""Bölünmüş ekran birleştirici: frames/ -> final/ (1080x1920). Kullanım: python3 compose.py [kare,kare,...]"""
import json, sys, os
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
END = 1198
SEG = {"hook":(0,48),"g1":(48,158),"b1":(158,275),"g2":(275,374),"b2":(374,495),"g3":(495,601),"b3":(601,717),
       "g4":(717,818),"b4":(818,904),"stuck":(904,1004),"ask":(1004,1097),"next":(1097,END)}
TEXT = {1:("Tişörtün yanlarını ortaya,\nsonra ikiye katla.","Tişörtü balkondan at,\nrüzgâr katlasın!"), 2:("Havluyu üçe katla,\ndüzgün dursun.","Havluyu mahalleye ser,\nherkes bir ucundan tutsun!"),
        3:("Çorapları çiftleyip düz koy,\ndüğüm yapma.","Çorapları kedilere giydir,\nsıraya dizilsinler!"), 4:("Katlananları ayakta diz,\nkırışmasın.","Hepsini tek yığın yap,\nüstüne otur!")}
INK, GREEN, RED, GOLD = "#1d1622", "#2f8a4a", "#c4302e", "#ffc46a"
def font(s):
    f = ImageFont.truetype("fonts/Nunito.ttf", s)
    f.set_variation_by_axes([900]); return f
def load(i): return Image.open("frames/f%05d.jpg" % i).convert("RGB")
def panel(i): return load(i).crop((0, 480, 1080, 1440))
def dim(im, k): return ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(0.55)).enhance(k)
def text(d, xy, s, size, col="white", stroke=9):
    d.multiline_text(xy, s, font=font(size), fill=col, anchor="mm", align="center", stroke_width=stroke, stroke_fill=INK, spacing=4)
def label(d, y, s, col, on):
    d.rounded_rectangle((36, y + 30, 556, y + 132), 26, fill=col if on else "#4a4452", outline="white" if on else None, width=4)
    col_t = "white" if on else "#bdb6c6"
    d.text((270, y + 81), s, font=font(52), fill=col_t, anchor="mm")
    x = 512; cy = y + 81
    if "DOĞRU" in s: d.line([(x - 22, cy), (x - 6, cy + 18), (x + 24, cy - 20)], fill=col_t, width=12, joint="curve")
    else:
        d.line([(x - 18, cy - 18), (x + 18, cy + 18)], fill=col_t, width=12); d.line([(x - 18, cy + 18), (x + 18, cy - 18)], fill=col_t, width=12)
def card(c, box, accent):
    o = Image.new("RGBA", c.size, (0, 0, 0, 0)); d = ImageDraw.Draw(o)
    d.rounded_rectangle(box, 40, fill=(29, 22, 34, 232)); d.rectangle((box[0] + 40, box[1], box[2] - 40, box[1] + 14), fill=accent)
    return Image.alpha_composite(c.convert("RGBA"), o).convert("RGB")

def build(f):
    key, a, b = next((k, a, b) for k, (a, b) in SEG.items() if a <= f < b); t = f - a
    if len(key) == 2:
        n = int(key[1]); good = key[0] == "g"
        c = Image.new("RGB", (1080, 1920), INK)
        top = panel(f) if good else dim(panel(SEG["g%d" % n][1] - 1), 0.45)
        bot = dim(panel(END + n - 1), 0.38) if good else panel(f)
        c.paste(top, (0, 0)); c.paste(bot, (0, 960)); d = ImageDraw.Draw(c)
        label(d, 0, "DOĞRUSU", GREEN, good); label(d, 960, "TAHSİN'CESİ", RED, not good)
        g, bad = TEXT[n]
        if good:
            if t >= 18: text(d, (540, 830), g, 68)
            text(d, (540, 1440), "?", 260, "#e9e4f0")
        else:
            text(d, (540, 830), g, 54, "#bdb6c6", 7)
            if t >= 18: text(d, (540, 1760), bad, 68 if t >= 24 else 76, GOLD)
        d.rectangle((0, 952, 1080, 968), fill="white")
        y = 0 if good else 968
        d.rectangle((0, y, 1079, y + (951 if good else 951)), outline=GREEN if good else RED, width=12)
        return c
    c = load(f)
    if key == "hook":
        c = card(c, (70, 210, 1010, 560), GOLD); d = ImageDraw.Draw(c)
        text(d, (540, 330), "ÇAMAŞIR NASIL", 100, "#fbf5ea", 0); text(d, (540, 465), "KATLANIR?", 112, GOLD, 0)
        d.rounded_rectangle((120, 1520, 520, 1622), 26, fill=GREEN); d.rounded_rectangle((560, 1520, 960, 1622), 26, fill=RED)
        text(d, (320, 1570), "DOĞRUSU", 52, stroke=0); text(d, (760, 1570), "TAHSİN'CESİ", 48, stroke=0)
    elif key == "stuck":
        d = ImageDraw.Draw(c)
        if f < 953: text(d, (540, 1540), "Çamaşırlar katlandı.", 84)
        else: text(d, (540, 1540), "Ama kediler hepsini\nyatak yaptı!", 84, GOLD)
    elif key == "ask":
        c = card(c, (70, 190, 1010, 640), GOLD); d = ImageDraw.Draw(c)
        text(d, (540, 300), "Sen hangisisin?", 92, "#fbf5ea", 0)
        if f >= 1046: text(d, (540, 435), "Doğrucu mu,", 90, "#7ee29a", 0)
        if f >= 1071: text(d, (540, 555), "Tahsin'ci mi?", 90, "#ff8a80", 0)
    else:
        c = card(c, (90, 170, 990, 760), "#e8562e"); d = ImageDraw.Draw(c)
        text(d, (540, 310), "YARIN", 160, GOLD, 0)
        if f >= 1118: text(d, (540, 505), "Sofra nasıl\nkurulur?", 100, "#fbf5ea", 0)
        if f >= 1156: text(d, (540, 690), "Kaçırmamak için takip et!", 52, "#f6c64a", 0)
    return c

os.makedirs("final", exist_ok=True)
fs = [int(x) for x in sys.argv[1].split(",")] if len(sys.argv) > 1 else range(END)
for f in fs: build(f).save("final/f%05d.jpg" % f, quality=93)
