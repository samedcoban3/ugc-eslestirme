# Landing Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ana sayfayı brief-first, Twirl havasında, sade 6 ekranlık bir sayfaya çevirmek; eski ajans bölümlerini silmek.

**Architecture:** Tüm görünüm Tailwind token'larından (`bone/paper/ink/muted/line/accent`, `font-display/font-sans`) geldiği için önce token ve yazı tipi değişir; admin, `/kvkk`, `/ugc/[niche]` sayfaları otomatik yeni görünümü alır. Ana sayfa `app/page.tsx` küçük bileşenlere bölünür (üst menü, hero + brief çubuğu, nasıl çalışır, eşleşme alanı, sektörler, üretici bandı, SSS + alt bilgi). İş mantığı (API, matching, admin) değişmez; yalnızca brief varsayılanları ve bütçe aralıkları küçük, test edilebilir bir modüle (`lib/brief.ts`) taşınır.

**Tech Stack:** Next.js 16.5 (App Router, Cache Components), React 19, Tailwind 4, `next/font/google` (Instrument Sans), gsap (yalnızca kart girişinde, mevcut), lucide-react, vitest.

**Spec:** `docs/superpowers/specs/2026-12-08-landing-redesign-design.md` (iş mantığı için `2026-12-08-ugc-matching-mvp-design.md`). Next.js'e dokunmadan önce `AGENTS.md` gereği `node_modules/next/dist/docs/` ilgili rehber okunur.

## Global Constraints

- Renkler: zemin `#f9f8f5`, yüzey `#ffffff`, mürekkep `#282422`, soluk metin `#6b6560`, çizgi `#e6e2da`; arayüz vurgusu `#167a4d` (küçük metin, hover zemini), büyük başlık sözü vurgusu `#1f9d63`. Mor, gradyan, koyu tema, parıltı, cam (blur) efekti yok.
- Yazı: yalnızca Instrument Sans; başlık ağırlığı 500, satır aralığı ~1.05–1.1; serif ve `italic` vurgu yok (`em` normal stil, yeşil).
- Şekil: butonlar ve üst menü/brief çubuğu hap biçimli (`rounded-full`, mevcut), kartlar `rounded-2xl`/`rounded-3xl`.
- Metin: düz Türkçe; sahte üretici, yorum, logo, sayaç yok; görsel altına açıklama yok; "48 saat içinde dönelim" sözü kullanıcıca onaylı.
- Her sayfa genişliğinde (1440, 1024, 768, 390) yatay taşma yok; dokunma hedefleri ≥ 44 px; sol ve sağ kenar boşlukları eşit.
- Hareket: hero girişte bir kez; tek "an" Nasıl çalışır'da; hover: kart 2 px yukarı, fotoğraf 1.02, buton basınca küçülür; `prefers-reduced-motion` altında hiçbir içerik gizli kalmaz.
- Mevcut testler yeşil kalır; lint komutu `npx eslint app components lib data tests --quiet`; tsc: `npx tsc --noEmit`.
- Her görev sonunda commit; mesaj sonu `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. `.agents/`, `.taste-skill/`, `skills-lock.json`, `.env.local` asla commit edilmez.

## Review Focus

- `?niche=<slug>` ile gelen ziyaretçi (niche sayfalarındaki "Brief Başlat" `/?niche=…#eslesme` bağlantısı): çubukta sektör seçili görünür, sayfa hero'ya (çubuğa) iner, sonuç alanı kendiliğinden açılmaz.
- Özel bütçe (en az > en çok) ya da boş ürün açıklaması: gönder düğmesi engellenir/uyarı çıkar; açıklama boşken `/api/match` yine geçerli bir brief alır (min 10 karakter şartı).
- `/api/match` hata verir ya da yavaşsa: yükleniyor ve hata durumu görünür, çubuk tekrar kullanılabilir; tekrar dene çalışır.
- 390 px'te çubuk dikey yığılır, taşma yok, seçili üretici çubuğu (`SelectionBar`) alt bilgiyle çakışmaz.
- `prefers-reduced-motion: reduce` açıkken ve JS gecikirken hero/adımlar görünür kalır (başlangıç `opacity:0` JS'e bağlı değil).

---

### Task 1: Tema token'ları ve yazı tipi

**Files:**
- Modify: `app/globals.css`, `app/layout.tsx`

**Interfaces:**
- Produces: Tailwind token'ları `bone/paper/ink/muted/line/accent/accent-soft` yeni değerlerle; yeni token `highlight` (`text-highlight`); `font-sans` ve `font-display` ikisi de Instrument Sans.

- [ ] **Step 1: Token'ları ve global stilleri değiştir.** `globals.css` `@theme inline` bloğunda renkleri Global Constraints'teki değerlerle değiştir (`accent-soft` `#e8f3ec`), `--color-highlight: #1f9d63` ekle, `--font-display` `--font-sans`'a eşitlenir; `html`/`body` arka plan ve renk sabitleri yeni değerlere, `:focus-visible` outline `#167a4d`. Ayrıca: `h1,h2,h3,h4,.font-display { font-weight: 500; letter-spacing: -0.02em; }`, `em { font-style: normal; }`, `h1 em, h2 em { color: var(--color-highlight); }`.
- [ ] **Step 2: `layout.tsx`'te yazı tiplerini değiştir.** `Instrument_Serif` ve `Plus_Jakarta_Sans` kaldırılır; `Instrument_Sans` (`variable: "--font-sans"`, subsets `latin`, `latin-ext`, ağırlıklar 400/500/600/700, `display: "swap"`) eklenir; `<html className>` yalnızca bu değişkeni ve `h-full antialiased` taşır.
- [ ] **Step 3: Doğrula.** Run: `npx tsc --noEmit && npx eslint app components lib data tests --quiet` — Expected: hatasız. `preview_start` `dev` ile `/kvkk` ve `/ugc/kozmetik-bakim` açılıp ekran görüntüsü alınır: sans yazı, `#f9f8f5` zemin, serif yok; konsolda hata yok.
- [ ] **Step 4: Commit** — `feat: new theme tokens and Instrument Sans`.

---

### Task 2: Brief varsayılanları ve bütçe aralıkları (`lib/brief.ts`)

**Files:**
- Create: `lib/brief.ts`, `tests/brief.test.ts`
- Modify: `data/creators.ts` (`DEMO_PRESETS` silinir)

**Interfaces:**
- Consumes: `BriefState`, `NICHES`, `PLATFORMS`, `VIDEO_STYLES`, `VIDEO_PACKAGES` (`data/creators.ts`); `briefSchema` (`lib/validation.ts`).
- Produces:
  - `interface BudgetRange { id: string; label: string; min: number; max: number }`
  - `const BUDGET_RANGES: BudgetRange[]` — tam olarak: `1-2` "₺1.000–2.000" 1000–2000; `2-4` "₺2.000–4.000" 2000–4000; `4-8` "₺4.000–8.000" 4000–8000; `8+` "₺8.000 ve üzeri" 8000–20000.
  - `const DEFAULT_BRIEF: BriefState` — `niche: NICHES[0]`, `platform: PLATFORMS[0]`, `styles: [VIDEO_STYLES[0]]`, `videoPackage` önerilen paket (`VIDEO_PACKAGES` içinde adı "(Önerilen)" içeren), bütçe `2-4` aralığı, `productDescription: ""`.
  - `function budgetRangeIdFor(min: number, max: number): string` — eşleşen aralığın `id`'si, yoksa `"custom"`.
  - `function briefForMatch(brief: BriefState): BriefState` — `productDescription` kırpılmış hâlde 10 karakterden kısaysa `` `${niche} ürünü için ${platform} videosu` `` yazar, aksi hâlde kırpılmış metni korur.

- [ ] **Step 1: Başarısız testleri yaz** (`tests/brief.test.ts`): (a) `BUDGET_RANGES` her biri `min < max` ve ardışık aralıkta `sonraki.min === önceki.max`; (b) `budgetRangeIdFor(2000, 4000) === "2-4"`, `budgetRangeIdFor(1500, 3000) === "custom"`; (c) `briefSchema.safeParse(briefForMatch(DEFAULT_BRIEF)).success === true`; (d) 10+ karakterlik açıklama aynen (kırpılmış) korunur; (e) `DEFAULT_BRIEF` bütçesi `BUDGET_RANGES`'te `budgetRangeIdFor` ile `"2-4"` döner.
- [ ] **Step 2: Çalıştır, başarısız olduğunu gör.** Run: `npx vitest run tests/brief.test.ts` — Expected: FAIL (`@/lib/brief` yok).
- [ ] **Step 3: `lib/brief.ts`'i uygula** (yukarıdaki imzalar); `data/creators.ts`'ten `DEMO_PRESETS` ve türü silinir, başka kullanım kalmadığı `grep -rn DEMO_PRESETS app components lib data tests` ile görülür (`page.tsx`/`BriefBuilder.tsx` kullanımları Task 5–6'da temizlenene kadar geçici derleme hatası beklenir: bu yüzden bu adımda yalnızca `lib/brief.ts` yazılır, `DEMO_PRESETS` silme Task 6'ya bırakılır).
- [ ] **Step 4: Testleri çalıştır.** Run: `npx vitest run` — Expected: tüm testler PASS.
- [ ] **Step 5: Commit** — `feat: brief defaults and budget ranges`.

---

### Task 3: Üst menü, brief çubuğu ve hero

**Files:**
- Create: `components/SiteHeader.tsx`, `components/BriefBar.tsx`
- Modify: `components/Hero.tsx` (baştan yazılır), `app/globals.css` (hero giriş animasyonu)

**Interfaces:**
- Consumes: `BriefState`, `NICHES`, `PLATFORMS` (`data/creators.ts`); `BUDGET_RANGES`, `budgetRangeIdFor` (`lib/brief.ts`); `NICHE_PAGES` (`data/niche-pages.ts`); `BRAND_NAME` (`lib/config.ts`).
- Produces:
  - `SiteHeader({ onStartBrief: () => void; onApplyAsCreator: () => void })` — yüzen, hap biçimli, düz `paper` zeminli (blur yok), `border-line` ve yumuşak gölge; logo (`BRAND_NAME`), `#nasil` ve `#sektorler` bağlantıları (≥ md), "Üretici misin?" (≥ sm), "Brief başlat" koyu düğme.
  - `BriefBar({ brief: BriefState; onChange: (next: BriefState) => void; onSubmit: () => void; submitting: boolean })` — hap biçimli çubuk; üç etiketli `<select>` (Sektör: `NICHES`, Platform: `PLATFORMS`, Bütçe: `BUDGET_RANGES` + brief özel aralıktaysa seçili "Özel aralık" seçeneği) ve "Üreticileri eşleştir" düğmesi; her alan ≥ 44 px, ≥ sm yatay, < sm dikey; `brief.budgetMax < brief.budgetMin` iken düğme devre dışı.
  - `Hero({ brief; onChange; onSubmit; submitting })` — `<section id="eslesme">` içinde: h1 "Markanıza uygun <em>UGC üreticiyi</em> bulalım." (en az `text-5xl`, 500 ağırlık), alt satır "Brief'inizi bırakın, 48 saat içinde dönelim.", `BriefBar`, altı sektör bağlantısı (`/ugc/<slug>`, `NICHE_PAGES`'ten), "Ücretsiz · Kart gerekmez" satırı. İlk ekranda başka bölüm görünmez (`min-h-[100svh]`).

- [ ] **Step 1: Hero giriş animasyonunu CSS ile ekle.** `globals.css`: `@media (prefers-reduced-motion: no-preference)` içinde `.enter` sınıfı `opacity`/`translateY(12px)` → normal, 0.6 s, `animation-fill-mode: both`, `animation-delay` `--enter-delay` değişkeninden. Reduced-motion'da sınıf hiçbir şeyi gizlemez (başlangıç durumu animasyonun içinde, kural dışında değil).
- [ ] **Step 2: `BriefBar`'ı yaz.** Native `<select>` kullan (erişilebilir, mobilde yerel seçici), `appearance-none` + `ChevronDown` ikonu; her `<select>` için görünür etiket (`<label htmlFor>`); bütçe seçimi `onChange({...brief, budgetMin, budgetMax})`; sektör/platform `onChange({...brief, niche})`/`{...brief, platform}`.
- [ ] **Step 3: `SiteHeader` ve `Hero`'yu yaz** (yukarıdaki imzalar). Hero kapsayıcı `max-w-5xl mx-auto px-5 sm:px-8` (eşit kenarlar), başlık ve çubuk ortalı; ilk bölüm öğeleri `.enter` ile sırayla (`--enter-delay` 0, 80, 160, 240 ms).
- [ ] **Step 4: Doğrula (henüz sayfaya bağlı değil).** Run: `npx tsc --noEmit` — Expected: bu görevin dosyalarında hata yok (page.tsx eski `Hero` imzasını kullandığı için geçici hata Task 6'da kapanır; bu adımda `npx tsc --noEmit 2>&1 | grep -E "SiteHeader|BriefBar|Hero.tsx"` boş döner).
- [ ] **Step 5: Commit** — `feat: floating header, brief bar and new hero`.

---

### Task 4: Nasıl çalışır ve sektör kartları

**Files:**
- Create: `components/HowItWorks.tsx`, `components/NicheGrid.tsx`
- Modify: `app/globals.css` (adım belirişi)

**Interfaces:**
- Consumes: `NICHE_PAGES` (`data/niche-pages.ts`); mevcut fotoğraflar `public/photos/assets/img/photo-f194185160-960.jpg`, `photo-f197345488-960.jpg`, `photo-f82684008-960.jpg`.
- Produces: `HowItWorks()` (`<section id="nasil">`), `NicheGrid()` (`<section id="sektorler">`).

- [ ] **Step 1: `HowItWorks`'ü yaz.** Başlık "Nasıl çalışır?"; üç adım: "Brief'inizi bırakın" (sektör, platform, bütçe), "Üreticileri puanlarız" (niş, tarz, platform, bütçe, süre uyumu), "48 saatte dönüş yaparız" (uygun üreticilerle size ulaşırız); her adım numara + başlık + tek cümle, ikon yok. Yanında üç fotoğraf (`next/image`, `alt=""` dekoratif, altında yazı yok), hover'da `scale-[1.02]` kare çerçeve içinde. Tek "an": adımlar görünür alana girince sırayla belirir (IntersectionObserver + `data-visible` ile CSS geçişi; JS gelmeden/reduced-motion'da görünür: başlangıç gizliliği yalnızca `no-preference` medya kuralı ve `[data-js]` kökü altında).
- [ ] **Step 2: `NicheGrid`'i yaz.** Başlık "Sektörünüze göre bakın"; `NICHE_PAGES`'ten altı kart, her biri `<Link href="/ugc/${slug}">` (sektör adı, kısa `description`'ın ilk cümlesi değil — kartta yalnızca `niche` adı ve "UGC üreticiler" etiketi + ok), sadece tipografi (görsel yok), hover'da 2 px yukarı ve çizgi rengi koyulaşır, `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`.
- [ ] **Step 3: Doğrula.** Run: `npx tsc --noEmit 2>&1 | grep -E "HowItWorks|NicheGrid"` — Expected: boş çıktı.
- [ ] **Step 4: Commit** — `feat: how it works and niche grid sections`.

---

### Task 5: Eşleşme alanı ve ince ayar paneli

**Files:**
- Create: `components/MatchSection.tsx`, `components/RefinePanel.tsx`
- Delete: `components/BriefBuilder.tsx`

**Interfaces:**
- Consumes: `CreatorCard`, `BriefState`, `MatchedCreator`, `VIDEO_STYLES`, `VIDEO_PACKAGES`; `budgetRangeIdFor` (`lib/brief.ts`).
- Produces:
  - `type MatchState = "idle" | "loading" | "matched" | "searching" | "error"` (dışa aktarılır, `MatchSection.tsx`'ten).
  - `RefinePanel({ brief: BriefState; onChange: (next: BriefState) => void; onSubmit: () => void })` — "Eşleşmeyi inceltin" açılır paneli (`<details>`): ürün açıklaması metin alanı (placeholder "Ne satıyorsunuz? Ne tür video istiyorsunuz?"), video tarzı çipleri (çoklu, en az bir seçili), video sayısı (`VIDEO_PACKAGES`), özel bütçe en az/en çok sayı alanları (mevcut `BriefBuilder`'daki doğrulama metni "En çok tutar, en az tutardan küçük olamaz." korunur), "Eşleşmeleri güncelle" düğmesi (geçersiz aralıkta devre dışı).
  - `MatchSection({ brief; committedBrief; matchState; creators: MatchedCreator[]; selectedIds: string[]; onToggleSelect: (id: string) => void; onSelectTopThree: () => void; onRetry: () => void; onOpenRequest: () => void; onEditBrief: () => void; onBriefChange; onSubmit })` — `<section id="sonuclar">`: özet çipleri "Sektör · Platform · bütçe etiketi" + "Düzenle" (hero çubuğuna kaydırır), durumlar (yükleniyor `role="status"`, hata `role="alert"` + "Tekrar dene", "Sizin için üretici arıyoruz" + "Talebimi gönder", eşleşenler 4'lü ızgara + "Tüm eşleşmeleri gör (N)"), "Önerilen 3'lü paketi seç", `RefinePanel`. Yalnızca `matchState !== "idle"` iken render edilir.

- [ ] **Step 1: `RefinePanel`'i yaz** (`BriefBuilder`'daki stil ve doğrulama mantığı yeniden kullanılır; niş/platform çipleri ve "Hızlı doldur" bloğu kaldırılır).
- [ ] **Step 2: `MatchSection`'ı yaz** (`app/page.tsx` 326–423. satırlarındaki durum bloklarını taşır; metinler ve a11y rolleri birebir korunur).
- [ ] **Step 3: `BriefBuilder.tsx`'i sil.** Run: `grep -rn "BriefBuilder" app components` — Expected: yalnızca `app/page.tsx` (Task 6'da temizlenir).
- [ ] **Step 4: Doğrula.** Run: `npx tsc --noEmit 2>&1 | grep -E "MatchSection|RefinePanel"` — Expected: boş çıktı.
- [ ] **Step 5: Commit** — `feat: match results section and refine panel`.

---

### Task 6: Sayfayı birleştir, eski bölümleri sil

**Files:**
- Modify: `app/page.tsx` (baştan yazılır), `data/creators.ts` (`DEMO_PRESETS` silinir)
- Create: `components/CreatorBand.tsx`, `components/SiteFooter.tsx` (SSS + alt bilgi, `AgencySections.tsx` içindeki `FaqAndFooter`'dan taşınır)
- Delete: `components/ThreePhoneSpread.tsx`, `ReelWall.tsx`, `ProcessChat.tsx`, `AgencyDeepDive.tsx`, `AgencySections.tsx` (ve `Scenes.tsx` yalnızca silinenlerce kullanılıyorsa)

**Interfaces:**
- Consumes: Task 2–5 çıktıları; `FAQS` (`data/faqs.ts`); mevcut `MatchModal`, `CreatorApplyModal`, `SelectionBar`, `JsonLd`, `track`.
- Produces: `CreatorBand({ onApply: () => void })` ("UGC üreticisi misiniz?" + "Ücretsiz profil aç", tek ekranlık düz bant); `SiteFooter()` (SSS `<dl>` + KVKK bağlantısı + `BRAND_NAME` + yalnızca gerçek içerik: sahte adres/e-posta yok).

- [ ] **Step 1: `CreatorBand` ve `SiteFooter`'ı yaz.** SSS metinleri `data/faqs.ts`'ten okunur (değişmez); `AgencySections.tsx`'in `FaqAndFooter`'ında kullanılan KVKK bağlantısı ve metinler korunur; görsel altına açıklama yok. Silmeden önce `grep -rn "frameTone\|AgencySections\|AgencyDeepDive\|ReelWall\|ThreePhoneSpread\|ProcessChat\|Scenes" app components` ile başka kullanım var mı bak ve varsa o kullanımı taşı.
- [ ] **Step 2: `app/page.tsx`'i yeniden yaz.** Durum ve mantık korunur (`runMatch` `/api/match` çağrısını `briefForMatch(next)` ile yapar; `brief_started` takibi; `?niche=` deep link: seçili sektörü `brief.niche`'e yazar ve hero çubuğuna kaydırır, `runMatch` çağırmaz; mevcut `eslint-disable` yorumu korunur). Yerleşim: `SiteHeader`, `<main id="icerik">` içinde `Hero`, `MatchSection`, `HowItWorks`, `NicheGrid`, `CreatorBand`, `SiteFooter`; sonra `SelectionBar`, `MatchModal`, `CreatorApplyModal`. `scrollToBar` = `document.getElementById("eslesme")` üstüne kaydırma. gsap yalnızca eşleşen kart girişinde kalır (`ScrollTrigger` ve üst menüyü gizleme kodu kaldırılır). `JsonLd` bloklari korunur.
- [ ] **Step 3: Eski bölümleri sil ve `DEMO_PRESETS`'i kaldır.** Run: `grep -rn "DEMO_PRESETS\|ThreePhoneSpread\|ReelWall\|ProcessChat\|AgencyDeepDive\|AgencySections" app components lib data tests` — Expected: boş çıktı.
- [ ] **Step 4: Doğrula.** Run: `npx tsc --noEmit && npx eslint app components lib data tests --quiet && npx vitest run` — Expected: hatasız, tüm testler PASS. Run: `npm run build` — Expected: başarılı; `/`, `/ugc/[niche]` statik/Partial Prerender çıktısı.
- [ ] **Step 5: Tarayıcıda akışı dene.** `preview_start` `dev`: çubukta sektör/platform/bütçe değiştir, "Üreticileri eşleştir"e bas → sonuç alanı açılır; veri tabanı yokken `/api/match` hata durumu ve "Tekrar dene" görünür; `/?niche=moda-aksesuar#eslesme` çubukta "Moda & Aksesuar"ı seçili açar; konsolda uygulama hatası yok (veri tabanı/`SUPABASE` env eksikliği kaynaklı API hatası beklenen).
- [ ] **Step 6: Commit** — `feat: assemble brief-first landing page and remove legacy sections`.

---

### Task 7: Görsel doğrulama, parıltı ve kontroller

**Files:**
- Modify: ihtiyaç duyulan bileşen/stil dosyaları; `docs/superpowers/specs/2026-12-08-landing-redesign-design.md` (iki sapma notu)

- [ ] **Step 1: Dört genişlikte ekran görüntüsü al.** 1440×900, 1024×768, 768×1024, 390×844: her birinde yatay taşma yok (`document.documentElement.scrollWidth === window.innerWidth`), ilk ekranda yalnızca hero görünür, dokunma hedefleri ≥ 44 px (`javascript_tool` ile `button,a,select` yüksekliği taranır), sol ve sağ kenar boşlukları eşit. Bulunan her sorun düzeltilir.
- [ ] **Step 2: Hareketi dene.** Hero girişi bir kez oynar; `prefers-reduced-motion` emülasyonu altında tüm içerik görünür; Nasıl çalışır adımları kaydırınca sırayla belirir; hover kuralları (kart 2 px, fotoğraf 1.02, buton basılınca küçülür) çalışır.
- [ ] **Step 3: Diğer sayfalarda kontrol.** `/kvkk`, `/ugc/kozmetik-bakim`, `/admin/login` yeni temada okunaklı (kontrast, yazı); `/ugc/yok` hâlâ 404; `/sitemap.xml`, `/robots.txt` değişmedi.
- [ ] **Step 4: Fotoğraf kredisi.** `public/photos/assets/img/credits.json`'dan kullanılan üç fotoğrafın lisans bilgisi okunur; gerekiyorsa `SiteFooter`'a tek satır kredi eklenir (görsel altı açıklama yok).
- [ ] **Step 5: Taste skill denetimi (yapılabilirse).** Next dev sunucusu çalışırken skill'in `.agents/skills/design-taste-frontend/scripts/` altındaki `copy-lint.mjs`, `consistency.mjs` ve `gate.mjs` betiklerini `--start http://localhost:3000/` ile dene (kullanım `SKILL.md` bölüm 4, adım 6); çalışmazsa nedeni rapora yazılır, bu adım engel değildir.
- [ ] **Step 6: Spec'te iki sapmayı not et.** Spec'in "Şekil" satırında butonlar `rounded-full` olarak kalır (18 px yerine, 44–52 px yükseklikte görsel fark küçük), sektör kartları fotoğrafsız tipografiktir (elde sektörle eşleşen gerçek fotoğraf yok).
- [ ] **Step 7: Son kontroller ve commit.** Run: `npx tsc --noEmit && npx eslint app components lib data tests --quiet && npx vitest run && npm run build` — Expected: hepsi başarılı. Commit — `chore: visual polish and verification for landing redesign`.
