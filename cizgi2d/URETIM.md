# Tuhaf Tahsin · 2D çöp adam üretimi (kullanıcı kararı 2026-11-29)

Kil ve 3D Blender motoru (tahsin3d/) artık KULLANILMAZ. Bölümler eski 2D çöp adam stiliyle,
nuxtjs reposundaki `cizgi-short` kitiyle üretilir (branch `claude/sharp-wozniak-y9zz7b`):
- Kanal kuralları: `.claude/skills/ya-olsaydi/SKILL.md` (Aşama 2-5, kadraj kuralları, Tahsin sabitleri)
- Motor/API: `.claude/skills/cizgi-short/SKILL.md` (Aşama 4)
- Örnek: `.claude/skills/ya-olsaydi/ornek-bolum-01-cay/story.js` ve bu klasördeki `09-kopek-okulu/story.js`

## Adımlar ($S = nuxtjs/.claude/skills, $P = proje)
1. `python3 $S/cizgi-short/kit/tools/new_project.py $P` ; `cp $S/ya-olsaydi/tahsin.js $S/ya-olsaydi/kadraj.js $P/`
2. Ses: `work/voice.wav` (Speko Soniox **Nina**: `voice "Nina"`, sağlayıcı `soniox`; kullanıcı seçimi 2026-11-30. Nina hata verirse yedek Cosmo/xai). `script.txt` = okunan metnin aynısı.
3. `python3 tools/timing.py .` → cümle parçaları (kare aralıkları) = çekim iskeleti. 30 fps.
4. `story.js` yaz: SHOTS listesi + `shotAt`, `shot()/dof_()` kadrajları, 2-3 mekân (x=0, ±200),
   kare 0'da başlık kartı (overlay), isim kartı, "Gerçekte" kartı, son soru kartı, 2-4 sn'de bir kesme.
   Karakterlere beyaz yüz (`skin: "#ffffff"`). Tahsin anlatıcı değil; `talk: 0`.
5. İnsan dışı karakter gerekirse (hayvan vb.): `09-kopek-okulu/kopek.js` örneğindeki gibi kendi çizim
   fonksiyonunu yaz ve spec'e `draw: fn` ver. Bunun için projedeki `engine/engine.js`'te tek satır yama:
   `sed -i 's/drawChar(a.g, a.spec, st); a.g.restore();/(a.spec.draw || drawChar)(a.g, a.spec, st); a.g.restore();/' engine/engine.js`
   Köpek kartı: `E.actor(id, spec, { h: 1.8, wide: 1.4 })`.
6. Kontak sayfası: `CHROME=/opt/pw-browsers/chromium python3 tools/render.py . stills 10,90,...`
   → `python3 tools/sheet.py stills stills/sheet.jpg` → BAK, düzelt (en fazla 3 tur).
   Dikkat: karakterler masa/sıra arkasında kalmasın; signpost'a `w` verme (tabela dokusunu bozar).
   `rm stills/*` güvenlik kontrolüne takılır; aynı kare numaralarını yeniden render etmek üzerine yazar.
7. Tam render arka planda: `CHROME=/opt/pw-browsers/chromium nohup python3 tools/render.py . frames --resume > work/render.log 2>&1 &`
   ~1,75 sn/kare (40 sn ≈ 35 dk). `ls frames | wc -l` ile 5-10 dk'da bir kontrol et.
8. Ses: `sound.json` (müzik stili her bölümde farklı: mischief/march/mystery/happy/tense/epic, 8-16 efekt)
   → `python3 tools/audio.py .`
9. `python3 tools/finish.py . "NN-kisa-ad"` → donma/siyah kare kontrolü + `out/qa_sheet.jpg` (BAK).
   Sonra küçült: `ffmpeg -i out/NN-kisa-ad.mp4 -c:v libx264 -crf 21 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart out/final.mp4` (~40 MB).
10. Kaynakları (story.js, özel çizim dosyaları, script.txt, sound.json) `cizgi2d/NN-kisa-ad/` altına commit et.
