"""Tuhaf Tahsin v3: animasyon filmi tarzı (kil değil) karakter + detaylı atölye. python3 tahsin_v3.py cikti.png"""
import sys, os, math, random
sys.path.insert(0, "/home/claude/tuhaf-tahsin-videolar/tahsin3d")
os.environ.setdefault("RES", "540"); os.environ.setdefault("SAMPLES", "48")
import motor
from motor import *
import bpy
from mathutils import Vector, Euler

OUT = sys.argv[1]
random.seed(11)
yeni_sahne(3, arka="#2a1a12")
S = bpy.context.scene

def ss(o, lv=1):
    md = o.modifiers.new("ss", "SUBSURF"); md.levels = lv; md.render_levels = lv; return o

def cizgili(ad="cizgili", r1="#f2efe8", r2="#2f3a56", periyot=0.075):
    """Dünya Z'sine göre yatay çizgili kumaş (gömlek)."""
    m = bpy.data.materials.new(ad); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value = 0.75; b.inputs["Sheen Weight"].default_value = 0.4
    g = nt.nodes.new("ShaderNodeNewGeometry"); sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    mu = nt.nodes.new("ShaderNodeMath"); mu.operation = "MULTIPLY"; mu.inputs[1].default_value = 2 * math.pi / periyot
    si = nt.nodes.new("ShaderNodeMath"); si.operation = "SINE"
    gt = nt.nodes.new("ShaderNodeMath"); gt.operation = "GREATER_THAN"; gt.inputs[1].default_value = 0.0
    mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"
    mx.inputs[6].default_value = (*srgb(r1), 1); mx.inputs[7].default_value = (*srgb(r2), 1)
    L = nt.links.new
    L(g.outputs["Position"], sep.inputs[0]); L(sep.outputs["Z"], mu.inputs[0]); L(mu.outputs[0], si.inputs[0]); L(si.outputs[0], gt.inputs[0])
    L(gt.outputs[0], mx.inputs[0]); L(mx.outputs[2], b.inputs["Base Color"])
    return m

def kot():
    m = bpy.data.materials.new("kot"); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 180; n.inputs["Detail"].default_value = 4
    cr = nt.nodes.new("ShaderNodeValToRGB"); cr.color_ramp.elements[0].color = (*srgb("#1f2633"), 1); cr.color_ramp.elements[1].color = (*srgb("#3a4560"), 1)
    nt.links.new(n.outputs["Fac"], cr.inputs[0]); nt.links.new(cr.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = 0.85
    return m

TEN = mat("#e8b08c", 0.45, sss=0.2); TEN2 = mat("#ee9f86", 0.5, sss=0.2)
SAC = mat("#d2541a", 0.45, sss=0.08); SAC2 = mat("#e8702a", 0.45, sss=0.08)
GOM = cizgili(); KOT = kot(); AYK = mat("#7a4524", 0.35); KOYU = mat("#1b1412", 0.3)

# =============================== KARAKTER ===============================
def uzuv(a, b, r, m, r2=None):
    o = silindir("uzuv", a, b, r, m, uclar=False, seg=24)
    if r2: kure("eklem", b, (r2, r2, r2), m)
    kure("eklem", a, (r, r, r), m); kure("eklem", b, (r, r, r), m)
    return o

def el(p, yon=(0, -1, 0), m=TEN):
    p = Vector(p); kure("el", p, (0.06, 0.045, 0.07), m)
    kure("basparmak", p + Vector((0.035, -0.03, 0.02)), (0.02, 0.02, 0.03), m)

def tahsin(x=0, y=0):
    # bacaklar + ayakkabı
    for s in (-1, 1):
        uzuv((x + 0.1 * s, y, 0.86), (x + 0.115 * s, y, 0.14), 0.072, KOT)
        silindir("pacha", (x + 0.115 * s, y, 0.1), (x + 0.115 * s, y, 0.18), 0.082, KOT, uclar=False)
        ss(kure("ayakkabi", (x + 0.12 * s, y - 0.06, 0.06), (0.085, 0.16, 0.065), AYK))
        kutu("taban", (x + 0.12 * s, y - 0.06, 0.012), (0.085, 0.16, 0.012), mat("#e8dcc8", 0.6), bevel=0.01)
    kure("kalca", (x, y, 0.88), (0.2, 0.14, 0.12), KOT)
    # gövde (çizgili)
    kure("govde", (x, y, 1.1), (0.22, 0.15, 0.3), GOM)
    kure("omuzlar", (x, y, 1.3), (0.24, 0.14, 0.1), GOM)
    halka("yaka", (x, y - 0.01, 1.41), 0.075, 0.018, mat("#2f3a56", 0.7), rot=(0, 0, 0))
    silindir("boyun", (x, y, 1.36), (x, y, 1.5), 0.06, TEN, uclar=False)
    # kollar: sağ kol (ekranda solda) çubuğu kaldırıyor, sol el belde
    sh_r, el_r, h_r = Vector((x - 0.23, y, 1.32)), Vector((x - 0.36, y - 0.08, 1.06)), Vector((x - 0.3, y - 0.26, 1.2))
    uzuv(sh_r, el_r, 0.058, GOM); uzuv(el_r, h_r - Vector((0, -0.02, 0.03)), 0.052, GOM)
    el(h_r)
    silindir("cubuk", h_r + Vector((0.05, 0.05, -0.12)), h_r + Vector((-0.3, -0.22, 0.6)), 0.011, mat("#6b4423", 0.5), uclar=True)
    sh_l, el_l, h_l = Vector((x + 0.23, y, 1.32)), Vector((x + 0.38, y + 0.02, 1.08)), Vector((x + 0.24, y - 0.06, 0.93))
    uzuv(sh_l, el_l, 0.058, GOM); uzuv(el_l, h_l + Vector((0.02, 0, 0.03)), 0.052, GOM)
    el(h_l)
    # kafa
    HZ = 1.8
    ss(kure("kafa", (x, y, HZ), (0.34, 0.31, 0.37), TEN))
    for s in (-1, 1):
        ss(kure("kulak", (x + 0.335 * s, y + 0.02, HZ - 0.02), (0.055, 0.035, 0.085), TEN))
    ss(kure("burun", (x, y - 0.315, HZ - 0.06), (0.058, 0.05, 0.048), TEN2))
    EZ, EX = HZ + 0.04, 0.125
    for s in (-1, 1):
        ex = x + EX * s
        kure("goz_aki", (ex, y - 0.25, EZ), (0.085, 0.06, 0.095), mat("#fbfbf8", 0.15))
        kure("iris", (ex, y - 0.304, EZ - 0.005), (0.052, 0.02, 0.058), mat("#5a9a4a", 0.2))
        kure("bebek", (ex, y - 0.318, EZ - 0.005), (0.026, 0.01, 0.03), mat("#0b0b0b", 0.1))
        kure("parlama", (ex + 0.02, y - 0.327, EZ + 0.022), (0.013, 0.004, 0.015), mat("#ffffff", 0.1, emit=3.0))
        kure("kapak", (ex, y - 0.252, EZ + 0.045), (0.092, 0.066, 0.058), TEN)       # üst göz kapağı
        silindir("kas", (ex - 0.065, y - 0.3, EZ + 0.13 - 0.01 * s), (ex + 0.065, y - 0.3, EZ + 0.14 + 0.01 * s), 0.014, SAC)
        halka("gozluk", (ex, y - 0.345, EZ), 0.11, 0.009, KOYU, rot=(90, 0, 0))
        silindir("sap", (x + 0.235 * s, y - 0.34, EZ + 0.01), (x + 0.33 * s, y - 0.02, EZ - 0.01), 0.008, KOYU, uclar=False)
        kure("yanak", (x + 0.2 * s, y - 0.25, HZ - 0.1), (0.06, 0.02, 0.04), mat("#f2a08c", 0.5, sss=0.2))
        for k in range(4):   # çiller
            kure("cil", (x + (0.16 + (k % 2) * 0.04) * s, y - 0.272 - k * 0.002, HZ - 0.06 - (k // 2) * 0.035), (0.008, 0.004, 0.008), mat("#c97a4a", 0.6))
    silindir("kopru", (x - 0.015, y - 0.35, EZ + 0.01), (x + 0.015, y - 0.35, EZ + 0.01), 0.008, KOYU, uclar=False)
    halka("gulus", (x, y - 0.29, HZ - 0.17), 0.075, 0.015, mat("#5a2020", 0.4), yarim="alt")
    kure("agiz_ic", (x, y - 0.287, HZ - 0.2), (0.055, 0.02, 0.025), mat("#5a2020", 0.4))
    kutu("disler", (x, y - 0.3, HZ - 0.185), (0.04, 0.006, 0.01), mat("#ffffff", 0.3), bevel=0.004)
    # saç: alev gibi yukarı kalkan turuncu tutamlar
    ss(kure("sac_kapak", (x, y + 0.03, HZ + 0.17), (0.35, 0.32, 0.23), SAC))
    for s in (-1, 1): ss(kure("favori", (x + 0.31 * s, y + 0.02, HZ + 0.1), (0.07, 0.12, 0.12), SAC))
    tutamlar = [(-0.27, -0.05, -42, 0.36), (-0.17, -0.12, -24, 0.48), (-0.06, -0.15, -8, 0.55), (0.06, -0.14, 9, 0.52), (0.17, -0.1, 25, 0.47),
                (0.27, -0.03, 42, 0.37), (-0.2, 0.12, -30, 0.42), (0.0, 0.1, 2, 0.5), (0.2, 0.12, 30, 0.42), (-0.1, 0.0, -15, 0.5), (0.11, 0.02, 16, 0.5)]
    for (dx, dy, ay, h) in tutamlar:
        ax = -12 if dy < 0 else 14
        a, b_ = math.radians(ax), math.radians(ay)
        d = Vector((math.cos(a) * math.sin(b_), -math.sin(a), math.cos(a) * math.cos(b_)))
        taban = Vector((x + dx, y + dy, HZ + 0.25 - abs(dx) * 0.3))
        h = h * 1.45; o = koni("tutam", taban + d * h / 2, 0.14, 0.0, h, SAC2 if abs(dx) < 0.12 else SAC, rot=(ax, ay, 0), seg=16); ss(o, 1)

# =============================== ATÖLYE ===============================
TAHTA = mat("#8a5a32", 0.6); TAHTA2 = mat("#6e4526", 0.6); METAL = mat("#9aa0a6", 0.3, metal=0.8); PIRINC = mat("#b08a4a", 0.35, metal=0.8)
def tugla_mat():
    m = bpy.data.materials.new("tugla_v3"); m.use_nodes = True; nt = m.node_tree; pb = nt.nodes["Principled BSDF"]
    g = nt.nodes.new("ShaderNodeNewGeometry"); sp = nt.nodes.new("ShaderNodeSeparateXYZ"); cb = nt.nodes.new("ShaderNodeCombineXYZ")
    bk = nt.nodes.new("ShaderNodeTexBrick"); bk.offset = 0.5; bk.inputs["Scale"].default_value = 2.4
    bk.inputs["Color1"].default_value = (*srgb("#8c3f27"), 1); bk.inputs["Color2"].default_value = (*srgb("#6a2c1b"), 1)
    bk.inputs["Mortar"].default_value = (*srgb("#a8957c"), 1); bk.inputs["Mortar Size"].default_value = 0.018; bk.inputs["Bias"].default_value = 0.0
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 25; nz.inputs["Detail"].default_value = 6
    mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = 0.35
    L = nt.links.new
    L(g.outputs["Position"], sp.inputs[0]); L(sp.outputs["X"], cb.inputs["X"]); L(sp.outputs["Z"], cb.inputs["Y"]); L(cb.outputs[0], bk.inputs["Vector"])
    L(bk.outputs["Color"], mx.inputs[6]); L(nz.outputs["Color"], mx.inputs[7]); L(mx.outputs[2], pb.inputs["Base Color"])
    bu = nt.nodes.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = 0.6; bu.invert = True
    L(bk.outputs["Fac"], bu.inputs["Height"]); L(bu.outputs["Normal"], pb.inputs["Normal"]); pb.inputs["Roughness"].default_value = 0.85
    return m
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 1.6, 4.2), rotation=(math.radians(90), 0, 0))
_d = bpy.context.object; _d.scale = (12, 10, 1); _d.data.materials.append(tugla_mat())
zemin(0, "ahsap", gen=8, der=10)

def disli(x, y, z, R, m=PIRINC, dis=14, kalin=0.035):
    silindir("disli", (x, y - kalin, z), (x, y + kalin, z), R * 0.82, m, uclar=False, seg=32)
    for k in range(dis):
        a = 2 * math.pi * k / dis
        kutu("dis", (x + math.cos(a) * R * 0.9, y, z + math.sin(a) * R * 0.9), (R * 0.1, kalin * 0.9, R * 0.12), m, bevel=0.003, rot=(0, -math.degrees(a), 0))
    silindir("disli_gobek", (x, y - kalin - 0.01, z), (x, y + kalin, z), R * 0.25, mat("#3a3430", 0.4, metal=0.6), uclar=False)

# duvarda büyük dişliler
for (gx, gz, r) in [(-1.6, 3.0, 0.32), (-1.05, 2.7, 0.22), (-1.2, 3.45, 0.17), (1.7, 3.1, 0.28), (1.25, 3.4, 0.16), (-1.5, 2.45, 0.12)]: disli(gx, 1.55, gz, r)
# kapı (ortada, Tahsin'in arkasında)
kutu("kapi_kasa", (0.15, 1.57, 1.15), (0.6, 0.03, 1.2), mat("#3c4146", 0.5), bevel=0.02)
kutu("kapi", (0.15, 1.54, 1.12), (0.5, 0.02, 1.12), mat("#5b6168", 0.55), bevel=0.02)
for zz in (0.65, 1.55): kutu("kapi_panel", (0.15, 1.515, zz), (0.38, 0.008, 0.33), mat("#666d75", 0.55), bevel=0.02)
kure("kapi_tokmak", (0.52, 1.49, 1.12), (0.04, 0.03, 0.04), PIRINC)
# tabela
kutu("tabela", (0.15, 1.52, 3.05), (0.72, 0.04, 0.2), TAHTA, bevel=0.03)
yazi("ATÖLYE", (0.15, 1.465, 3.04), boy=0.24, renk="#f3e2c0", derinlik=0.015)
# sol raflar + ıvır zıvır
for z in (1.15, 1.65, 2.15):
    kutu("raf", (-2.05, 1.35, z), (0.85, 0.22, 0.025), TAHTA2)
    for k in range(7):
        px = -2.8 + k * 0.24 + random.uniform(-0.03, 0.03); t = random.random()
        if t < 0.3: disli(px, 1.3, z + 0.12, 0.09, random.choice((PIRINC, METAL)))
        elif t < 0.55: silindir("kavanoz", (px, 1.3, z + 0.02), (px, 1.3, z + 0.2), 0.06, mat(random.choice(("#c9a86a", "#7aa0b8", "#a86a4a")), 0.3, metal=0.4), uclar=False)
        elif t < 0.8: kutu("kutu", (px, 1.3, z + 0.1), (0.08, 0.08, 0.08), mat(random.choice(("#7a3b2a", "#3b5a7a", "#c98a3a", "#4a6b3a")), 0.6), bevel=0.01)
        else:
            silindir("anten", (px, 1.3, z + 0.02), (px, 1.3, z + 0.3), 0.01, METAL); kure("anten_top", (px, 1.3, z + 0.3), (0.03, 0.03, 0.03), mat("#e94f4f", 0.3, emit=1.5))
for k in range(5): kutu("kitap", (-1.45 + k * 0.06, 1.3, 1.25), (0.025, 0.1, 0.1 + (k % 2) * 0.02), mat(("#7a2a2a", "#2a4a7a", "#2a6a4a")[k % 3], 0.6))
# sağda şema panosu (kara tahta, beyaz çizim)
kutu("pano_cerceve", (1.85, 1.56, 1.9), (0.62, 0.03, 0.55), TAHTA, bevel=0.02)
kutu("pano", (1.85, 1.53, 1.9), (0.56, 0.01, 0.49), mat("#1f2a30", 0.8), bevel=0)
TEB = mat("#e8eef0", 0.6, emit=0.15)
for (a, b_) in [((1.45, 2.2), (1.95, 2.2)), ((1.45, 2.2), (1.45, 1.75)), ((1.45, 1.75), (1.95, 1.75)), ((1.95, 1.75), (1.95, 2.2)), ((2.05, 1.6), (2.3, 1.6)), ((1.5, 1.55), (1.85, 1.55))]:
    silindir("cizim", (a[0], 1.515, a[1]), (b_[0], 1.515, b_[1]), 0.006, TEB, uclar=False)
for (cx, cz, r) in [(1.7, 1.98, 0.13), (2.15, 1.95, 0.1), (2.2, 1.9, 0.05), (1.6, 1.45, 0.07)]: halka("cizim_halka", (cx, 1.515, cz), r, 0.005, TEB)
# sağ arka tezgâh + makine
kutu("yan_tezgah", (2.2, 1.0, 0.45), (0.8, 0.4, 0.45), TAHTA2, bevel=0.02)
kutu("makine", (2.0, 1.0, 1.05), (0.25, 0.2, 0.15), mat("#4a5a4a", 0.4, metal=0.3)); silindir("makine_kol", (2.0, 0.85, 1.2), (2.0, 0.85, 1.5), 0.03, METAL)
disli(2.45, 0.95, 1.1, 0.14, METAL)
# kırmızı takım dolabı
kutu("takim_dolabi", (1.55, -0.35, 0.42), (0.38, 0.28, 0.42), mat("#c0392b", 0.35), bevel=0.03)
for k in range(4):
    kutu("cekmece_cizgi", (1.55, -0.635, 0.15 + k * 0.2), (0.35, 0.005, 0.006), mat("#7a1f17", 0.4), bevel=0)
    kutu("cekmece_kulp", (1.55, -0.645, 0.22 + k * 0.2), (0.1, 0.01, 0.012), METAL, bevel=0.003)
# sarkan lamba
silindir("kablo", (0.1, 0.0, 4.8), (0.1, 0.0, 3.95), 0.008, KOYU, uclar=False)
koni("abajur", (0.1, 0.0, 3.85), 0.28, 0.06, 0.2, mat("#2f3a30", 0.4, metal=0.5), seg=32)
kure("ampul", (0.1, 0.0, 3.72), (0.07, 0.07, 0.07), mat("#fff1c4", 0.2, emit=12.0))
# ön tezgâh (kadrajın altı) + aletler
TZ = -0.18
kutu("tezgah", (0.0, -1.5, 0.62), (2.4, 0.45, 0.05), TAHTA, bevel=0.02)
for lx in (-2.2, 2.2): kutu("tezgah_ayak", (lx, -1.5, 0.3), (0.06, 0.4, 0.3), TAHTA2, bevel=0.01)
kutu("kagit", (0.25, -1.48, 0.676), (0.38, 0.27, 0.003), mat("#f2ead8", 0.8), bevel=0, rot=(0, 0, -8))
for k in range(5): silindir("kagit_cizgi", (0.0 + k * 0.08, -1.62 + k * 0.03, 0.681), (0.25 + k * 0.08, -1.4 + k * 0.02, 0.681), 0.003, mat("#3a4a6a"), uclar=False)
def anahtar_alet(x, y, rot):
    g = bos("ingiliz", (x, y, 0.69))
    silindir("ia_sap", (x - 0.18, y, 0.69), (x + 0.18, y, 0.69), 0.018, METAL, parent=g)
    halka("ia_ag", (x + 0.21, y, 0.69), 0.04, 0.014, METAL, parent=g, rot=(0, 0, 0))
    g.rotation_euler = (0, 0, math.radians(rot))
anahtar_alet(-0.55, -1.45, 20); anahtar_alet(0.8, -1.65, -35)
for (px, py, r, renk) in [(-1.1, -1.55, 70, "#e9b23a"), (-0.9, -1.35, -20, "#c0392b"), (1.2, -1.4, 40, "#2f6fb0")]:
    a = math.radians(r); d = Vector((math.cos(a), math.sin(a), 0))
    p0 = Vector((px, py, 0.695)); silindir("tornavida_sap", p0, p0 + d * 0.12, 0.025, mat(renk, 0.35)); silindir("tornavida_uc", p0 + d * 0.12, p0 + d * 0.28, 0.007, METAL)
for k in range(2): silindir("pense", (-0.3 + k * 0.04, -1.75, 0.69), (-0.05 + k * 0.08, -1.62, 0.69), 0.015, mat("#c0392b", 0.4))
kutu("mengene", (-1.5, -1.45, 0.77), (0.12, 0.1, 0.1), mat("#3a4a5a", 0.4, metal=0.5)); silindir("mengene_mil", (-1.5, -1.62, 0.77), (-1.5, -1.8, 0.77), 0.015, METAL)
disli(1.55, -1.5, 0.75, 0.08, PIRINC); disli(-0.75, -1.7, 0.72, 0.06, METAL)
for k in range(6): kure("civata", (0.6 + random.uniform(-0.2, 0.2), -1.75 + random.uniform(-0.05, 0.1), 0.685), (0.015, 0.015, 0.015), METAL)


# alet panosu (sağ üst) + sol alt varil/kutular
kutu("pano2", (2.75, 1.56, 1.0), (0.5, 0.02, 0.45), mat("#c9a26a", 0.7), bevel=0.01)
for k in range(5):
    px = 2.4 + k * 0.17; silindir("asili_alet", (px, 1.5, 1.3), (px, 1.5, 0.85 + (k % 2) * 0.1), 0.015 + (k % 3) * 0.005, random.choice((METAL, mat("#c0392b", 0.4), mat("#2f6fb0", 0.4))))
    kure("asili_kanca", (px, 1.52, 1.32), (0.015, 0.015, 0.015), METAL)
silindir("varil", (-2.2, 0.3, 0), (-2.2, 0.3, 0.75), 0.3, mat("#3d5a7a", 0.45, metal=0.3), uclar=False)
for z in (0.2, 0.55): halka("varil_cember", (-2.2, 0.3, z), 0.305, 0.012, mat("#2a3d52", 0.4, metal=0.4), rot=(0, 0, 0))
kutu("sandik", (-1.6, 0.6, 0.25), (0.3, 0.25, 0.25), TAHTA2, bevel=0.02); kutu("sandik2", (-1.55, 0.6, 0.68), (0.22, 0.2, 0.18), TAHTA, bevel=0.02)
disli(-1.55, 0.38, 0.72, 0.1, PIRINC)

tahsin(0, -0.15)

# =============================== IŞIK + KAMERA ===============================
for L in [o for o in bpy.data.objects if o.type == "LIGHT"]: bpy.data.objects.remove(L)
isik("lamba_spot", "SPOT", (0.1, 0.0, 3.68), 850, "#ffc985", hedef=(0.0, -0.4, 0.8), aci=95)
isik("lamba_nokta", "POINT", (0.1, 0.0, 3.6), 60, "#ffcf8f")
isik("ana", "AREA", (-2.2, -3.2, 3.0), 200, "#ffd2a0", 2.5, (0, 0, 1.5))
isik("dolgu", "AREA", (2.6, -3.0, 1.6), 90, "#b8ccff", 3, (0, 0, 1.4))
isik("kontur", "AREA", (1.4, 1.0, 3.0), 420, "#ffb070", 1.5, (0, -0.15, 1.9))
isik("kontur2", "AREA", (-1.4, 1.0, 2.6), 200, "#ffcf9a", 1.5, (0, -0.15, 1.8))
isik("duvar_yikama", "AREA", (0, -1.0, 3.8), 60, "#ffb878", 4, (0, 1.6, 2.0))
w = S.world.node_tree.nodes["Background"]; w.inputs["Color"].default_value = (*srgb("#3a2618"), 1); w.inputs["Strength"].default_value = 0.4
S.view_settings.view_transform = "AgX"; S.view_settings.look = "AgX - Punchy"; S.view_settings.exposure = -0.2
S.cycles.max_bounces = 4; S.cycles.diffuse_bounces = 3; S.cycles.glossy_bounces = 2
cam = S.camera; hedef = Vector((0.0, -0.15, 1.72)); cam.location = (0.12, -4.8, 1.85); cam.data.lens = 33
cam.rotation_euler = (hedef - cam.location).to_track_quat("-Z", "Y").to_euler()
cam.data.dof.use_dof = True; cam.data.dof.focus_distance = (hedef - Vector(cam.location)).length; cam.data.dof.aperture_fstop = 3.5
if "--kaydet" in sys.argv: kaydet(OUT.replace(".png", ".blend"))
S.cycles.samples = int(os.environ.get("SAMPLES", "48"))
kare_al(OUT, 1)
