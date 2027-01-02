# Canva üretim yöntemi (kullanıcı kararı 2026-12-29: kanalın YENİ TEK görünümü)
Örnek: "Ya Gün Batımı 24 Saat Sürseydi?" (31 Aralık 2026 Short'u). Görüntüler Canva'dan, ses ElevenLabs Jason'dan, müzik ve kurgu kurgu.py'den. tahsin-motor/ artık kullanılmaz.

## Hikâye düzeni (kullanıcı isteği: başlangıç ve bitiş ani olmasın)
1. **Açıklama (Short'ta 3-4 sn, uzunda 5-7 sn):** Tahsin kim/nerede/ne yapmak üzere + bir vaat ya da tehdit. İlk karede Tahsin ve mekân görünür. Örnek: "Tahsin, hayatının en uzun gün batımını izlemek üzere. Çünkü birazdan... Dünya duracak!"
2. **Soru:** "Ya ... olsaydı?"
3. **Olaylar:** büyüyerek, her 2-4 sn'de yeni sahne; yan karakterler Bakkal Rıza (tıknaz, bıyıklı, kasket, yeşil önlük), Nermin Teyze (gri topuz, yuvarlak gözlük, mor hırka).
4. **Şaka/dönüş.**
5. **Bağlanan son (Short'ta 5-7 sn, uzunda 8-11 sn):** girişteki vaade geri dön, sıcak bir kapanış, izleyiciye yorum sorusu ("Peki sen, kiminle izlerdin?"). Son ~2 sn üstte "Uzun video kanalda" ya da "Pazar: <konu>".
**Short süresi (kullanıcı kararı 2027-01-02): bitmiş dosya EN FAZLA 40 sn, hedef 36-40 sn, 60-72 kelime.** Ses 39 sn'yi geçerse metni kısaltıp yeniden seslendir (sesi hızlandırma). Yayından önce ffprobe ile süreyi ölç; 40 sn'yi aşan Short YAYINLANMAZ. Neden: 48 sn ve altı 26 Short'un 25'i 1.000+ izlendi, 50 sn üstü 4 Short 62 ve altında kaldı. Uzun video 16:9, 4-4,5 dk (480-560 kelime), aynı düzen, girişi en fazla 20 sn.

## 1) Ses önce
ElevenLabs creative_generate_speech: voice xtPlXcRNvdlUVw2QsITM (Jason), eleven_v4, generations_count 1, tek çağrı. Sayıları yazıyla yaz, duraklama için [pause]. creative_get_flow_run_status `words` listesi kelime zamanlarını verir: sahne bitişlerini ve altyazıyı bundan çıkar. Altyazı satırı en çok 30 karakter; altyazıda sayılar rakamla (24 saat, 350 metre).

## 2) Görüntü: Canva create-video
get-video-production-guide: production_guide_id "generic", engine "h3max". production_spec: engine h3max (BAŞKA MOTOR YOK), 768p, 15 sn, 5 sahne; Short 9:16, uzun 16:9; visual_direction.style "cartoon"; audio {"mode":"none","music":"none","ambience":"..."}; dialogue hep "".
- Referans en çok iki tane: Tahsin (role presenter, canva_asset **MAHfHki5sug**) ve mekân (role scene, generate). İkinci karakter referansı REDDEDİLİR; yan karakterleri sahne metninde tarif et.
- Tahsin tarifi: "the man on the right with spiky orange hair and round glasses. The big lettering, ship and wave in the picture are not part of him and never appear."; preserve_details: spiky bright orange hair / large round black glasses with wide white eyes / pale round head with thick black outline / cream wrinkled shirt and teal necktie / dark navy trousers and brown shoes.
- look: "Bold black ink outlines, rich painted backgrounds, ..., deep perspective, lively comic energy". constraints: yazı/logo yok, kimse konuşmuyor, her karede tek Tahsin.
- Parça sayısı = süre / 14 (Short 3, uzun yaklaşık 18). Aynı anda en çok 5 iş gönder, 75-150 sn sonra durumlarına bak.
- Yüze kırmızı/koyu sıvı akıtma (kan gibi görünüyor); çay "amber", bardak "tulip-shaped, without a handle".
- Canva limit hatası verirse başka motora ya da başka araca GEÇME: DUR ve bildir.

## 3) Taşıma (kabuktan Canva'ya erişim yok, denemeyle uğraşma)
preview_url yalnız 366x640'tır, KULLANMA. download_url (768p) → vidIQ vidiq_video_upload (ücretsiz) → dönen videoUrl → ElevenLabs creative_attach_reference_file (flow_id verme) → asset_id. download_url yaklaşık 1 saatte biter, hemen taşı. Yazı tipi asset'i: zafEc4JfwjqosB3uh2d0 (Poppins-Bold.ttf).

## 4) Kurgu: ElevenLabs creative_execute_sandbox (size large)
inputs ile parçaları (content_asset_id), sesi (generation_id) ve yazı tipini ver; kurgu.py içeriğini heredoc ile yaz; plan.json'u hazırla. Aynı session_id ile sürdür. Her çalıştırma 180 sn'yi aşmasın: sahneleri 8-10'arlı parçalarla işle, sonra "son". Uzun videoda "son" adımı da sınırı aşarsa filmi iki yarım hâlinde kodlayıp concat -c copy yap.
- Önce parçaların kesim anlarını bul: ffmpeg select='gt(scene,0.12)',showinfo. Sahneleri kesimin 0,08 sn içinden al.
- Hız çarpanı 0,6-1,4 arasında kalsın (yüksek olursa görüntü bulanır).
- Müzik: ruh neseli | merak | sakin; tohum, bpm ve ton (yarım ses, -5..5) her videoda FARKLI.
- 1 saniyede bir kare içeren kontak sayfasını "$OUT"a yaz; creative_get_available_assets preview_url'ini aç ve BAK: güneş doğru yöne mi hareket ediyor, fazla Tahsin var mı, el/yüz bozuk mu, altyazı doğru mu. Bozuk sahneyi başka sahneyle kapat ya da yalnız o parçayı bir kez yeniden üret.

## 5) Yayın dosyası
Biten film düğümünü (node_id) creative_add_flow_node composition (eleven_composition) içine bağla, creative_run_flow_nodes (0 kredi) → content_url → vidiq_video_upload → videoUrl → Metricool media. Metricool dosyayı kendine kopyalar (yanıtta static.metricool.com görünmeli).
