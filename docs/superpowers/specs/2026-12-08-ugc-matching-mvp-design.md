# UGC Eşleştirme Platformu — PMF MVP Tasarımı

Tarih: 2026-12-08 · Durum: Onay bekliyor · Yığın: Next.js 16.5.1 (App Router), Supabase, Vercel, GitHub (yeni repo)

> **Uyarı (AGENTS.md):** Bu Next.js sürümü bilinen sürümden farklıdır. Kod yazmadan önce `node_modules/next/dist/docs/` altındaki ilgili kılavuzu (metadata, sitemap, route handlers, server actions) oku.

## 1. Amaç ve neden

Bu bir tam ürün değil, **product-market fit testi**. Cevaplanacak soru: *Markalar, ihtiyaçlarını anlatıp bize doğru UGC üreticiyi buldurmak ister mi?* Marka gelir, brief bırakır, biz ona üretici buluruz. İlk eşleşmeleri elle yürütüyoruz; sistem veriyi toplar, adayları sıralar ve ölçümü yapar.

Ek sinyal: kaç UGC üreticinin ücretsiz profil başvurusu yaptığı.

Bugün bitirilip yayına alınacak (SEO dahil). Ardından Instagram hesabı açılıp trafik çekilecek.

## 2. Hedefler, hedef olmayanlar, anti-hedefler

**Hedefler**
- Marka, brief'ini birkaç dakikada doldurup anında sonuç (ya da "arıyoruz" durumu) görür; talep kaydedilir.
- Kurucu (sen), yönetici sayfasından tüm talepleri, ilgili adayları (puan sırasıyla) ve WhatsApp bağlantılarını görür.
- Üretici, ücretsiz profil başvurusu bırakır; kurucu onaylayınca eşleşme havuzuna girer.
- Marka aramalarına karşılık gelen, indekslenebilir Türkçe sayfalar yayında olur.
- Ölçüm: ziyaret, brief başladı/tamamlandı, eşleşme istendi, üretici başvurdu.

**Hedef olmayanlar (bugün yok)**
Marka/üretici girişi (auth), ödeme, mesajlaşma, üretici paneli, otomatik e-posta akışı, çoklu dil, herkese açık üretici profil sayfaları (zaman kalırsa, bkz. 6.9).

**Anti-hedefler (teknik olarak çalışsa bile başarısızlık sayılır)**
- Sahte/uydurma üreticiyi gerçek bir markaya gerçekmiş gibi göstermek.
- Üreticilerin iletişim bilgisinin (WhatsApp, e-posta) herkese açık olması.
- Şişirilmiş, her üreticiyi %85–98 gösteren uyum puanı.
- Bugünü aşıp ödeme/auth gibi şeylere kayan kapsam.

## 3. Kısıtlar
- Tek gün, tek geliştirici akışı; riskli parçalar sona bırakılır.
- Türkiye'de kişisel veri: forma KVKK aydınlatma metni ve onay kutusu konur.
- Üretici iletişim bilgileri yalnızca yönetici sayfasında görünür.
- Alan adı ve ürün adı henüz belli değil; config'ten okunur (bkz. 8).

## 4. Yaklaşımlar

1. **Sadece "buluyoruz" ekranı.** En hızlı. Mevcut canlı eşleşme deneyimi kaybolur, ilk izlenim zayıflar.
2. **Anında otomatik eşleşme.** Havuz boş/ince olduğunda bozuk görünür. Riskli.
3. **Hibrit (seçildi).** Brief kaydedilir; marka anında sonuç görür. Havuzda yeterli gerçek aday varsa puanlı liste, yoksa "sizin için arıyoruz" durumu. Yönetici sayfası aynı puanlamayla her talebe sıralı aday verir.

**Neden 3:** Puanlama hem markaya hem kurucuya hizmet ediyor; havuz boşken de bozulmuyor.

## 5. Kullanıcıdan gelen kararlar
- Yol 3 (hibrit).
- Odak talep tarafı; üretici kaydı ikincil ölçüm.
- Gerçek veri, SEO dahil, tek günde canlı.
- Sonra hızlıca Instagram.

## 6. Tasarım (benim kararlarım; düzeltmeye açık)

### 6.1 Veri modeli (Supabase / Postgres)
- `creators`: id, slug, name, handle_or_link, city, niches[], styles[], platforms[], price_per_video, turnaround, sample_video_url, bio, whatsapp, email, status (`pending|approved|rejected`), created_at.
- `brand_requests`: id, brand_name, contact, product_description, niche, styles[], platform, package, budget_min, budget_max, note, status (`new|in_progress|done`), created_at.
- `request_creators`: request_id, creator_id, score, chosen (markanın seçtikleri).
- `events`: id, name, session_id, props jsonb, created_at (ölçüm).

### 6.2 Erişim ve güvenlik (RLS)
- Anonim ziyaretçi yalnızca `creators`, `brand_requests`, `request_creators`, `events` tablolarına **insert** yapabilir.
- Anonim okuma yalnızca onaylı üreticilerin **herkese açık kolonlarını** (iletişim hariç) veren bir view üzerinden.
- Yönetici sayfası sunucu tarafında service-role ile çalışır; `ADMIN_PASSWORD` ile korunur (cookie). Service-role anahtarı istemciye gitmez.
- Formlarda honeypot alanı ve basit hız sınırı (spam).

### 6.3 Brief formu
Mevcut alanlar kalır (ürün açıklaması, niş, stiller, platform, paket). **Eklenen:** video başına bütçe aralığı (min–max). Bütçe, uyumun en güçlü metriklerinden biri.

### 6.4 Eşleştirme puanı (sunucu tarafı, açıklanabilir)
Ağırlıklı, 0–100, uydurma taban/tavan yok:
niş 35 · stil 20 · platform 15 · bütçe uyumu 20 · teslim süresi 10 (+ anahtar kelime ile eşitlik bozma).
Eşik: ≥60 "uygun aday". Eşiği geçen onaylı aday sayısı **3'ten azsa** marka "sizin için arıyoruz" durumunu görür; talep yine kaydedilir.
Her sonuçta gerekçe cümlesi puanın gerçek bileşenlerinden üretilir.

### 6.5 Marka akışı
Brief → (anında) sonuç/arıyoruz → marka aday seçer → iletişim bilgisi + KVKK onayı → talep kaydedilir → "dönüyoruz" onayı. Mevcut `BriefBuilder`, `CreatorCard`, `SelectionBar`, `MatchModal` bileşenleri korunup gerçek veriye bağlanır.

### 6.6 Yönetici sayfası (`/admin`)
Talep listesi (yeniden eskiye), her talebin detayı, sıralı aday listesi (puanla), her aday için önceden doldurulmuş `wa.me` bağlantısı, talep durumu değiştirme, bekleyen üretici başvurularını onayla/reddet.

### 6.7 Üretici başvurusu
Mevcut `CreatorApplyModal` genişler: ad, link, şehir, WhatsApp, e-posta, nişler, stiller, platformlar, fiyat, teslim süresi, örnek video linki, kısa tanıtım + KVKK onayı. `pending` olarak kaydedilir.
**Görünürlük:** üretici CTA'sı mobilde de görünür, hero'da ve sayfa altında ikinci bir yerde bulunur (şu an mobilde gizli).

### 6.8 SEO
- `lang="tr"`, sayfa başına title/description, canonical, Open Graph + Twitter, OG görseli.
- `sitemap`, `robots`, JSON-LD (Organization, Service, mevcut SSS'ten FAQPage).
- Sektör sayfaları: `/ugc/[niche]` (6 niş), her biri özgün Türkçe içerik; brief formuna o nişi önceden seçerek bağlanır.
- `Ajans Adı` yer tutucusu gerçek ürün adıyla değişir.

### 6.9 Kapsam dışına kayabilecek (zaman kalırsa)
Herkese açık üretici profil sayfaları (`/uretici/[slug]`, indekslenebilir), yeni talepte kurucuya e-posta bildirimi.

### 6.10 Mevcut içerik
`data/creators.ts` içindeki 12 uydurma üretici **canlı sonuçlarda gösterilmez** (anti-hedef). Dosya yalnızca tip/sabit tanımları (niş, stil, platform listeleri) için tutulur; örnek veriler yerel geliştirme seed'ine taşınır.

### 6.11 Yayın
Yeni GitHub repo → Vercel (otomatik deploy). Ortam değişkenleri: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BRAND_NAME`.

## 7. Builder'a bırakılanlar
Tablo/kolon adlandırma ayrıntıları, formların doğrulama kuralları, boş durum ve hata metinleri, görsel ince ayar, SEO sayfa metinlerinin yazımı, event isimleri.

## 8. Kullanıcıdan alınacak girdiler (engelleyici değil, config)
Ürün adı, alan adı, boş bir Supabase projesi, yeni GitHub repo adresi, yönetici şifresi. Hazır olana kadar değerler config/env'den okunur.

## 9. Tahmini sıra (bir gün)
1. Repo push + Supabase şeması + RLS
2. Brief → puanlama → sonuç → talep kaydı (çekirdek)
3. Üretici başvuru formu + yönetici sayfası
4. SEO (meta, sitemap, JSON-LD, sektör sayfaları)
5. Vercel deploy + canlı duman testi
6. (Kalırsa) profil sayfaları, bildirim
