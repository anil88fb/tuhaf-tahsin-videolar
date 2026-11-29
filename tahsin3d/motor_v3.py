"""Tuhaf Tahsin v3 karakteri (2026-11-29, kullanıcı kararı: kil değil, animasyon filmi tarzı).
motor.py'nin Karakter arayüzünü korur (poz, ifade, bak, zipla, yuru, isinlan, nefes, konus) — bölüm betikleri aynen çalışır.
Kullanım:  from motor import *;  from motor_v3 import karakter   (motor'un karakter'ini ezer)
Görünüş: alev gibi yukarı kalkan yumuşak turuncu tutamlı saç, yuvarlak ince gözlük, yeşil gözler, çiller,
lacivert-beyaz çizgili kazak, koyu kot, kahverengi ayakkabı."""
import math, random
import bpy
from mathutils import Vector
import motor
from motor import kure, kutu, silindir, koni, halka, bos, mat, gorunur, srgb, anahtar, _set


def _ss(o, lv=1):
    md = o.modifiers.new("ss", "SUBSURF"); md.levels = lv; md.render_levels = lv; return o


def _cizgili(ad, uzay, r1="#f2efe8", r2="#2f3a56", periyot=0.075):
    """Çizgili kumaş; çizgiler 'uzay' nesnesine yapışık (kol kalkınca çizgi de döner)."""
    m = bpy.data.materials.new(ad); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value = 0.75; b.inputs["Sheen Weight"].default_value = 0.4
    tc = nt.nodes.new("ShaderNodeTexCoord"); tc.object = uzay; sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    mu = nt.nodes.new("ShaderNodeMath"); mu.operation = "MULTIPLY"; mu.inputs[1].default_value = 2 * math.pi / periyot
    si = nt.nodes.new("ShaderNodeMath"); si.operation = "SINE"
    gt = nt.nodes.new("ShaderNodeMath"); gt.operation = "GREATER_THAN"; gt.inputs[1].default_value = 0.0
    mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"
    mx.inputs[6].default_value = (*srgb(r1), 1); mx.inputs[7].default_value = (*srgb(r2), 1)
    L = nt.links.new
    L(tc.outputs["Object"], sep.inputs[0]); L(sep.outputs["Z"], mu.inputs[0]); L(mu.outputs[0], si.inputs[0]); L(si.outputs[0], gt.inputs[0])
    L(gt.outputs[0], mx.inputs[0]); L(mx.outputs[2], b.inputs["Base Color"])
    return m


def _kumas(renk, ad="kumas", gurultu=180):
    m = bpy.data.materials.new(ad); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = gurultu; n.inputs["Detail"].default_value = 4
    cr = nt.nodes.new("ShaderNodeValToRGB"); c = srgb(renk)
    cr.color_ramp.elements[0].color = (*(x * 0.75 for x in c), 1); cr.color_ramp.elements[1].color = (*(min(1, x * 1.15) for x in c), 1)
    nt.links.new(n.outputs["Fac"], cr.inputs[0]); nt.links.new(cr.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = 0.85
    b.inputs["Sheen Weight"].default_value = 0.3
    return m


class KarakterV3(motor.Karakter):
    def __init__(self, ad, x=0, y=0, sac="tahsin", ten="#e8b08c", gomlek="cizgili", sort="#2a3448", kravat=None,
                 sac_renk="#d2541a", bacak=None, gozluk=True, boy=1.0, yuz=None, goz="#5a9a4a", cil=None, ayakkabi="#7a4524"):
        self.ad = ad; self._ifade = None; self._agiz_durum = {}
        X, Y = x, y
        SK = mat(ten, 0.45, sss=0.2); SK2 = mat(_koyulas(ten, 0.92), 0.5, sss=0.2)
        HR = mat(sac_renk, 0.45, sss=0.08); HR2 = mat(_acil(sac_renk, 1.12), 0.45, sss=0.08)
        DK = mat("#1b1412", 0.3); KOT = _kumas(sort, f"{ad}_pantolon")
        self.kok = bos(f"{ad}_kok", (X, Y, 0)); R = self.kok
        self.govde = bos(f"{ad}_govde", (X, Y, 0.95), R)
        self.kafa = bos(f"{ad}_kafa", (X, Y, 1.45), self.govde)
        GOM = _cizgili(f"{ad}_kazak", self.govde) if gomlek == "cizgili" else _kumas(gomlek, f"{ad}_gomlek", 90)
        # bacaklar (kalça pivotu)
        self.bacak = {}
        for s in (-1, 1):
            h = bos(f"{ad}_kalca{s}", (X + 0.1 * s, Y, 0.86), self.govde)
            silindir(f"{ad}_bacak{s}", (X + 0.1 * s, Y, 0.88), (X + 0.112 * s, Y, 0.14), 0.072, KOT, h)
            silindir(f"{ad}_pacha{s}", (X + 0.112 * s, Y, 0.1), (X + 0.112 * s, Y, 0.19), 0.082, KOT, h, uclar=False)
            _ss(kure(f"{ad}_ayak{s}", (X + 0.115 * s, Y - 0.06, 0.06), (0.085, 0.16, 0.065), mat(ayakkabi, 0.35), h))
            kutu(f"{ad}_taban{s}", (X + 0.115 * s, Y - 0.06, 0.012), (0.085, 0.16, 0.012), mat("#e8dcc8", 0.6), h, bevel=0.01)
            self.bacak[s] = h
        kure(f"{ad}_kalca", (X, Y, 0.9), (0.2, 0.14, 0.12), KOT, self.govde)
        kure(f"{ad}_govde_m", (X, Y, 1.1), (0.22, 0.15, 0.3), GOM, self.govde)
        kure(f"{ad}_omuzlar", (X, Y, 1.29), (0.24, 0.14, 0.1), GOM, self.govde)
        halka(f"{ad}_yaka", (X, Y - 0.01, 1.4), 0.075, 0.018, mat("#2f3a56" if gomlek == "cizgili" else _koyulas(gomlek, 0.7), 0.7), self.govde, rot=(0, 0, 0))
        silindir(f"{ad}_boyun", (X, Y, 1.35), (X, Y, 1.5), 0.06, SK, self.govde, uclar=False)
        # kollar (omuz pivotu; dinlenmede aşağı sarkar)
        self.kol = {}
        for s in (-1, 1):
            sh = bos(f"{ad}_omuz{s}", (X + 0.23 * s, Y, 1.32), self.govde)
            KM = _cizgili(f"{ad}_kol{s}", sh) if gomlek == "cizgili" else GOM
            kure(f"{ad}_omuz_top{s}", (X + 0.23 * s, Y, 1.32), (0.065, 0.065, 0.065), KM, sh)
            silindir(f"{ad}_kol{s}", (X + 0.23 * s, Y, 1.32), (X + 0.28 * s, Y, 0.95), 0.056, KM, sh)
            kure(f"{ad}_el{s}", (X + 0.29 * s, Y - 0.01, 0.88), (0.06, 0.045, 0.072), SK, sh)
            kure(f"{ad}_basparmak{s}", (X + 0.27 * s, Y - 0.05, 0.9), (0.02, 0.02, 0.032), SK, sh)
            self.kol[s] = sh
        # kafa
        H = self.kafa; HZ = 1.8
        _ss(kure(f"{ad}_kafa_m", (X, Y, HZ), (0.34, 0.31, 0.37), SK, H))
        for s in (-1, 1): _ss(kure(f"{ad}_kulak{s}", (X + 0.335 * s, Y + 0.02, HZ - 0.02), (0.055, 0.035, 0.085), SK, H))
        _ss(kure(f"{ad}_burun", (X, Y - 0.315, HZ - 0.06), (0.058, 0.05, 0.048), SK2, H))
        EZ, EX = HZ + 0.04, 0.125; self.yuz = {}
        IR = mat(goz, 0.2); BEYAZ = mat("#fbfbf8", 0.15)
        for s in (-1, 1):
            ex = X + EX * s
            aki = kure(f"{ad}_goz_aki{s}", (ex, Y - 0.25, EZ), (0.085, 0.06, 0.095), BEYAZ, H)
            iris = kure(f"{ad}_goz{s}", (ex, Y - 0.304, EZ - 0.005), (0.052, 0.02, 0.058), IR, H)
            bebek = kure(f"{ad}_bebek{s}", (ex, Y - 0.318, EZ - 0.005), (0.026, 0.01, 0.03), DK, iris)
            iris["uclar"] = [aki.name, bebek.name]
            hl = kure(f"{ad}_parlama{s}", (ex + 0.02, Y - 0.327, EZ + 0.022), (0.013, 0.004, 0.015), mat("#ffffff", 0.1, emit=3.0), H, 12)
            kure(f"{ad}_kapak{s}", (ex, Y - 0.252, EZ + 0.045), (0.092, 0.066, 0.058), SK, H)
            mg = halka(f"{ad}_mutlu_goz{s}", (ex, Y - 0.3, EZ - 0.01), 0.055, 0.012, DK, H, yarim="ust")
            yg = kure(f"{ad}_yarim_kapak{s}", (ex, Y - 0.262, EZ + 0.01), (0.094, 0.068, 0.06), SK, H)
            kp = bos(f"{ad}_kas{s}", (ex, Y - 0.3, EZ + 0.135), H)
            silindir(f"{ad}_kas_m{s}", (ex - 0.065, Y - 0.3, EZ + 0.13 - 0.01 * s), (ex + 0.065, Y - 0.3, EZ + 0.14 + 0.01 * s), 0.015,
                     HR if sac not in ("kel",) else DK, kp)
            if gozluk:
                halka(f"{ad}_gozluk{s}", (ex, Y - 0.345, EZ), 0.11, 0.009, DK, H, rot=(90, 0, 0))
                silindir(f"{ad}_gozluk_sap{s}", (X + 0.235 * s, Y - 0.34, EZ + 0.01), (X + 0.33 * s, Y - 0.02, EZ - 0.01), 0.008, DK, H, uclar=False)
            kure(f"{ad}_yanak{s}", (X + 0.2 * s, Y - 0.25, HZ - 0.1), (0.06, 0.02, 0.04), mat("#f2a08c", 0.5, sss=0.2), H)
            if cil is None and ad == "tahsin" or cil:
                for k in range(4):
                    kure(f"{ad}_cil{s}", (X + (0.16 + (k % 2) * 0.04) * s, Y - 0.272 - k * 0.002, HZ - 0.06 - (k // 2) * 0.035), (0.008, 0.004, 0.008), mat("#c97a4a", 0.6), H, 8)
            self.yuz[s] = dict(goz=iris, parlama=hl, mutlu=mg, yarim=yg, kas=kp, kas_z=kp.location.z)
        if gozluk: silindir(f"{ad}_kopru", (X - 0.015, Y - 0.35, EZ + 0.01), (X + 0.015, Y - 0.35, EZ + 0.01), 0.008, DK, H, uclar=False)
        AZ = HZ - 0.17; MO = mat("#5a2020", 0.4)
        self.agiz = dict(
            gulus=halka(f"{ad}_gulus", (X, Y - 0.285, AZ + 0.01), 0.06, 0.013, MO, H, yarim="alt"),
            genis_gulus=halka(f"{ad}_genis", (X, Y - 0.285, AZ + 0.02), 0.085, 0.016, MO, H, yarim="alt"),
            uzgun=halka(f"{ad}_uzgun", (X, Y - 0.285, AZ - 0.04), 0.055, 0.013, MO, H, yarim="ust"),
            duz=silindir(f"{ad}_duz", (X - 0.045, Y - 0.29, AZ), (X + 0.045, Y - 0.29, AZ), 0.012, MO, H),
        )
        self.agiz_acik = bos(f"{ad}_agiz_acik", (X, Y - 0.27, AZ - 0.02), H)
        kure(f"{ad}_agiz_ic", (X, Y - 0.27, AZ - 0.02), (0.06, 0.03, 0.05), MO, self.agiz_acik)
        kure(f"{ad}_dil", (X, Y - 0.29, AZ - 0.05), (0.035, 0.012, 0.018), mat("#d45a5a", 0.5), self.agiz_acik, 12)
        kutu(f"{ad}_disler", (X, Y - 0.296, AZ + 0.018), (0.035, 0.006, 0.009), mat("#ffffff", 0.3), self.agiz_acik, bevel=0.004)
        self._sac_v3(sac, HR, HR2, X, Y, HZ)
        self._goz_olcek = {s: tuple(self.yuz[s]["goz"].scale) for s in (-1, 1)}
        self.kok.scale = (boy, boy, boy)
        self.gizli_baslat()

    def _sac_v3(self, tur, HR, HR2, X, Y, HZ):
        H, ad = self.kafa, self.ad
        if tur == "tahsin":
            _ss(kure(f"{ad}_sac_kapak", (X, Y + 0.03, HZ + 0.17), (0.355, 0.325, 0.235), HR, H), 1)
            for s in (-1, 1): _ss(kure(f"{ad}_favori{s}", (X + 0.31 * s, Y + 0.03, HZ + 0.1), (0.07, 0.13, 0.13), HR, H))
            # kalın, yumuşak, alev gibi yukarı kalkan tutamlar
            tut = [(-0.26, -0.06, -34, 0.44), (-0.16, -0.13, -18, 0.56), (-0.05, -0.16, -6, 0.62), (0.06, -0.15, 7, 0.6), (0.17, -0.11, 19, 0.55),
                   (0.27, -0.05, 34, 0.45), (-0.2, 0.1, -24, 0.5), (0.0, 0.1, 2, 0.58), (0.2, 0.11, 24, 0.5), (-0.1, 0.0, -11, 0.6),
                   (0.11, 0.02, 12, 0.6), (-0.29, 0.1, -44, 0.36), (0.29, 0.11, 44, 0.36), (0.0, 0.24, 0, 0.42)]
            for i, (dx, dy, ay, h) in enumerate(tut):
                ax = -12 if dy < 0 else 10
                a, b_ = math.radians(ax), math.radians(ay)
                d = Vector((math.cos(a) * math.sin(b_), -math.sin(a), math.cos(a) * math.cos(b_)))
                taban = Vector((X + dx, Y + dy, HZ + 0.2 - abs(dx) * 0.3))
                o = koni(f"{ad}_tutam", taban + d * h / 2, 0.165, 0.0, h, HR2 if abs(dx) < 0.13 else HR, H, rot=(ax, ay, 0), seg=16)
                o.data.polygons.foreach_set("use_smooth", [True] * len(o.data.polygons)); _ss(o, 1)
        elif tur == "topuz":
            _ss(kure(f"{ad}_sac", (X, Y + 0.04, HZ + 0.12), (0.37, 0.34, 0.3), HR, H)); _ss(kure(f"{ad}_topuz", (X, Y + 0.08, HZ + 0.45), (0.15, 0.15, 0.13), HR, H))
            for s in (-1, 1): _ss(kure(f"{ad}_yan{s}", (X + 0.3 * s, Y + 0.05, HZ + 0.02), (0.09, 0.14, 0.16), HR, H))
        elif tur == "kep":
            _ss(kure(f"{ad}_kep", (X, Y + 0.02, HZ + 0.17), (0.37, 0.34, 0.25), HR, H))
            kutu(f"{ad}_siper", (X, Y - 0.36, HZ + 0.2), (0.2, 0.16, 0.02), HR, H, rot=(-10, 0, 0))
            silindir(f"{ad}_kep_bant", (X - 0.36, Y, HZ + 0.1), (X + 0.36, Y, HZ + 0.1), 0.01, mat("#ffffff"), H, uclar=False)
            for s in (-1, 1): _ss(kure(f"{ad}_kepalti{s}", (X + 0.31 * s, Y + 0.04, HZ + 0.03), (0.07, 0.12, 0.1), mat("#3b2a1a", 0.5), H))
        elif tur == "kivircik":
            rnd = random.Random(len(ad))
            for i in range(34):
                a = rnd.uniform(0, 2 * math.pi); z = rnd.uniform(HZ + 0.05, HZ + 0.4)
                r = 0.34 * math.sqrt(max(0.05, 1 - ((z - HZ) / 0.42) ** 2))
                if math.sin(a) < -0.6 and z < HZ + 0.22: continue      # yüzü kapatma
                _ss(kure(f"{ad}_bukle", (X + math.cos(a) * r, Y + math.sin(a) * r * 0.92 + 0.03, z), (0.1, 0.1, 0.1), HR, H, 12))
        elif tur == "at_kuyrugu":
            _ss(kure(f"{ad}_sac", (X, Y + 0.04, HZ + 0.12), (0.37, 0.34, 0.3), HR, H)); _ss(kure(f"{ad}_kuyruk", (X, Y + 0.4, HZ - 0.05), (0.1, 0.1, 0.25), HR, H))
        elif tur == "sapka":
            silindir(f"{ad}_sapka", (X, Y, HZ + 0.2), (X, Y, HZ + 0.45), 0.3, HR, H, uclar=False)
            silindir(f"{ad}_sapka_kenar", (X, Y, HZ + 0.19), (X, Y, HZ + 0.22), 0.48, HR, H, uclar=False)
        elif tur == "kel":
            for s in (-1, 1): _ss(kure(f"{ad}_yan{s}", (X + 0.3 * s, Y + 0.08, HZ + 0.02), (0.08, 0.15, 0.12), mat("#9a9a9a", 0.5), H))


def _koyulas(h, k):
    c = [int(h.lstrip("#")[i:i + 2], 16) for i in (0, 2, 4)]
    return "#" + "".join(f"{max(0, min(255, int(v * k))):02x}" for v in c)


def _acil(h, k): return _koyulas(h, k)


def karakter(ad, **kw):
    """v3 karakter. Tahsin: karakter('tahsin', x=0). Yan karakter: karakter('teyze', x=1, sac='topuz', sac_renk='#8a8a8a', gomlek='#b5568f', sort='#3d4f7a', gozluk=False)"""
    kw.pop("kravat", None); kw.pop("bacak", None); kw.pop("yuz", None)
    return KarakterV3(ad, **kw)
