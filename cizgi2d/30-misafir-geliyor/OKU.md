# Yatay uzun hikâye formatı (16:9) - örnek bölüm 30

Kit: cizgi-short (nuxtjs) + ya-olsaydi/{tahsin.js,kadraj.js}. new_project.py ile proje aç, sonra bu klasördeki engine/ dosyalarını kitin engine/ dosyalarının üzerine kopyala (16:9 yaması: index.html w 1920 h 1080; engine.js uInk (H/1080)*0.85).

- story.js: meta fps 20, captions false; sahneler X ekseninde 40'ar birim arayla; SHOTS kamera listesi; bölüm kartları, başlık kartı ve altyazılar overlay(g,w,h) ile çizilir.
- subs.js: altyazı parçaları (seslendirme kelime zamanlarından, anil-otomasyon/shorts-tools/zamanla.py).
- Ses: ElevenLabs "Jason" (voice_id xtPlXcRNvdlUVw2QsITM, eleven_v4), tek parça, 1 deneme (~1300 kredi).
- Render: tools/render.py . frames --resume (arka planda, ~2 sn/kare, 3 dk video ~2 saat).
- Kodlama: ffmpeg -framerate 20 -i frames/f%05d.jpg -i out/mix.wav -r 30 -c:v libx264 -crf 27 -maxrate 3500k -bufsize 7000k -pix_fmt yuv420p -af apad -c:a aac -b:a 192k -shortest; sonra muzik.py ve muzik_ekle.py --ses work/voice.mp3. Dosya 95 MB altında olmalı.
- kare_qa.py uzun videoda bellek yetmediği için öldürülür: videoyu 640x360'a küçült, 60 sn'lik parçalara bölüp ayrı ayrı çalıştır.

## Giriş ve "Yarın" bölümü (kullanıcı isteği 2026-12-21, her bölümde olacak)
- Başta ~12 sn karşılama: "Merhaba! Tuhaf Tahsin'e hoş geldiniz!" + bugünkü konu (1 cümle), başlık kartı "TUHAF TAHSİN".
- Sonda ~12 sn: "Yarın saat dörtte yeni hikâye!" + yarının konusu (1-2 cümle merak uyandıran) + "abone olun"; ekranda "YARIN · 16.00 / <konu>" kartı ve konuyu gösteren kısa sahne.
- Örnek: giris-yarin/story.js (bu bölümde ayrı render edilip eklendi; yeni bölümlerde ana story.js'in ilk ve son sahnesi olarak yaz, seslendirmeyi tek metinde üret).
