# Tahsin sahne motoru (2026-12-28'den beri kanalın TEK görünümü)
Işın izlemeli deniz/gökyüzü, dokulu İstanbul mekânları, yüzü görünen mürekkep çizgili Tahsin. Örnek film: "Dünya 24 Saat Dursaydı Ne Olurdu?" (4:40). Kapak örneği: ornek-kapak.jpg.

Kurulum: bu klasörü çalışma dizinine KOPYALA, içinde `./kur.sh`. Müzik için `export MUZIK_REPO=<anil-otomasyon klonu>`.

## Dosyalar
- `cekim.py`: örnek filmin 59 çekimi. YENİ filmde kopyala, çekimleri ve zaman çizelgesini baştan yaz; yardımcıları (Q, P, on, pop, q_people, CAP, gframe, render) koru.
- `sahne.py`: mekânlar `sea` (A = dalga yüksekliği, XF = dalga cephesi, night), `street`, `shop`, `globe`, `machine`, `tea`; yazı `txt`, `chip`; `post` son işlem. Yeni mekân: cairo ile çiz, `cached(ad, lambda: layer(cizim, .4))` ile sakla.
- `kisi.py`: `person(c,x,y,s,GÖRÜNÜM,t=,aL=(dx,dy),aR=,hL=,hR=,mouth=,mo=,eye=,brow=,walk=...)`. x,y = ayak noktası. Görünümler: TAHSIN, NERMIN, RIZA, COCUK1, COCUK2, USUYEN; yenisi aynı sözlük biçiminde. Kol: aL/aR elin omuza göre yeri; hL/hR 'open' | 'point' | ''; `ang` parmak açısı; `bL/bR=2` dirsek yukarı; `only` yalnız o kolu çizer (eşyanın önüne el koymak için). Eller nesneye TAM değmeli.
- `metin.py` (P1, P2 cümleleri | ile ayrılır) + `v1.mp3`, `v2.mp3` → `hiza.py` → `zaman.json` (cümle zamanları). Çekimler cümle numarasına bağlanır.
- `miks.py`: ses + müzik (secs listesi) + efektler → `mix_son.wav`. Çekim adlarına ve cümle numaralarına bağlıdır, yeni filme göre yeniden yaz.
- `kapak.py`: kapak. `dikey.py`: 9:16 Short.

## 16:9 film (1920x1080, 24 fps)
1. `python3 cekim.py list`, `python3 cekim.py sheet` (sh/), `python3 bak.py c4:.5 c9:.8` ile karelere BAK.
2. En fazla 2 süreç: `OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 nohup python3 cekim.py render > r1.log 2>&1 &` (iki kez). 12 sn'lik parçalar par2/ içine yazılır; 4:40'lık film yaklaşık 55-70 dk sürer. Süreç bellekten ölürse o parçanın .lock ve tmp dosyasını silip yeniden başlat.
3. `par2/0*.mp4` concat `-c copy` + `mix_son.wav`. Depoya konacak kopya 95 MB altı.

## 9:16 Short (1080x1920)
Kısa bir çekim modülü yaz (cekim.py yapısında: TL, SN, CAP, TOT, Q, capfix, KAD) ve
`OLCEK=2 python3 dikey.py <modul> kare 0.0 1.0 2.0` → bak; `OLCEK=2 python3 dikey.py <modul> render` (2 süreç) → pard/.
Dikeyde sahnenin yalnız ~405 birim genişliği görünür: kişiyi ve nesneyi `KAD={'cekim_adi':(merkez_x, zoom)}` ile ortala, geniş yazı/şema kullanma (yazıları 380 birimden dar tut). Altyazıyı dikey.py koyar.

## Kurallar
Tek görünüm: başka araçtan görüntü karıştırma. Tahsin'in yüzü görünür. Her filmde mekân, ışık, olay ve şaka yeni olsun; aynı çekimleri tekrar kullanma.
