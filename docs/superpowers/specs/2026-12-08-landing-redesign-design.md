# Ana sayfa yeniden tasarımı: brief-first, Twirl havası

Tarih: 2026-12-08. Önceki tasarım: `2026-12-08-ugc-matching-mvp-design.md` (iş mantığı, matching, admin, SEO burada değişmiyor).

## Neden

MVP'nin tek sorusu: marka gelip brief bırakıyor mu? Mevcut sayfa eski bir ajans şablonundan kalma bölümlerle (Kanca Lab, karşılaştırma tablosu, paketler, ScrollStatement, ReelWall, üç telefon) dolu. Brief formu bu bölümlerin arasında kalıyor, sayfa uzun ve "hazır şablon" hissi veriyor. Hedef: ziyaretçi ilk ekranda ne yapacağını anlasın ve brief'i orada başlatsın.

## Hedefler

- İlk ekranda brief başlatılabilir (sektör, platform, bütçe) ve ilk ekran tek başına durur.
- Sayfa kısa: ~6 ekran. Her bölüm tek bir fikir anlatır.
- "AI yapmış" izlenimi yok: düz Türkçe, gerçek fotoğraf, uydurma sayı/yorum/logo yok.
- Mobilde (390 px) ve masaüstünde (1440 px) aynı kalitede.

## Hedef olmayanlar ve anti-hedefler

- Yeni özellik, yeni sayfa, veri tabanı işi yok. `/admin`, `/ugc/[niche]`, API'ler, matching mantığı olduğu gibi kalır (yalnızca stil ve metin tokenlarını paylaşan sayfalar yeni görünümü alır).
- Koyu tema, gradyan lekeleri, parıltı, cam efekti, üç ikonlu jenerik kart ızgarası, emoji madde işareti yok.
- Sahte üretici, sahte yorum, sahte marka logosu, sahte sayaç yok (önceki karar geçerli).
- Görsellerin altına açıklama yazısı yok.
- Twirl'ün kopyası değil: yalnızca havası alınır (aşağıda).

## Kullanıcının verdiği kararlar

1. Yön A: brief-first, sadeleştirilmiş sayfa (eski ajans bölümleri kalkar).
2. İlk ekran düzeni B: ortada başlık, altında tek satırlık brief çubuğu.
3. Referans Twirl: sıcak kırık beyaz zemin, orta kalınlıkta sans başlık, başlıkta tek yeşil vurgulu söz, yuvarlak köşeli koyu buton, yüzen hap biçimli üst menü, gerçek fotoğraf.
4. Taste skill (`design-taste-frontend`) ilkeleri uygulanır; yapay/şablon izlenimi taşıyan her şeyden uzak durulur.

## Yaklaşımlar

- **A. Brief-first sade sayfa (seçildi).** Form ilk ekranda, eski bölümler çıkar. Artı: PMF sorusuna tek odak, kısa, hızlı. Eksi: eski bölümlere harcanan iş atılır.
- **B. Mevcut sayfayı cilala.** En ucuzu, ama uzun sayfa ve gömülü form kalır.
- **C. Pazar yeri görünümü.** Gerçek üretici gerekir; sahte üretici göstermeme kararına aykırı, elendi.

## Benim kararlarım (işaretli, itiraz edilebilir)

**Renk (Twirl'e yakın, birebir değil):**
- Zemin `#f9f8f5`, yüzey `#ffffff`, mürekkep `#282422`, soluk metin `#6b6560`, çizgi `#e6e2da`.
- Vurgu yeşil `#1f9d63` yalnızca büyük başlık sözünde ve küçük rozetlerde. Küçük yeşil metin ve bağlantılar `#167a4d` (kontrast için).
- Mor yok, gradyan yok. Düz renkler.

**Yazı:** Instrument Sans (Google, `next/font`), başlıklarda ağırlık 500, sıkı satır aralığı (~1.1), harf aralığı normal. Serif (Instrument Serif) tamamen kalkar.

**Şekil:** Butonlar hap biçimli (`rounded-full`). Twirl'ün ~18 px köşesi 44–52 px yükseklikte neredeyse aynı görünür; bu bilinçli bir sapmadır. Üst menü ve brief çubuğu hap biçimli. Kartlar 20 px. İkincil buton beyaz, yumuşak gölgeli.

**Metin tonu:** Düz, kısa Türkçe. Başlık kategoriyi ve alıcıyı söyler. İlk ekranda tek somut olgu. Taslak başlık: "Markanıza uygun **UGC üreticiyi** bulalım." (vurgu: "UGC üreticiyi"). Alt satır: "Brief'inizi bırakın, 48 saat içinde dönelim." Düğme: "Üreticileri eşleştir".

**Fotoğraf:** Gerçek üretici olmadığı için üretici yüzü gösterilmez. Görseller üretim sürecinin ayrıntıları (telefonla ürün çekimi, ellerde ürün, ışık, ekipman) olur, lisanslı stand-in fotoğraf (taste skill `photos.mjs`) ve rapora yazılır; sayfada üretici iddiası taşımaz. Stand-in bulunamazsa o yer tipografi ya da düz renkle çözülür, boş kutu bırakılmaz. Mevcut `public/photos/assets` incelenip uygunsa kullanılır.

**Hareket:** Hero girişte bir kez beliriş (`data-enter` benzeri). Tek "an" (moment): "Nasıl çalışır" bölümünde adımların kaydırınca sırayla belirmesi. Hover: kart 2 px kalkar, fotoğraf 1.02 büyür, buton basılınca küçülür, alt çizgi çizilir. Kaydırmaya bağlı kayan kart, tilt, otomatik carousel yok. `prefers-reduced-motion` saygılanır.

## Sayfa planı (ekran ekran)

1. **Hero.** Yüzen hap menü (logo, "Üretici misin?", "Brief başlat"). Başlık, alt satır, hap biçimli brief çubuğu: Sektör, Platform, Bütçe aralığı, "Üreticileri eşleştir". Altında altı sektör bağlantısı (`/ugc/<slug>`, iç link). "Ücretsiz · kart yok" tek satır. Mobilde çubuk dikey yığılır, her alan 44 px+.
2. **Nasıl çalışır.** Üç adım (brief bırakın, biz puanlarız, 48 saatte dönüş) ve yan yana iki-üç detay fotoğrafı. Tek "an" burada.
3. **Eşleşme alanı.** Çubuk gönderilince hero'nun hemen altında açılır: iyi eşleşme ≥3 ise puanlı gerçek üretici kartları, değilse "sizin için üretici arıyoruz" durumu. İnce ayar paneli (video tarzı, süre, paket, ürün notu) burada, çubukta yer almayan alanlar varsayılanla başlar. Son adım mevcut talep penceresi (KVKK onaylı). İş mantığı değişmez, yalnızca yerleşim.
4. **Sektörler.** Altı sektör kartı, SEO iç linkleri, yalnızca tipografi (sektörle eşleşen gerçek fotoğraf olmadığı için görsel yok).
5. **Üretici misin?** Tek ekranlık düz bant, mevcut başvuru penceresine açılır.
6. **SSS + alt bilgi.** Mevcut SSS verisi, mevcut KVKK bağlantısı.

Kalkanlar: ThreePhoneSpread, ReelWall, ScrollStatement, HookLab (Kanca Lab), ComparisonSection, ServicesList, AgencyPackages (paket seçimi ince ayar paneline taşınır), ProcessChat. Kod silinir, yarım bırakılmaz.

## Kısıtlar

- Next.js 16, Cache Components açık (AGENTS.md ve `node_modules/next/dist/docs/` okunur; çalışma zamanı verisi Suspense içinde).
- Mevcut testler (vitest) yeşil kalır, lint (`npx eslint app components lib data tests --quiet`) temiz.
- Her sayfa genişliğinde (1440, 1024, 768, 390) yatay taşma yok, dokunma hedefleri ≥ 44 px, sol-sağ kenarlar eşit.
- "48 saatte dönüş" bir sözdür: kurucunun tutabildiği bir vaat olmalı (**kullanıcıdan teyit gerekir**). Teyit gelmezse "en kısa sürede" denir.
- Marka adı hâlâ `BRAND_NAME` (env), ürün adı kararı bekliyor; menüde yer tutucu olarak yazıdır, logo çizimi yok.

## Doğrulama

- Gerçek tarayıcıda 1440, 1024, 768, 390 ekran görüntüleri; konsol temiz; brief çubuğu → eşleşme alanı akışı yerel çalıştırmada denenir (veri tabanı olmadan `/api/match` hata durumu da gözden geçirilir; Supabase en sona).
- Taste skill kontrolleri (`copy-lint`, `consistency`, `gate`) Next dev sunucusu üzerinde (`--start http://localhost:3000/`) çalıştırılır; çalışmazsa raporda söylenir.

## Yapıcıya bırakılanlar

Bileşen sınırları, tam spacing değerleri, fotoğraf seçimi, mikro animasyon süreleri, bu değerlerin Tailwind token'larına yazılması.

## Sonraki adım

Bu doküman onaylanınca uygulama planı (`superpowers:writing-plans`) yazılır, sonra uygulama. Supabase ve Vercel tasarımdan sonra.
