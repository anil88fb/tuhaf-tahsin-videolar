"""BÖLÜM 08: "Ya telefonlar hiç şarj gerektirmeseydi?" — 3D motor. Yazılar/altyazı 2D katmanda (altyazi.py)."""
import json, os, sys, random, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import motor
from motor import *
from motor import _fcurves
from motor_v3 import karakter

P = os.path.abspath(sys.argv[1]); W = os.path.join(P, "work")
PH = json.load(open(os.path.join(W, "phrases.json")))
SES = os.path.join(W, "voice.wav")
SURE = PH[-1]["e"] + 1.2
def b(i): return sn(PH[i]["s"])
def e(i): return sn(PH[i]["e"])
SON = sn(SURE)
motor.CEKIMLER["cok_genis"] = (9.5, 2.5, 28)

yeni_sahne(SURE, arka="#cfe9ff")
random.seed(8)
R = random.uniform
A, B, C = 0, 20, 40

def grup(ad, loc): return bos(ad, loc)
def lineer(o):
    for fc in _fcurves(o):
        for kp in fc.keyframe_points: kp.interpolation = "LINEAR"
def cocuklar(g): return [g] + list(g.children_recursive)
def gor(g, kareler):
    for o in cocuklar(g): gorunur(o, kareler)

def figur(x, y, gomlek, sac="#3b2a1a", telefon=True, sapka=None):
    """Arka plan figürü (ucuz): gövde + kafa, elinde telefon, başı eğik."""
    g = grup("figur", (x, y, 0)); ten = mat("#e3b98f", 0.6, sss=0.1)
    for dx in (-0.06, 0.06): silindir("figur_bacak", (x + dx, y, 0), (x + dx, y, 0.5), 0.035, mat("#3c3a2c"), parent=g)
    kure("figur_govde", (x, y, 0.72), (0.18, 0.14, 0.26), mat(gomlek, 0.6), parent=g)
    kure("figur_kafa", (x, y - 0.04, 1.1), (0.15, 0.15, 0.15), ten, parent=g)
    kure("figur_sac", (x, y + 0.0, 1.18), (0.15, 0.14, 0.09), mat(sac, 0.5), parent=g)
    if sapka: silindir("figur_sapka", (x, y, 1.22), (x, y, 1.25), 0.22, mat(sapka, 0.5), parent=g, uclar=False)
    if telefon:
        kutu("figur_tel", (x + 0.02, y - 0.2, 0.85), (0.05, 0.01, 0.08), mat("#9fe8ff", 0.3, emit=1.5), parent=g, bevel=0, rot=(-60, 0, 0))
    for kk in range(1, SON, 30): anahtar(g, kk, loc=(x, y, 0)); anahtar(g, kk + 15, loc=(x, y, 0.03))
    return g

def kucuk_telefon(k, renk="#2b2b33"):
    """Karakterin sağ eline telefon (kola bağlı, 'tut' pozunda ekran yüze bakar)."""
    s = 1; X = k.kok.location.x; Y = k.kok.location.y; bo = k.kok.scale[0]
    hx = X + 0.29 * s * bo; hz = 0.86 * bo; hy = Y - 0.09 * bo
    g = grup(f"{k.ad}_tel", (hx, hy, hz))
    kutu(f"{k.ad}_tel_govde", (hx, hy, hz), (0.07 * bo, 0.018 * bo, 0.13 * bo), mat(renk, 0.3), parent=g, bevel=0.01)
    kutu(f"{k.ad}_tel_ekran", (hx, hy - 0.02 * bo, hz), (0.058 * bo, 0.004, 0.112 * bo), mat("#8fe3ff", 0.2, emit=2.2), parent=g, bevel=0)
    g.parent = k.kol[s]; g.matrix_parent_inverse = k.kol[s].matrix_world.inverted()
    return g

# =============================== MEKÂN A: Tahsin'in evi (pembe salon) ===============================
mekan_ic(A, "krem", "ahsap")
# pencere (gündüz)
kutu("pencere_cerceve", (A - 2.3, 1.17, 2.5), (0.75, 0.03, 0.62), mat("#ffffff", 0.5))
kutu("pencere_cam", (A - 2.3, 1.14, 2.5), (0.66, 0.01, 0.53), mat("#bfe6ff", 0.3, emit=1.2), bevel=0)
kutu("pencere_orta", (A - 2.3, 1.12, 2.5), (0.025, 0.01, 0.53), mat("#ffffff", 0.5), bevel=0)
for k in range(5): kutu("perde", (A - 3.2 + (k % 5) * 0.06, 1.1, 2.4), (0.04, 0.02, 0.75), mat("#f2c14e", 0.8), bevel=0.01)
for k in range(5): kutu("perde", (A - 1.4 - (k % 5) * 0.06, 1.1, 2.4), (0.04, 0.02, 0.75), mat("#f2c14e", 0.8), bevel=0.01)
# raf + kitaplar + saksı
kutu("raf", (A + 2.5, 1.05, 2.1), (0.8, 0.15, 0.03), mat("#a8703f"))
for k in range(7): kutu("kitap", (A + 1.9 + k * 0.15, 1.05, 2.27 + (k % 3) * 0.02), (0.06, 0.11, 0.14 + (k % 3) * 0.03), mat(("#e94f4f", "#3d7fe0", "#ffd54a", "#8fd16a")[k % 4], 0.6))
silindir("saksi", (A - 3.4, 0.8, 0), (A - 3.4, 0.8, 0.45), 0.22, mat("#c0603a", 0.7), uclar=False)
for dx, dz, r in [(0, 0.75, 0.32), (-0.18, 0.62, 0.24), (0.2, 0.65, 0.24), (0, 0.98, 0.22)]:
    kure("bitki", (A - 3.4 + dx, 0.8, dz), (r, r, r * 1.1), mat("#4caf50", 0.6, sss=0.05))
# duvarda priz + kablo yumağı (artık gereksiz)
kutu("priz", (A + 0.2, 1.17, 0.45), (0.12, 0.02, 0.12), mat("#ffffff", 0.4))
for dx in (-0.04, 0.04): kure("priz_delik", (A + 0.2 + dx, 1.145, 0.45), (0.015, 0.01, 0.015), mat("#333333"))
for k in range(3): halka("kablo", (A + 0.5 + k * 0.05, 0.9, 0.03 + k * 0.03), 0.16 - k * 0.02, 0.014, mat("#222222", 0.4), rot=(0, 0, 0))
# takvim (PZT -> SALI)
kutu("takvim", (A - 0.6, 1.16, 2.9), (0.32, 0.02, 0.36), mat("#ffffff", 0.6))
kutu("takvim_ust", (A - 0.6, 1.14, 3.2), (0.32, 0.02, 0.07), mat("#e94f4f", 0.5), bevel=0.01)
t1 = yazi("PZT", (A - 0.6, 1.12, 2.85), boy=0.2, renk="#333333", derinlik=0.01)
t2 = yazi("SALI", (A - 0.6, 1.12, 2.85), boy=0.2, renk="#e94f4f", derinlik=0.01)
# masa + büyük telefon + pil
MX = A + 1.15
masa(MX, 0.45, "#a8703f", gen=1.3)
tel = grup("buyuk_tel", (MX, 0.45, 0.79))
kutu("btel_govde", (MX, 0.45, 1.17), (0.24, 0.035, 0.38), mat("#2b2b33", 0.3), parent=tel, bevel=0.04)
kutu("btel_ekran", (MX, 0.41, 1.19), (0.205, 0.005, 0.32), mat("#1e4a6b", 0.3, emit=0.6), parent=tel, bevel=0)
kutu("btel_ayak", (MX, 0.55, 0.88), (0.08, 0.12, 0.08), mat("#555555"), parent=tel, rot=(30, 0, 0))
# pil simgesi: boş (kırmızı tek çubuk) -> dolu (yeşil 4 çubuk)
kutu("pil_simge", (MX, 0.4, 1.3), (0.13, 0.003, 0.06), mat("#ffffff", 0.3, emit=0.8), parent=tel, bevel=0)
kutu("pil_simge_ic", (MX, 0.397, 1.3), (0.115, 0.003, 0.047), mat("#1e4a6b", 0.3, emit=0.6), parent=tel, bevel=0)
kutu("pil_uc", (MX + 0.145, 0.4, 1.3), (0.015, 0.003, 0.025), mat("#ffffff", 0.3, emit=0.8), parent=tel, bevel=0)
bos_cubuk = kutu("pil_bos", (MX - 0.09, 0.393, 1.3), (0.022, 0.003, 0.04), mat("#ff4040", 0.3, emit=2.5), parent=tel, bevel=0)
dolu = []
for k in range(4): dolu.append(kutu("pil_dolu", (MX - 0.09 + k * 0.058, 0.393, 1.3), (0.022, 0.003, 0.04), mat("#4cff6a", 0.3, emit=2.5), parent=tel, bevel=0))
yuzde = yazi("%100", (MX, 0.39, 1.08), boy=0.13, renk="#4cff6a", derinlik=0.005, emit=2.0, parent=tel)
# sonsuz pil (parlak yeşil)
pil = grup("sonsuz_pil", (MX - 0.45, 0.35, 0.79))
silindir("pil_govde", (MX - 0.45, 0.35, 0.8), (MX - 0.45, 0.35, 1.12), 0.08, mat("#3ddc84", 0.3, emit=0.8), parent=pil, uclar=False)
silindir("pil_kapak", (MX - 0.45, 0.35, 1.12), (MX - 0.45, 0.35, 1.16), 0.035, mat("#d9d9d9", 0.2, metal=0.6), parent=pil, uclar=False)
kutu("pil_serit", (MX - 0.45, 0.27, 1.0), (0.04, 0.005, 0.04), mat("#ffffff", 0.3, emit=1.0), parent=pil, bevel=0)
pil_isik = kure("pil_hale", (MX - 0.45, 0.35, 0.98), (0.17, 0.17, 0.22), mat("#7dffb0", 0.5, emit=1.2), parent=pil)

# =============================== MEKÂN B: otobüs durağı (gündüz cadde) ===============================
mekan_dis(B, "asfalt", gok=("#1a6fd1", "#9fd6ff"), gunes=True)
bpy.data.objects[f"gunes_{B}"].data.energy = 4.5
gk = bpy.data.objects[f"gok_{B}"]; gk.scale = (24, 20, 1); gk.location.y = 7; gk.location.z = 8
zm = bpy.data.objects[f"zemin_{B}"]; zm.scale = (24, 24, 1); zm.location.y = -4
# kaldırım (açık gri) önde, yol arkada
kutu("kaldirim", (B, -1.0, 0.004), (12, 2.4, 0.004), mat("#b9b4ab", 0.9), bevel=0)
kutu("kaldirim_kenar", (B, 1.38, 0.03), (12, 0.06, 0.03), mat("#e8e4dc", 0.8), bevel=0.01)
kutu("yol", (B, 2.6, 0.003), (12, 1.2, 0.003), mat("#4a4a50", 0.9), bevel=0)
for k in range(10): kutu("serit", (B - 9 + k * 2, 2.6, 0.008), (0.45, 0.04, 0.004), mat("#ffffff", 0.6), bevel=0)
kutu("karsi_kaldirim", (B, 4.1, 0.03), (12, 0.3, 0.03), mat("#b9b4ab", 0.9), bevel=0.01)
# arka binalar
renkler = ("#e0b07a", "#9fb4c7", "#d98c7a", "#c7d99f", "#f2d28b", "#b7a3d9")
for k, bx in enumerate((-8.5, -6.4, -4.3, -2.1, 0.2, 2.4, 4.6, 6.8, 8.9)):
    bina(B + bx, y=5.2, gen=2.0, yuk=3.2 + (k % 3) * 1.1, renk=renkler[k % 6])
for bx in (-7.4, -3.2, 3.5, 7.8): agac(B + bx, 4.4, 2.6)
# sokak lambası
silindir("lamba_dir", (B - 4.6, 1.1, 0), (B - 4.6, 1.1, 3.2), 0.05, mat("#3d4a55", 0.4), uclar=False)
silindir("lamba_kol", (B - 4.6, 1.1, 3.2), (B - 4.1, 1.1, 3.35), 0.04, mat("#3d4a55", 0.4))
kure("lamba_bas", (B - 4.05, 1.1, 3.3), (0.17, 0.12, 0.08), mat("#fff3c4", 0.3, emit=1.0))
# durak (solda): direkler, çatı, arka pano, bank, tabela
DX = B + 3.3
for dx in (-0.95, 0.95): silindir("durak_dir", (DX + dx, 1.0, 0), (DX + dx, 1.0, 2.35), 0.04, mat("#3d4a55", 0.4), uclar=False)
kutu("durak_cati", (DX, 0.7, 2.4), (1.15, 0.55, 0.05), mat("#2f8f6f", 0.5))
kutu("durak_pano", (DX, 1.05, 1.25), (0.92, 0.02, 0.85), mat("#cfe8f0", 0.2), bevel=0.01)
kutu("durak_reklam", (DX + 0.35, 1.02, 1.25), (0.42, 0.01, 0.6), mat("#ffd54a", 0.5, emit=0.3), bevel=0)
kure("reklam_daire", (DX + 0.35, 1.0, 1.35), (0.18, 0.01, 0.18), mat("#e94f4f", 0.5, emit=0.3))
kutu("bank", (DX, 0.75, 0.45), (0.8, 0.18, 0.03), mat("#a8703f", 0.6))
for dx in (-0.65, 0.65): kutu("bank_ayak", (DX + dx, 0.75, 0.22), (0.03, 0.15, 0.22), mat("#3d4a55", 0.4))
tabela(DX, 0.14, 2.4, "DURAK", "#2f8f6f", "#ffffff", gen=1.0, yuk=0.26)
silindir("durak_isaret_dir", (B - 3.9, 1.0, 0), (B - 3.9, 1.0, 2.5), 0.035, mat("#cccccc", 0.3, metal=0.4), uclar=False)
silindir("durak_isaret", (B - 3.9, 0.97, 2.55), (B - 3.9, 1.01, 2.55), 0.28, mat("#2f8f6f", 0.4), uclar=False)
yazi("D", (B - 3.9, 0.95, 2.55), boy=0.3, renk="#ffffff", derinlik=0.01)
# çöp kutusu + atılan kablolar
silindir("cop", (B + 2.4, 0.3, 0), (B + 2.4, 0.3, 0.7), 0.24, mat("#5a6b78", 0.5), uclar=False)
kablolar = []
for k in range(4):
    kb = halka("atik_kablo", (B + 2.4, 0.3, 0.7), 0.13, 0.016, mat(("#222222", "#ffffff", "#222222", "#ffffff")[k], 0.4), rot=(R(0, 30), R(0, 30), 0))
    k0 = b(8) + 2 + k * 6; kablolar.append(kb)
    gorunur(kb, [(1, False), (k0, True)])
    anahtar(kb, k0, loc=(B - 0.9 + k * 0.6, -0.1, 1.6)); anahtar(kb, k0 + 7, loc=(B + 1.6 + k * 0.15, 0.2, 2.2)); anahtar(kb, k0 + 14, loc=(B + 2.4 + R(-0.05, 0.05), 0.3, 0.72 + k * 0.03))
# arka plan yayaları (hepsi telefona bakıyor)
figur(B - 5.6, 0.6, "#3d7fe0"); figur(B + 5.6, 0.2, "#8fd16a", sapka="#f2d28b"); figur(B - 4.6, 1.0, "#ff7a3d", sac="#d9a441")
figur(B + 4.4, 3.9, "#b7a3d9"); figur(B - 1.2, 4.0, "#e94f4f", sac="#222222")

# ---- otobüs (arkadan geçer: sağdan gelir, durur, sola gider) ----
OY = 2.55
bus = grup("otobus", (B, OY, 0))
GOV = mat("#2f9e8f", 0.45); BEY = mat("#f4f1ea", 0.5); CAM = mat("#bfe6ff", 0.2, emit=0.4)
kutu("bus_alt", (B + 0.2, OY, 0.78), (3.2, 0.62, 0.45), GOV, parent=bus, bevel=0.08)
kutu("bus_serit", (B + 0.2, OY - 0.63, 0.95), (3.21, 0.01, 0.06), BEY, parent=bus, bevel=0)
kutu("bus_ust", (B + 0.75, OY, 1.75), (2.65, 0.62, 0.52), GOV, parent=bus, bevel=0.06)
kutu("bus_cati", (B + 0.2, OY, 2.33), (3.2, 0.64, 0.07), BEY, parent=bus, bevel=0.05)
kutu("bus_on_dikme", (B - 2.96, OY, 1.75), (0.04, 0.62, 0.52), GOV, parent=bus, bevel=0.02)
for k in range(5):
    kutu("bus_cam", (B - 1.35 + k * 0.95, OY - 0.625, 1.8), (0.4, 0.01, 0.33), CAM, parent=bus, bevel=0)
kutu("bus_kapi", (B - 2.35, OY - 0.625, 0.85), (0.32, 0.012, 0.5), mat("#bfe6ff", 0.2, emit=0.25), parent=bus, bevel=0)
kutu("bus_kapi_orta", (B - 2.35, OY - 0.64, 0.85), (0.015, 0.01, 0.5), GOV, parent=bus, bevel=0)
kutu("bus_hat", (B + 0.8, OY - 0.64, 2.12), (0.55, 0.01, 0.09), mat("#111111", 0.4), parent=bus, bevel=0)
yazi("8 · ŞARJSIZ", (B + 0.8, OY - 0.66, 2.12), boy=0.11, renk="#ffb347", derinlik=0.005, emit=2.0, parent=bus)
kure("bus_far", (B - 3.0, OY - 0.4, 0.75), (0.04, 0.1, 0.08), mat("#fff6c0", 0.2, emit=3.0), parent=bus)
for wx in (-2.0, 2.1):
    silindir("teker", (B + wx, OY - 0.66, 0.33), (B + wx, OY - 0.56, 0.33), 0.33, mat("#222222", 0.7), parent=bus, uclar=False)
    silindir("jant", (B + wx, OY - 0.68, 0.33), (B + wx, OY - 0.66, 0.33), 0.15, mat("#c9ccd1", 0.3, metal=0.5), parent=bus, uclar=False)
gel0, gel1 = b(11) - 30, b(11) + 10        # geliş
git0, git1 = b(15), e(15) + 10             # gidiş
anahtar(bus, 1, loc=(B + 16, OY, 0)); anahtar(bus, gel0, loc=(B + 16, OY, 0)); anahtar(bus, gel1, loc=(B + 0.6, OY, 0))
for k in range(gel1 + 2, git0, 2): anahtar(bus, k, loc=(B + 0.6, OY, R(0, 0.012)))   # rölantide titreme
for kk in range(b(13), b(13) + 24, 6): anahtar(bus, kk, loc=(B + 0.6, OY, 0)); anahtar(bus, kk + 3, loc=(B + 0.6, OY, 0.08))  # korna zıplaması
anahtar(bus, git0, loc=(B + 0.6, OY, 0)); anahtar(bus, git1, loc=(B - 18, OY, 0))
for fc in _fcurves(bus):
    for kp in fc.keyframe_points:
        if int(kp.co.x) in (gel0, git1): kp.interpolation = "BEZIER"

# =============================== MEKÂN C: bilgi stüdyosu (ahşap duvar, karo zemin) ===============================
mekan_ic(C, "yesil", "ahsap", isik_guc=0.95)
# kocaman eski "tuğla" telefon (genel, markasız)
tg = grup("tugla_tel", (C + 1.5, 0.4, 0))
kutu("tt_govde", (C + 1.5, 0.4, 0.95), (0.3, 0.22, 0.95), mat("#cfc6b4", 0.6), parent=tg, bevel=0.06)
silindir("tt_anten", (C + 1.65, 0.4, 1.9), (C + 1.65, 0.4, 2.65), 0.05, mat("#333333", 0.5), parent=tg)
kutu("tt_ekran", (C + 1.5, 0.17, 1.55), (0.2, 0.01, 0.1), mat("#9fdc8f", 0.3, emit=0.8), parent=tg, bevel=0)
for r in range(4):
    for c in range(3):
        kutu("tt_tus", (C + 1.36 + c * 0.14, 0.17, 1.2 - r * 0.15), (0.05, 0.015, 0.05), mat("#5a5a5a", 0.5), parent=tg, bevel=0.01)
kutu("tt_kulak", (C + 1.5, 0.17, 1.75), (0.12, 0.012, 0.03), mat("#333333"), parent=tg, bevel=0)
# yanında kum saati (10 saat) + küçük saat (35 dk)
KS = C - 1.6
for z in (0.02, 1.25): silindir("ks_tabla", (KS, 0.5, z), (KS, 0.5, z + 0.06), 0.32, mat("#a8703f"), uclar=False)
for dx in (-0.27, 0.27): silindir("ks_dir", (KS + dx, 0.5, 0.05), (KS + dx, 0.5, 1.27), 0.03, mat("#a8703f"), uclar=False)
koni("ks_ust", (KS, 0.5, 0.97), 0.03, 0.24, 0.55, mat("#d8f3ff", 0.1, emit=0.15), rot=(0, 0, 0))
koni("ks_alt", (KS, 0.5, 0.36), 0.24, 0.03, 0.55, mat("#d8f3ff", 0.1, emit=0.15))
kum_ust = koni("kum_ust", (KS, 0.5, 0.95), 0.02, 0.18, 0.35, mat("#e8b04a", 0.8))
kum_alt = koni("kum_alt", (KS, 0.5, 0.2), 0.2, 0.05, 0.22, mat("#e8b04a", 0.8))
anahtar(kum_ust, b(18), olcek=(1, 1, 1)); anahtar(kum_ust, SON, olcek=(0.5, 0.5, 0.35))
anahtar(kum_alt, b(18), olcek=(0.6, 0.6, 0.4)); anahtar(kum_alt, SON, olcek=(1.0, 1.0, 1.0))
tabela(KS, 0.15, 1.6, "10 SAAT", "#3d7fe0", "#ffffff", gen=0.9, yuk=0.24)
tabela(C + 1.5, -0.1, 0.25, "35 DK", "#e94f4f", "#ffffff", gen=0.8, yuk=0.24)
kutu("c_raf", (C - 2.9, 1.0, 2.3), (0.6, 0.15, 0.03), mat("#7a4b2a"))
for k in range(4): kutu("c_raf_kutu", (C - 3.3 + k * 0.27, 1.0, 2.45), (0.1, 0.1, 0.12), mat(("#ffd54a", "#e94f4f", "#8fd16a", "#3d7fe0")[k], 0.6))

# =============================== DETAY (v3: daha dolu mekânlar) ===============================
def duvar_kagidi(obj, r1, r2, alt="#5a7d6a"):
    m = bpy.data.materials.new("duvar_kagidi"); m.use_nodes = True; nt = m.node_tree; pb = nt.nodes["Principled BSDF"]
    g = nt.nodes.new("ShaderNodeNewGeometry"); sp = nt.nodes.new("ShaderNodeSeparateXYZ")
    mu = nt.nodes.new("ShaderNodeMath"); mu.operation = "MULTIPLY"; mu.inputs[1].default_value = 2 * math.pi / 0.22
    si = nt.nodes.new("ShaderNodeMath"); si.operation = "SINE"; gt = nt.nodes.new("ShaderNodeMath"); gt.operation = "GREATER_THAN"; gt.inputs[1].default_value = 0.3
    mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.inputs[6].default_value = (*srgb(r1), 1); mx.inputs[7].default_value = (*srgb(r2), 1)
    L = nt.links.new; L(g.outputs["Position"], sp.inputs[0]); L(sp.outputs["X"], mu.inputs[0]); L(mu.outputs[0], si.inputs[0]); L(si.outputs[0], gt.inputs[0])
    L(gt.outputs[0], mx.inputs[0]); L(mx.outputs[2], pb.inputs["Base Color"]); pb.inputs["Roughness"].default_value = 0.8
    obj.data.materials.clear(); obj.data.materials.append(m)
# --- A: sıcak salon
duvar_kagidi(bpy.data.objects[f"duvar_{A}"], "#f2dcae", "#e6c98f")
zA = bpy.data.objects[f"zemin_{A}"]; zA.data.materials.clear(); zA.data.materials.append(motor._duvar_mat("ahsap", "#8a5a2e", "#b07a40", "#b07a40"))
kutu("lambri", (A, 1.17, 0.45), (6, 0.03, 0.45), mat("#4f7a66", 0.55), bevel=0.01)
kutu("lambri_ust", (A, 1.13, 0.92), (6, 0.05, 0.03), mat("#f4ecd8", 0.5), bevel=0.01)
kutu("supurgelik", (A, 1.13, 0.05), (6, 0.04, 0.05), mat("#f4ecd8", 0.5), bevel=0.01)
kure("hali", (A - 0.2, -0.4, 0.005), (1.7, 1.0, 0.008), mat("#b5453a", 0.9)); halka("hali_kenar", (A - 0.2, -0.4, 0.012), 1.0, 0.03, mat("#e9c46a", 0.8), rot=(0, 0, 0))
bpy.context.object.scale = (1.65, 0.97, 0.3)
# kanepe (solda, pencerenin altında)
KX = A - 2.35
kutu("kanepe_alt", (KX, 0.75, 0.3), (0.95, 0.38, 0.18), mat("#2f6f8f", 0.7), bevel=0.06)
kutu("kanepe_sirt", (KX, 1.02, 0.65), (0.95, 0.12, 0.3), mat("#2f6f8f", 0.7), bevel=0.08)
for s_ in (-1, 1): kutu("kanepe_kol", (KX + 0.92 * s_, 0.75, 0.5), (0.1, 0.38, 0.22), mat("#2a6380", 0.7), bevel=0.06)
for k in range(2): kutu("minder", (KX - 0.42 + k * 0.84, 0.72, 0.53), (0.4, 0.32, 0.08), mat("#3a80a3", 0.7), bevel=0.06)
kutu("yastik", (KX - 0.55, 0.88, 0.75), (0.2, 0.06, 0.18), mat("#e9c46a", 0.8), bevel=0.06, rot=(0, 10, 0))
kutu("yastik2", (KX + 0.5, 0.88, 0.75), (0.18, 0.06, 0.16), mat("#e76f51", 0.8), bevel=0.06, rot=(0, -8, 0))
# duvar çerçeveleri + saat
for (fx, fz, fw, fh, c) in [(A + 2.0, 2.5, 0.32, 0.25, "#8ecae6"), (A + 2.75, 2.35, 0.25, 0.32, "#ffb703"), (A + 2.35, 3.05, 0.4, 0.2, "#90be6d")]:
    kutu("cerceve", (fx, 1.16, fz), (fw, 0.02, fh), mat("#6b4423", 0.5), bevel=0.01); kutu("resim", (fx, 1.14, fz), (fw - 0.04, 0.01, fh - 0.04), mat(c, 0.6), bevel=0)
    kure("resim_gunes", (fx + fw * 0.4, 1.125, fz + fh * 0.3), (0.05, 0.01, 0.05), mat("#ffffff", 0.5))
silindir("saat", (A + 0.55, 1.17, 2.95), (A + 0.55, 1.13, 2.95), 0.22, mat("#ffffff", 0.4), uclar=False)
halka("saat_kasa", (A + 0.55, 1.13, 2.95), 0.22, 0.025, mat("#3a2a1a", 0.4))
for rr, aa in ((0.13, 60), (0.17, -30)):
    a_ = math.radians(aa); silindir("akrep", (A + 0.55, 1.12, 2.95), (A + 0.55 + math.cos(a_) * rr, 1.12, 2.95 + math.sin(a_) * rr), 0.01, mat("#222222"), uclar=False)
# ayaklı lambader (sağ köşe) + yan sehpa
silindir("lambader", (A + 3.2, 0.7, 0), (A + 3.2, 0.7, 1.6), 0.025, mat("#333333", 0.4, metal=0.5), uclar=False)
koni("lambader_sapka", (A + 3.2, 0.7, 1.75), 0.3, 0.18, 0.35, mat("#f4e1b0", 0.6, emit=0.6))
isik("lambader_isik", "POINT", (A + 3.2, 0.7, 1.7), 60, "#ffd08a")
silindir("sehpa", (A - 1.2, 0.65, 0), (A - 1.2, 0.65, 0.5), 0.03, mat("#6b4423"), uclar=False); silindir("sehpa_ust", (A - 1.2, 0.65, 0.5), (A - 1.2, 0.65, 0.53), 0.25, mat("#8a5a32", 0.5), uclar=False)
for k, c in enumerate(("#e76f51", "#2a9d8f")): silindir("kupa", (A - 1.25 + k * 0.12, 0.6, 0.53), (A - 1.25 + k * 0.12, 0.6, 0.63), 0.04, mat(c, 0.4), uclar=False)
# --- B: dolu cadde (dükkân tenteleri, büfe, park etmiş araba, yaya geçidi, güvercinler)
dukkanlar = [(-8.5, "FIRIN", "#e76f51"), (-6.4, "ECZANE", "#2a9d8f"), (-4.3, "BAKKAL", "#e9c46a"), (-2.1, "KAFE", "#8e5aa8"),
             (0.2, "ÇİÇEK", "#f28482"), (2.4, "KIRTASİYE", "#457b9d"), (4.6, "BERBER", "#d62828"), (6.8, "MANAV", "#6a994e"), (8.9, "TERZİ", "#bc6c25")]
for dx_, ad_, c in dukkanlar:
    bx = B + dx_
    kutu("vitrin", (bx, 4.585, 0.75), (0.75, 0.01, 0.55), mat("#cde7f0", 0.15, emit=0.25), bevel=0)
    for k in range(4): kutu("tente_serit", (bx - 0.75 + k * 0.5 + 0.125, 4.35, 1.45), (0.125, 0.3, 0.02), mat(c if k % 2 == 0 else "#ffffff", 0.6), bevel=0, rot=(-20, 0, 0))
    kutu("tente_serit", (bx + 0.875 - 0.125, 4.35, 1.45), (0.125, 0.3, 0.02), mat(c, 0.6), bevel=0, rot=(-20, 0, 0))
    kutu("dukkan_tabela", (bx, 4.57, 1.82), (0.85, 0.02, 0.15), mat("#fdf6e3", 0.5), bevel=0.01)
    yazi(ad_, (bx, 4.54, 1.82), boy=0.17, renk=c, derinlik=0.01)
# park etmiş araba (karşı kaldırım önünde)
def araba(x, y, renk):
    g = bos("araba", (x, y, 0))
    kutu("araba_govde", (x, y, 0.42), (0.95, 0.42, 0.22), mat(renk, 0.25), parent=g, bevel=0.1)
    kutu("araba_kabin", (x - 0.1, y, 0.78), (0.55, 0.38, 0.18), mat(renk, 0.25), parent=g, bevel=0.1)
    kutu("araba_cam", (x - 0.1, y - 0.385, 0.79), (0.48, 0.01, 0.12), mat("#a8d8ea", 0.1, emit=0.2), parent=g, bevel=0)
    for wx in (-0.6, 0.6):
        silindir("araba_teker", (x + wx, y - 0.44, 0.2), (x + wx, y - 0.32, 0.2), 0.2, mat("#1e1e1e", 0.7), parent=g, uclar=False)
        silindir("araba_jant", (x + wx, y - 0.45, 0.2), (x + wx, y - 0.44, 0.2), 0.09, mat("#cccccc", 0.3, metal=0.6), parent=g, uclar=False)
    kure("araba_far", (x - 0.95, y - 0.25, 0.48), (0.03, 0.07, 0.05), mat("#fff6c0", emit=2.0), parent=g)
    return g
araba(B - 6.8, 3.4, "#e63946"); araba(B + 6.9, 3.45, "#ffb703")
for k in range(6): kutu("yaya_gecidi", (B + 4.2 + k * 0.32, 2.6, 0.009), (0.12, 1.0, 0.004), mat("#ffffff", 0.6), bevel=0)
# büfe (sol önde)
QX = B - 6.6
kutu("bufe", (QX, 0.9, 0.85), (0.55, 0.45, 0.85), mat("#2a9d8f", 0.45), bevel=0.04)
kutu("bufe_cam", (QX, 0.44, 1.15), (0.45, 0.01, 0.3), mat("#cde7f0", 0.15, emit=0.3), bevel=0)
kutu("bufe_tente", (QX, 0.35, 1.6), (0.62, 0.15, 0.04), mat("#e9c46a", 0.5), bevel=0.02, rot=(-15, 0, 0))
yazi("BÜFE", (QX, 0.43, 1.85), boy=0.18, renk="#ffffff", derinlik=0.015)
for k in range(5): kutu("gazete", (QX - 0.4 + k * 0.2, 0.42, 0.6), (0.08, 0.01, 0.11), mat(random.choice(("#ffffff", "#f1faee", "#ffe8d6")), 0.7), bevel=0)
# kaldırım ağaçları (saksılı) + yangın musluğu + saksı çiçekleri
for tx in (B + 4.8, B - 5.6):
    kutu("agac_saksi", (tx, 1.05, 0.15), (0.3, 0.3, 0.15), mat("#a5a58d", 0.8), bevel=0.02)
    silindir("k_agac_govde", (tx, 1.05, 0.3), (tx, 1.05, 1.7), 0.07, mat("#6b4423"), uclar=False)
    for dx_, dz_, r_ in [(0, 2.1, 0.55), (-0.35, 1.85, 0.4), (0.35, 1.9, 0.42), (0, 2.45, 0.38)]: kure("k_agac_yaprak", (tx + dx_, 1.05, dz_), (r_, r_ * 0.9, r_ * 0.85), mat("#4f9a46", 0.6, sss=0.05))
silindir("yangin_musl", (B + 3.6, 0.9, 0), (B + 3.6, 0.9, 0.45), 0.08, mat("#d62828", 0.35), uclar=False); kure("yangin_tepe", (B + 3.6, 0.9, 0.47), (0.085, 0.085, 0.06), mat("#d62828", 0.35))
for px_ in (B - 2.3, B + 1.0):
    silindir("cicek_saksi", (px_, 1.2, 0), (px_, 1.2, 0.3), 0.16, mat("#bc6c25", 0.7), uclar=False)
    for k in range(5): kure("saksi_cicek", (px_ + math.cos(k * 1.25) * 0.1, 1.2 + math.sin(k * 1.25) * 0.1, 0.36 + (k % 2) * 0.04), (0.06, 0.06, 0.05), mat(("#f28482", "#ffd166", "#ffffff")[k % 3], 0.6))
# güvercinler (ön kaldırım, gagalıyorlar)
for gx_, gy_ in ((B - 2.6, -1.3), (B + 2.7, -1.0), (B + 2.95, -1.4)):
    g = bos("guvercin", (gx_, gy_, 0)); gm_ = mat("#8d99ae", 0.6)
    kure("guv_govde", (gx_, gy_, 0.1), (0.1, 0.06, 0.06), gm_, parent=g); kure("guv_kafa", (gx_ - 0.09, gy_, 0.16), (0.04, 0.04, 0.04), mat("#6c7a8f", 0.5), parent=g)
    koni("guv_gaga", (gx_ - 0.135, gy_, 0.155), 0.01, 0.0, 0.03, mat("#f4a261"), parent=g, rot=(0, -90, 0))
    for kk in range(1, SON, 18): anahtar(g, kk, rot=(0, 0, 0)); anahtar(g, kk + 6, rot=(0, -25, 0)); anahtar(g, kk + 10, rot=(0, 0, 0))
# --- C: bilgi stüdyosu süsleri
kutu("poster", (C + 2.9, 1.17, 2.4), (0.45, 0.02, 0.6), mat("#264653", 0.6), bevel=0.01)
kutu("poster_pil", (C + 2.9, 1.15, 2.4), (0.18, 0.01, 0.35), mat("#3ddc84", 0.4, emit=0.6), bevel=0.01)
kutu("poster_pil_uc", (C + 2.9, 1.15, 2.8), (0.07, 0.01, 0.04), mat("#3ddc84", 0.4, emit=0.6), bevel=0)
kure("c_hali", (C, -0.2, 0.005), (1.8, 1.1, 0.008), mat("#2a9d8f", 0.9))
silindir("c_saksi", (C - 3.0, 0.6, 0), (C - 3.0, 0.6, 0.4), 0.2, mat("#e76f51", 0.6), uclar=False)
for dx_, dz_, r_ in [(0, 0.75, 0.3), (-0.18, 0.62, 0.22), (0.2, 0.65, 0.22), (0, 0.98, 0.2)]: kure("c_bitki", (C - 3.0 + dx_, 0.6, dz_), (r_, r_, r_ * 1.1), mat("#52b788", 0.6, sss=0.05))
kutu("c_sehpa", (C + 2.6, 0.5, 0.35), (0.35, 0.25, 0.35), mat("#8a5a32", 0.5), bevel=0.02)
for k, c in enumerate(("#6c757d", "#343a40", "#adb5bd")): kutu("eski_tel", (C + 2.4 + k * 0.2, 0.45, 0.82), (0.05, 0.03, 0.12 + k * 0.02), mat(c, 0.4), bevel=0.01)

# =============================== KARAKTERLER ===============================
t = karakter("tahsin", x=A - 0.3)
teyze = karakter("teyze", x=B - 1.45, y=0.15, sac="topuz", sac_renk="#8a8a8a", gomlek="#b5568f", sort="#3d4f7a", kravat="#b5568f", gozluk=False, boy=0.92)
genc = karakter("genc", x=B + 1.45, y=0.05, sac="kivircik", sac_renk="#2a1a10", gomlek="#ffb347", sort="#3d6fb5", kravat="#ffb347", gozluk=False, boy=0.86)
necati = karakter("necati", x=B - 2.4, y=OY + 0.05, sac="kep", sac_renk="#2f5f8f", gomlek="#dfe8f0", sort="#2f5f8f", kravat="#2f5f8f", gozluk=False, boy=0.72)
necati.kok.location.z = 0.32
_kl = bus.location.copy(); bus.location = (B, OY, 0); motor._upd()
necati.kok.parent = bus; necati.kok.matrix_parent_inverse = bus.matrix_world.inverted(); bus.location = _kl
tel_t = kucuk_telefon(t, "#e94f4f"); tel_y = kucuk_telefon(teyze, "#7a3ba8"); tel_g = kucuk_telefon(genc, "#222222")
gorunur(cocuklar(tel_t)[0], [(1, False)])
for o in cocuklar(tel_t): gorunur(o, [(1, False), (b(7), True)])

# ---- düğme (pil + kırmızı düğme, durakta Tahsin'in yanında belirir) ----
DGX = B + 0.95
dg = grup("dugmeli_pil", (DGX, -0.55, 0))
silindir("dp_ayak", (DGX, -0.55, 0), (DGX, -0.55, 0.9), 0.05, mat("#d9d9d9", 0.3, metal=0.5), parent=dg, uclar=False)
silindir("dp_pil", (DGX, -0.55, 0.9), (DGX, -0.55, 1.45), 0.17, mat("#3ddc84", 0.3, emit=0.8), parent=dg, uclar=False)
silindir("dp_kapak", (DGX, -0.55, 1.45), (DGX, -0.55, 1.5), 0.08, mat("#d9d9d9", 0.2, metal=0.6), parent=dg, uclar=False)
dugme = silindir("dp_dugme", (DGX, -0.55, 1.5), (DGX, -0.55, 1.6), 0.13, mat("#ff3030", 0.3, emit=0.7), parent=dg, uclar=False)
for o in cocuklar(dg): gorunur(o, [(1, False), (b(16) + 6, True)])
zipla_belir(dg, b(16) + 6, sure=10)
anahtar(dugme, b(17) - 1, olcek=(1, 1, 1)); anahtar(dugme, b(17) + 3, olcek=(1, 1, 0.3)); anahtar(dugme, b(17) + 10, olcek=(1, 1, 1))

# =============================== OYUN ===============================
for o in cocuklar(t2): pass
gorunur(t1, [(1, True), (b(5) + 4, False)]); gorunur(t2, [(1, False), (b(5) + 4, True)])
anahtar(t2, b(5) + 3, olcek=(1, 0.01, 1)); anahtar(t2, b(5) + 10, olcek=(1, 1, 1))
# pil telefona girer (P3), simge dolar
anahtar(pil, 1, loc=(MX - 0.45, 0.35, 0.79)); anahtar(pil, b(3), loc=(MX - 0.45, 0.35, 0.79))
anahtar(pil, b(3) + 8, loc=(MX - 0.2, 0.5, 1.4)); anahtar(pil, b(3) + 16, loc=(MX, 0.55, 1.1), olcek=1.0); anahtar(pil, b(3) + 20, olcek=0.001)
for k in range(1, b(3), 12): anahtar(pil_isik, k, olcek=(0.17, 0.17, 0.22)); anahtar(pil_isik, k + 6, olcek=(0.2, 0.2, 0.26))
gorunur(bos_cubuk, [(1, True), (b(4) - 2, False)])
for i, d in enumerate(dolu): gorunur(d, [(1, False), (b(4) - 2 + i * 3, True)])
gorunur(yuzde, [(1, False), (b(4) + 8, True)]); zipla_belir(yuzde, b(4) + 8)
anahtar(tel, b(5) + 12, olcek=1.0); anahtar(tel, b(6) + 2, olcek=1.08); anahtar(tel, b(6) + 8, olcek=1.0)

t.ifade(1, "sasirmis"); t.poz(1, "sasir", gecis=0); t.zipla(10, 0.3)
t.poz(b(1), "anlat"); t.ifade(b(1), "gulumse")
t.poz(b(2), "fikir"); t.ifade(b(2), "mutlu"); t.bak(b(2) + 4, -25)
t.yuru(b(3) - 6, b(3) + 10, A + 0.5); t.poz(b(3) + 4, "isaret_sag"); t.ifade(b(3), "dusunceli")
t.poz(b(4) + 6, "sasir"); t.ifade(b(4) + 6, "sasirmis"); t.bak(b(4) + 6, -20)
t.poz(b(5), "dusun"); t.ifade(b(5), "dusunceli"); t.bak(b(5), 15)
t.poz(b(6), "sevin"); t.ifade(b(6), "mutlu"); t.bak(b(6), 0); t.zipla(b(6) + 2, 0.4)
# durak
t.isinlan(b(7), B + 0.05, -0.2); t.poz(b(7), "sevin"); t.ifade(b(7), "mutlu")
for c in (teyze, genc): c.ifade(1, "duz"); c.poz(1, "tut", gecis=0)
for c in (teyze, genc): c.poz(b(7) + 2, "sevin"); c.ifade(b(7) + 2, "mutlu")
teyze.zipla(b(7) + 8, 0.3); genc.zipla(b(7) + 12, 0.4); t.zipla(b(7) + 16, 0.3)
teyze.poz(b(8), "anlat"); teyze.ifade(b(8), "gulumse"); genc.poz(b(8), "isaret_sag"); genc.ifade(b(8), "mutlu")
t.poz(b(9), "omuz_silk"); t.ifade(b(9), "gulumse")
for c in (teyze, genc): c.poz(b(10), "tut"); c.ifade(b(10), "duz")
t.poz(b(10) + 10, "tut"); t.ifade(b(10) + 10, "duz")
necati.ifade(1, "gulumse"); necati.poz(1, "tut", gecis=0)
necati.poz(b(12), "isaret_sol"); necati.ifade(b(12), "sasirmis")
necati.poz(b(13), "kizgin"); necati.ifade(b(13), "kizgin")
for k in (b(13) + 4, b(13) + 16): necati.zipla(k, 0.12)
necati.poz(b(14), "omuz_silk"); necati.ifade(b(14), "sikkin")
necati.poz(b(15), "uzgun"); necati.ifade(b(15), "uzgun")
for c in (t, teyze, genc): c.ifade(b(13), "gulumse")      # ekrana gülümsüyorlar, korna duyulmuyor
genc.bak(b(14), 10); teyze.bak(b(14), -6)
t.ifade(b(15) + 14, "sasirmis"); t.poz(b(15) + 14, "sasir"); t.bak(b(15) + 14, -30)
t.poz(b(16), "fikir"); t.ifade(b(16), "dusunceli"); t.bak(b(16), -20)
t.poz(b(16) + 30, "isaret_sag"); t.ifade(b(16) + 30, "mutlu")
t.poz(b(17) - 4, "isaret_ileri"); t.ifade(b(17), "mutlu")
for c in (teyze, genc): c.poz(b(17) + 4, "sasir"); c.ifade(b(17) + 4, "sasirmis"); c.bak(b(17) + 4, 0)
for c in (teyze, genc): c.poz(b(17) + 16, "sevin"); c.ifade(b(17) + 16, "mutlu")
teyze.zipla(b(17) + 16, 0.3); genc.zipla(b(17) + 18, 0.35)
# bilgi
t.isinlan(b(18), C - 0.15, -0.1); t.poz(b(18), "isaret_sag"); t.ifade(b(18), "gulumse"); t.bak(b(18), 0)
for o in cocuklar(tel_t): gorunur(o, [(b(18), False)])
t.poz(b(19) + 40, "isaret_sol"); t.ifade(b(19) + 40, "sasirmis")
t.poz(b(20), "anlat"); t.ifade(b(20), "gulumse")
t.poz(b(21), "omuz_silk"); t.ifade(b(21), "dusunceli")
t.nefes(1, SON); teyze.nefes(1, SON); genc.nefes(1, SON); necati.nefes(1, SON)
t.konus(SES, 0, SURE)

# =============================== KAMERA ===============================
def cek(k0, k1, cekim, hedef, aci=0, z=None, oran=0.9):
    kamera_cek(k0, cekim, hedef, aci=aci, z_hedef=z); kamera_it(k0, k1, oran)
cek(1, b(1), "genis", (A + 0.3, 0), aci=-6, z=1.8, oran=0.88)
cek(b(1), b(2), "orta", (A + 0.2, 0), aci=-14, z=1.7)
cek(b(2), b(3), "genis", (A + 0.4, 0), aci=12, z=1.6)
cek(b(3), b(4) + 4, "orta", (A + 0.9, 0.2), aci=18, z=1.3)
cek(b(4) + 4, b(5), "yakin", (MX, 0.45), aci=8, z=1.25, oran=0.95)
cek(b(5), b(6), "orta", (A - 0.05, 0.3), aci=-4, z=2.3)
cek(b(6), b(7), "genis", (A + 0.4, 0), aci=4, z=1.8, oran=0.88)
cek(b(7), b(8), "cok_genis", (B, 0.5), aci=-8, z=1.9)
cek(b(8), b(10), "genis", (B + 0.6, 0), aci=12, z=1.4)
cek(b(10), b(11), "orta", (B - 0.4, 0), aci=-12, z=1.5)
cek(b(11), b(13), "cok_genis", (B, 0.8), aci=6, z=1.8, oran=0.92)
cek(b(13), b(14), "orta", (B - 1.8, OY), aci=-22, z=1.7)
cek(b(14), b(15), "genis", (B + 0.3, 0), aci=-10, z=1.6)
cek(b(15), b(16), "cok_genis", (B - 1.0, 0.8), aci=-4, z=1.8, oran=0.95)
cek(b(16), b(17), "orta", (B + 0.4, -0.3), aci=14, z=1.6)
cek(b(17), b(18), "genis", (B, 0), aci=-4, z=1.8, oran=0.85)
cek(b(18), b(20), "genis", (C, 0), aci=-6, z=1.5)
cek(b(20), b(21), "orta", (C + 0.6, 0), aci=12, z=1.4)
cek(b(21), SON, "genis", (C, 0), aci=4, z=1.6, oran=0.88)

if "--kare" in sys.argv:
    for k in sys.argv[sys.argv.index("--kare") + 1].split(","): kare_al(os.path.join(W, f"kare_{int(k):04d}.png"), int(k))
if "--kontak" in sys.argv:
    ks = [b(i) + 10 for i in range(len(PH))]
    for k in ks: kare_al(os.path.join(W, "kontak", f"k_{k:04d}.png"), k)
if "--render" in sys.argv:
    render_et(os.path.join(W, "kareler"))
