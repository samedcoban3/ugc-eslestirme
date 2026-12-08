# UGC Eşleştirme Platformu MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Markaların brief'ini gerçek üreticilerle puanlayıp kaydeden, kurucuya yönetici sayfası veren, SEO'lu ve Vercel'de canlı bir PMF test sitesi.

**Architecture:** Mevcut Next.js 16 landing sayfası korunur; sahte üretici verisi kalkar. Tüm okuma/yazma, service-role anahtarıyla çalışan sunucu route'ları üzerinden Supabase'e gider (`lib/repo.ts`). Puanlama saf bir fonksiyondur (`lib/matching.ts`) ve hem marka sonuçları hem yönetici sayfası tarafından kullanılır.

**Tech Stack:** Next.js 16.5.1 (App Router), React 19, Tailwind 4, Supabase (Postgres), zod, vitest, Vercel.

**Spec:** `docs/superpowers/specs/2026-12-08-ugc-matching-mvp-design.md`

## Global Constraints

- **Next.js 16 farklıdır (AGENTS.md):** API kullanmadan önce `node_modules/next/dist/docs/app/` altındaki ilgili kılavuzu oku. Bilinenler: `params`/`searchParams` Promise'tir (`PageProps<'/ugc/[niche]'>` yardımcısı), `cookies()` async'tir, `middleware` yerine `proxy` vardır, `sitemap.ts`/`robots.ts`/`opengraph-image.tsx` dosya kuralları kullanılır.
- Stage'leme **açık dosya yoluyla** yapılır. `.agents/`, `.taste-skill/`, `skills-lock.json` commit edilmez.
- Arayüz metni Türkçe. Uydurma istatistik, referans, yorum, üretici **yok**.
- Üretici `whatsapp`/`email` alanları `/admin` dışında hiçbir yanıtta ve sayfada bulunmaz.
- `SUPABASE_SERVICE_ROLE_KEY` yalnız sunucu kodunda; `NEXT_PUBLIC_` önekiyle kullanılmaz.
- Puan 0–100 tam sayı; taban/tavan sıkıştırma yok. Uygun aday eşiği `60`, "eşleşti" için en az `3` uygun aday.
- Erişim modeli: tablolarda RLS açık, **anon policy yok**; tüm erişim sunucu route'larından service-role ile. (Spec 6.2'den daha sıkı; kullanıcıya görünür davranış aynı.)
- Honeypot alanı adı `website`; doluysa istek `200 {ok:true}` ile sessizce atılır, kayıt yazılmaz.
- Her iki formda KVKK onayı (`consent: true`) zorunlu.
- Görsel dil: Tailwind token'ları `bone/paper/ink/muted/line/accent`, `font-display`, dokunmatik hedef `min-h-[44px]`.
- Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (kullanılmasa da tanımlı), `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BRAND_NAME`.

## Review Focus

1. **Havuz boş / aday yetersiz:** `/api/match` hata vermez, `status:"searching"` ve `creators:[]` döner; marka yine de talep gönderebilir (seçili üretici 0).
2. **Bütçe/brief geçersiz:** `budgetMax < budgetMin`, boş/çok kısa ürün açıklaması → `400` ve Türkçe hata mesajı.
3. **Telefon biçimleri:** `0532 000 00 00`, `+90 532 000 00 00`, `532 000 00 00` hepsi `905320000000`; çöp metin `null` ve kırık `wa.me` bağlantısı üretilmez.
4. **Spam/çift gönderim:** honeypot dolu ya da aynı iletişim 60 sn içinde tekrar → kayıt yok.
5. **Gizlilik:** `/api/match` yanıtında hiçbir üretici için `whatsapp`/`email` anahtarı yok; `/admin` şifresiz/yanlış çerezle erişilemez, bilinmeyen sektör slug'ı 404.

---

### Task 1: Altyapı, config ve ortak tipler

**Files:**
- Modify: `package.json` (deps: `@supabase/supabase-js`, `zod`, `@vercel/analytics`; dev: `vitest`; script `"test": "vitest run"`)
- Create: `vitest.config.ts` (node ortamı, `@` → proje kökü alias'ı), `.env.example`, `lib/config.ts`
- Modify: `data/creators.ts`, `components/AgencyDeepDive.tsx` (yalnız import sağlam kalıyor mu kontrolü)

**Interfaces:**
- Produces (`lib/config.ts`): `BRAND_NAME: string` (env yoksa `"UGC Eşleştirme"`), `SITE_URL: string` (env yoksa `"http://localhost:3000"`).
- Produces (`data/creators.ts`; `Niche`, `VideoStyle`, `Platform`, `VideoPackage`, `NICHES`, `VIDEO_STYLES`, `PLATFORMS`, `VIDEO_PACKAGES`, `formatTRY` aynen kalır):
  - `type Turnaround = "24 Saat" | "48 Saat" | "3 Gün"`, `TURNAROUNDS: Turnaround[]`
  - `BriefState` = eski alanlar + `budgetMin: number; budgetMax: number`
  - `PublicCreator { id; slug; name; handle; city; niches: Niche[]; styles: VideoStyle[]; platforms: Platform[]; pricePerVideo: number; turnaround: Turnaround; sampleVideoUrl: string; bio: string }`
  - `MatchedCreator extends PublicCreator { matchScore: number; matchReason: string }`
  - `DEMO_PRESETS` kalır, her brief'e `budgetMin: 1500, budgetMax: 3000` eklenir.
  - **Silinenler:** `CREATORS`, `Creator`, `matchCreators`, `tokenizeTurkish` (uydurma üreticiler canlıya girmez).

- [ ] **Step 1:** Bağımlılıkları kur, `vitest.config.ts` yaz. Doğrula: `npx vitest run` "No test files found" ile çıkar (hata değil, kurulum çalışıyor).
- [ ] **Step 2:** `data/creators.ts`'yi yukarıdaki arayüze indir; `lib/config.ts` ve `.env.example`'ı yaz (tüm env anahtarları, değersiz).
- [ ] **Step 3:** `app/page.tsx` ve bileşenler henüz derlenmez (sonraki task'lar düzeltir); bu yüzden doğrulama `npx tsc --noEmit -p .` çıktısında **yalnız** `data/creators.ts` ve `lib/config.ts` hatasız olmalı. Hatalar `CREATORS/matchCreators` kullanan dosyalardan gelmeli.
- [ ] **Step 4: Commit** — `git add package.json package-lock.json vitest.config.ts .env.example lib/config.ts data/creators.ts && git commit -m "chore: tooling, config and shared types"`

---

### Task 2: Eşleştirme motoru (TDD)

**Files:**
- Create: `lib/matching.ts`
- Test: `tests/matching.test.ts`

**Interfaces:**
- Consumes: `BriefState`, `PublicCreator`, `MatchedCreator` (Task 1).
- Produces:
  - `const GOOD_MATCH_SCORE = 60`, `const MIN_GOOD_MATCHES = 3`
  - `scoreCreator(brief: BriefState, creator: PublicCreator): { score: number; reason: string }`
  - `rankCreators(brief: BriefState, creators: PublicCreator[]): MatchedCreator[]` — puana göre azalan; eşitlikte ürün açıklamasındaki kelimelerin üretici `bio+niches` metninde geçme sayısı, sonra düşük fiyat.
  - `decideStatus(ranked: MatchedCreator[]): "matched" | "searching"` — puanı `>= 60` olanlar `>= 3` ise `"matched"`.

Puan bileşenleri (toplam 100): niş eşleşirse 35; stil `20 × eşleşen/briefteki stil sayısı`; platform eşleşirse 15; bütçe: fiyat `<= budgetMax` ise 20, üstündeyse `20 × max(0, 1 − (fiyat−budgetMax)/budgetMax)`; teslim: `"24 Saat"=10, "48 Saat"=7, "3 Gün"=4`. Toplam `Math.round`. `reason` yalnız gerçekten eşleşen bileşenleri Türkçe cümlede sayar (uydurma ifade yok).

- [ ] **Step 1: Failing testler** (`tests/matching.test.ts`), kayıt altına alınan değerlerle:
  - `tam eşleşme 97 verir`: niş ✓, 2/2 stil, platform ✓, fiyat ≤ bütçe, `"48 Saat"` → `35+20+15+20+7 = 97`.
  - `yalnız niş+bütçe+3 gün 59 verir ve eşiğin altında kalır` (`35+0+0+20+4`).
  - `bütçe aşımı kademeli düşer`: bütçeMax 2000, fiyat 3000 → bütçe bileşeni 10; fiyat 4000 → 0.
  - `rankCreators eşit puanda düşük fiyatlıyı öne alır`.
  - `decideStatus 2 uygun adayda "searching", 3'te "matched" döner`.
  - `boş havuzda rankCreators [] ve decideStatus "searching" döner`.
- [ ] **Step 2:** `npx vitest run tests/matching.test.ts` → FAIL ("scoreCreator is not exported").
- [ ] **Step 3:** `lib/matching.ts`'yi yukarıdaki imzalarla yaz.
- [ ] **Step 4:** Aynı komut → tüm testler PASS.
- [ ] **Step 5: Commit** — `git add lib/matching.ts tests/matching.test.ts && git commit -m "feat: honest weighted matching engine"`

---

### Task 3: Doğrulama, telefon ve slug yardımcıları (TDD)

**Files:**
- Create: `lib/phone.ts`, `lib/slug.ts`, `lib/validation.ts`
- Test: `tests/phone.test.ts`, `tests/slug.test.ts`, `tests/validation.test.ts`

**Interfaces:**
- Produces:
  - `normalizeTrPhone(input: string): string | null` — yalnız rakamları alır; `0`/`90` öneklerini atıp 10 hane ve `5` ile başlıyorsa `"90"+10 hane`, aksi `null`.
  - `slugify(text: string): string` — Türkçe harfleri ASCII'ye çevirir (`ş→s ı→i ğ→g ü→u ö→o ç→c`), küçük harf, tire.
  - `briefSchema`, `requestSchema`, `creatorApplicationSchema` (zod) ve `type BriefInput`, `type BrandRequestInput`, `type CreatorApplication`.
    - `briefSchema`: `productDescription` 10–1000 karakter; `niche/styles(≥1)/platform/videoPackage` mevcut sabitlerden; `budgetMin` ≥ 0, `budgetMax` ≥ `budgetMin` ve ≤ 100000.
    - `requestSchema`: `{ brief, brandName 2–120, contact 5–120, note ≤500 opsiyonel, chosenCreatorIds: uuid[] (≤10, boş olabilir), consent: true }`.
    - `creatorApplicationSchema`: `name 2–100, handle 2–200, city ≤80 opsiyonel, whatsapp (normalizeTrPhone ≠ null), email, niches/styles/platforms (her biri ≥1), pricePerVideo 200–50000 tam sayı, turnaround ∈ TURNAROUNDS, sampleVideoUrl http(s) URL, bio ≤400, consent: true`.

- [ ] **Step 1: Failing testler:**
  - phone: `"0532 000 00 00"`, `"+90 532 000 00 00"`, `"532 000 00 00"` → `"905320000000"`; `"abc"` ve `"0212 000 00 00"` → `null`.
  - slug: `slugify("Ece Nur Yılmaz") === "ece-nur-yilmaz"`, `slugify("Çağlar Şen İ") === "caglar-sen-i"`.
  - validation: `budgetMax < budgetMin` reddedilir; `consent:false` reddedilir; geçerli brief kabul edilir; `whatsapp:"abc"` reddedilir; `chosenCreatorIds:[]` kabul edilir.
- [ ] **Step 2:** `npx vitest run tests/phone.test.ts tests/slug.test.ts tests/validation.test.ts` → FAIL.
- [ ] **Step 3:** Üç modülü yaz (imzalar yukarıda).
- [ ] **Step 4:** Aynı komut → PASS.
- [ ] **Step 5: Commit** — `git add lib/phone.ts lib/slug.ts lib/validation.ts tests && git commit -m "feat: validation, phone and slug helpers"`

---

### Task 4: Supabase şeması ve veri erişim katmanı

**Files:**
- Create: `supabase/migrations/0001_init.sql`, `lib/supabase-admin.ts`, `lib/repo.ts`

**Interfaces:**
- Produces (`lib/supabase-admin.ts`): `getAdminClient(): SupabaseClient` (env eksikse anlaşılır hata fırlatır).
- Produces (`lib/repo.ts`), hepsi sunucu tarafı:
  - `listApprovedCreators(): Promise<PublicCreator[]>` — iletişim kolonları **seçilmez**.
  - `listApprovedCreatorsWithContact(): Promise<(PublicCreator & { whatsapp: string; email: string })[]>`
  - `insertCreatorApplication(input: CreatorApplication): Promise<void>` — `status='pending'`, slug = `slugify(name) + "-" + 4 rastgele harf`.
  - `insertBrandRequest(input: BrandRequestInput, chosen: { creatorId: string; score: number }[]): Promise<{ id: string }>`
  - `hasRecentSubmission(table: "brand_requests" | "creators", contact: string): Promise<boolean>` — son 60 sn.
  - `insertEvent(e: { name: string; sessionId: string; props?: Record<string, unknown> }): Promise<void>`
  - `countEvents(): Promise<Record<string, number>>`
  - `listRequests(): Promise<AdminRequestRow[]>`, `getRequest(id: string): Promise<AdminRequestDetail | null>`, `setRequestStatus(id: string, status: "new" | "in_progress" | "done"): Promise<void>`
  - `listPendingCreators(): Promise<AdminCreatorRow[]>` (iletişim dahil), `setCreatorStatus(id: string, status: "approved" | "rejected"): Promise<void>`
  - Admin tipleri aynı dosyada tanımlanıp export edilir; `AdminRequestDetail` brief'i `BriefState` olarak ve seçilen üreticileri (`{ creator, score }[]`) içerir.

Tablolar (spec 6.1): `creators` (spec alanları + `price_per_video int`, `turnaround text`, `status text default 'pending'`), `brand_requests` (brief alanları + `budget_min/max int`, `status text default 'new'`), `request_creators (request_id, creator_id, score int, chosen bool)`, `events (id, name, session_id, props jsonb, created_at)`. Dört tabloda `enable row level security`, hiç policy yok.

- [ ] **Step 1:** Kullanıcıdan Supabase proje kimliğini al (`list_projects` ile doğrula), `.env.local`'e URL ve anahtarları yazdırması için kullanıcıya sor. Anahtarları sohbete yazdırma.
- [ ] **Step 2:** Migration'ı yaz ve Supabase MCP `apply_migration` ile uygula. Doğrula: `list_tables` dört tabloyu `rls_enabled: true` gösterir; `get_advisors` (security) "RLS disabled" uyarısı vermez.
- [ ] **Step 3:** `lib/supabase-admin.ts` ve `lib/repo.ts`'i yaz (kolon snake_case ↔ tipler camelCase eşlemesi repo içinde).
- [ ] **Step 4:** Duman testi: geçici bir betikle `.env.local` değerleriyle bir `creators` satırı ekle, `listApprovedCreators()` boş döner (pending), satırı SQL ile `approved` yap, bu kez dolu döner ve çıktıda `whatsapp` anahtarı yok. Test satırını sil.
- [ ] **Step 5: Commit** — `git add supabase lib/supabase-admin.ts lib/repo.ts && git commit -m "feat: supabase schema and data access layer"`

---

### Task 5: Herkese açık API route'ları (TDD)

**Files:**
- Create: `app/api/match/route.ts`, `app/api/requests/route.ts`, `app/api/creators/route.ts`, `app/api/events/route.ts`
- Test: `tests/api.test.ts` (`vi.mock("@/lib/repo")`)

**Interfaces:**
- Consumes: `lib/validation.ts`, `lib/matching.ts`, `lib/repo.ts`.
- Produces (hepsi `POST`, JSON):
  - `/api/match`: gövde `BriefInput` → `200 { status: "matched" | "searching"; creators: MatchedCreator[] }` (`searching` iken `creators: []`; `matched` iken ilk 12). Yan etki: `brief_matched` olayı (best-effort, hata yutulur). Geçersiz gövde → `400 { error: string }`.
  - `/api/requests`: gövde `BrandRequestInput` + `website?` → doğrula, sunucuda yeniden puanla, `chosenCreatorIds` içindeki her id için `{creatorId, score}` üret (havuzda olmayan id yok sayılır), `insertBrandRequest`, `request_submitted` olayı → `200 { ok: true }`.
  - `/api/creators`: gövde `CreatorApplication` + `website?` → `insertCreatorApplication`, `creator_applied` olayı → `200 { ok: true }`.
  - `/api/events`: gövde `{ name, sessionId, props? }`; `name` yalnız `brief_started | brief_matched | creator_apply_opened` → `200 { ok: true }`, diğer adlar `400`.
  - `website` doluysa veya `hasRecentSubmission` doğruysa: `200 { ok: true }`, kayıt yok.

- [ ] **Step 1: Failing testler:**
  - `match: boş havuzda status "searching" ve creators []`.
  - `match: 3 uygun adayda "matched"; yanıt JSON'unda "whatsapp" ve "email" geçmez` (Review Focus 5).
  - `match: budgetMax < budgetMin → 400`.
  - `requests: honeypot dolu → 200 ve insertBrandRequest çağrılmadı`.
  - `requests: yinelenen iletişim (hasRecentSubmission true) → 200 ve insert yok`.
  - `requests: consent false → 400`.
  - `requests: havuzda olmayan chosen id sessizce atılır`.
  - `events: bilinmeyen ad → 400`.
- [ ] **Step 2:** `npx vitest run tests/api.test.ts` → FAIL.
- [ ] **Step 3:** Route'ları yaz (`export async function POST(req: Request)`; Next 16 route kılavuzunu kontrol et).
- [ ] **Step 4:** Aynı komut → PASS.
- [ ] **Step 5: Commit** — `git add app/api tests/api.test.ts && git commit -m "feat: public api routes for match, requests, creators and events"`

---

### Task 6: Marka arayüzü gerçek veriye bağlanır

**Files:**
- Modify: `app/page.tsx`, `components/BriefBuilder.tsx`, `components/CreatorCard.tsx`, `components/SelectionBar.tsx`, `components/MatchModal.tsx`
- Create: `lib/track.ts`, `app/kvkk/page.tsx`

**Interfaces:**
- Consumes: `/api/match`, `/api/requests` (Task 5); `BriefState`, `MatchedCreator`.
- Produces: `track(name: "brief_started" | "brief_matched" | "creator_apply_opened", props?: Record<string, unknown>): void` — `sessionStorage`'da kalıcı `sessionId` ile `/api/events`'e `fetch` (hata yutulur).

Davranış:
- `BriefBuilder`: video başına bütçe için min–max alanları (varsayılan 1500–3000, adım 250); ilk değişiklikte `track("brief_started")`. Hızlı doldur ön ayarları kalır.
- `page.tsx`: `matchCreators` yerine `fetch("/api/match")`. Üç durum: yükleniyor, `matched` (kartlar), `searching` ("Sizin için üretici arıyoruz" + talep gönderme çağrısı). `searching` iken de "Talep Gönder" ile `MatchModal` açılır (seçili üretici 0 olabilir). "12 yerli üretici arasından" metni kaldırılır; sahte sayı yok.
- `CreatorCard`: sahte `previewImage`, `sampleScript`, yaş, ekipman, `completionRate` alanları kalkar. Üstte `frameTone(id)` (AgencySections'tan export'lu) renkli blok + baş harfler, `handle`, `bio`, nişler, `Teslim: {turnaround}`, fiyat, `%{matchScore} Eşleşme`, `matchReason`, "Örnek videoyu aç" (`sampleVideoUrl`, `rel="noopener noreferrer"`), seç butonu. Baş harfler `name`'den türetilir (yardımcı kart içinde).
- `SelectionBar`: `c.initials` yerine aynı türetme.
- `MatchModal`: gönderimde `POST /api/requests` (`brief`, `brandName`, `contact`, `note`, `chosenCreatorIds`, `consent`, gizli `website`). KVKK onay kutusu + `/kvkk` bağlantısı. Gönderim hatasında `role="alert"` Türkçe mesaj; başarıda mevcut onay ekranı. "2 saat içinde" gibi taahhüt metni "en kısa sürede" olur (söz verilmeyen süre yazılmaz).
- `app/kvkk/page.tsx`: veri sorumlusu için yer tutucu içeren Türkçe aydınlatma metni; sayfada "hukuki gözden geçirme gerekir" notu **kodda yorum** olarak kalır.

- [ ] **Step 1:** `lib/track.ts`'yi yaz. Doğrula: `npx tsc --noEmit -p .` bu dosya için hatasız.
- [ ] **Step 2:** `BriefBuilder`, `page.tsx`, `CreatorCard`, `SelectionBar`, `MatchModal` ve `kvkk` sayfasını yukarıdaki davranışa göre güncelle.
- [ ] **Step 3:** `npm run build` hatasız biter ve `npm run lint` hatasız.
- [ ] **Step 4:** Elle doğrulama (dev sunucu + tarayıcı): havuz boşken brief gönder → "arıyoruz" durumu görünür ve `MatchModal` gönderimi Supabase `brand_requests`'te satır oluşturur. Onaylı 3 test üretici ekle → "matched" kartlar çıkar, ağ yanıtında iletişim alanı yok. Test verisini sil.
- [ ] **Step 5: Commit** — `git add app/page.tsx app/kvkk components/BriefBuilder.tsx components/CreatorCard.tsx components/SelectionBar.tsx components/MatchModal.tsx lib/track.ts && git commit -m "feat: wire brand flow to real data"`

---

### Task 7: Üretici başvurusu ve görünür CTA

**Files:**
- Modify: `components/CreatorApplyModal.tsx`, `app/page.tsx`, `components/Hero.tsx`

**Interfaces:**
- Consumes: `/api/creators`, `track`, `NICHES`, `VIDEO_STYLES`, `PLATFORMS`, `TURNAROUNDS`.

Davranış:
- Modal alanları: ad, link, şehir, WhatsApp, e-posta, nişler (çoklu), stiller (çoklu), platformlar (çoklu), video başı fiyat (₺), teslim süresi (select), örnek video linki, kısa tanıtım (≤400, sayaç), KVKK onayı, gizli `website`. Açılışta `track("creator_apply_opened")`. Başarıda "Başvurunuz alındı; incelendikten sonra profiliniz yayına girer" (söz verilen süre yok). Hata `role="alert"`.
- Header'daki "Üretici Ol" mobilde de görünür (`hidden sm:inline-flex` kalkar; dar ekranda kompakt boyut). `Hero`'ya ikincil "Üretici misiniz? Ücretsiz profil açın" bağlantısı (`onApplyAsCreator` prop'u). Sayfa altı CTA (FaqAndFooter öncesi) ikinci giriş noktası olur.

- [ ] **Step 1:** Modal ve CTA değişikliklerini uygula.
- [ ] **Step 2:** `npm run build` ve `npm run lint` hatasız.
- [ ] **Step 3:** Elle: 375px genişlikte "Üretici Ol" görünür; formu gönder → `creators`'ta `status='pending'` satırı oluşur; boş zorunlu alanlarda gönderim reddedilir. Test satırını sil.
- [ ] **Step 4: Commit** — `git add components/CreatorApplyModal.tsx components/Hero.tsx app/page.tsx && git commit -m "feat: full creator application and visible mobile cta"`

---

### Task 8: Yönetici girişi, üretici onayı ve ölçüm özeti (TDD kısmı: auth)

**Files:**
- Create: `lib/admin-auth.ts`, `app/admin/layout.tsx`, `app/admin/login/page.tsx`, `app/admin/page.tsx`, `app/admin/creators/page.tsx`
- Test: `tests/admin-auth.test.ts`

**Interfaces:**
- Produces (`lib/admin-auth.ts`):
  - `adminToken(password: string): string` — `HMAC-SHA256(password, "ugc-admin-v1")` hex.
  - `isValidAdminToken(token: string | undefined, password: string | undefined): boolean` — `timingSafeEqual`; `password` boşsa daima `false`.
  - `requireAdmin(): Promise<void>` — `cookies()` içindeki `admin_session` geçersizse `redirect("/admin/login")`.
  - `ADMIN_COOKIE = "admin_session"`.

Davranış: `/admin/login` bir server action ile şifreyi doğrular, `httpOnly`, `sameSite: "lax"`, `secure` (production), 7 gün çerez yazar. `app/admin/layout.tsx` `noindex` metadata verir. **Her** admin sayfası ve server action'ı `requireAdmin()` çağırır (yalnız layout'a güvenilmez). `/admin` ana sayfa: `countEvents()` ile huni sayıları (brief başladı, brief eşleşti, talep gönderildi, üretici başvuru açıldı, üretici başvurdu) ve talep listesine bağlantı. `/admin/creators`: bekleyen başvurular (iletişim dahil) + Onayla/Reddet server action'ları (`setCreatorStatus`).

- [ ] **Step 1: Failing testler:** `doğru şifreyle üretilen token geçerli`, `yanlış token reddedilir`, `ADMIN_PASSWORD tanımsızsa her token reddedilir`, `token undefined iken false`.
- [ ] **Step 2:** `npx vitest run tests/admin-auth.test.ts` → FAIL.
- [ ] **Step 3:** `lib/admin-auth.ts`'yi yaz → testler PASS.
- [ ] **Step 4:** Sayfaları ve server action'ları yaz. Elle doğrula: çerezsiz `/admin` → `/admin/login`'e yönlenir; yanlış şifre girmez; doğru şifre girer; başvuru onaylanınca `/api/match` havuzuna katılır.
- [ ] **Step 5: Commit** — `git add lib/admin-auth.ts tests/admin-auth.test.ts app/admin && git commit -m "feat: admin auth, creator moderation and funnel metrics"`

---

### Task 9: Talep listesi ve sıralı aday detayı (TDD kısmı: WhatsApp)

**Files:**
- Create: `lib/whatsapp.ts`, `app/admin/requests/page.tsx`, `app/admin/requests/[id]/page.tsx`
- Test: `tests/whatsapp.test.ts`

**Interfaces:**
- Consumes: `normalizeTrPhone`, `rankCreators`, `listApprovedCreatorsWithContact`, `listRequests`, `getRequest`, `setRequestStatus`, `requireAdmin`.
- Produces (`lib/whatsapp.ts`):
  - `waLink(phone: string, text: string): string | null` — `normalizeTrPhone(phone)` `null` ise `null`, aksi `https://wa.me/<numara>?text=<encodeURIComponent(text)>`.
  - `creatorMessage(brandName: string, brief: BriefState, creatorName: string): string` — Türkçe, marka adı, niş, platform, paket, bütçe aralığı ve "müsait misin?" sorusu.

Davranış: `/admin/requests` en yeniden eskiye talepler (marka, niş, platform, durum, tarih). Detayda brief tüm alanlarıyla, markanın seçtikleri (puanıyla) ve **güncel onaylı havuzdan** `rankCreators` ile canlı sıralanmış ilk 15 aday; her aday için `waLink` (null ise buton gösterilmez, "geçersiz numara" etiketi). Marka iletişimi telefonsa marka için de `waLink`. Durum değiştirme server action'ı (`new|in_progress|done`).

- [ ] **Step 1: Failing testler:** `waLink("0532 000 00 00","Merhaba") === "https://wa.me/905320000000?text=Merhaba"`; `waLink("abc","x") === null`; `metin URL-encode edilir (boşluk ve Türkçe harf)`; `creatorMessage çıktısı marka adı ve bütçe aralığını içerir`.
- [ ] **Step 2:** `npx vitest run tests/whatsapp.test.ts` → FAIL.
- [ ] **Step 3:** `lib/whatsapp.ts`'yi yaz → PASS.
- [ ] **Step 4:** Sayfaları yaz. Elle: test talebi oluştur, detayda adaylar puana göre sıralı, WhatsApp bağlantıları doğru numarayla açılıyor.
- [ ] **Step 5: Commit** — `git add lib/whatsapp.ts tests/whatsapp.test.ts app/admin/requests && git commit -m "feat: admin requests with ranked candidates and whatsapp links"`

---

### Task 10: SEO temeli (TDD kısmı: JSON-LD)

**Files:**
- Create: `data/faqs.ts`, `lib/jsonld.ts`, `components/JsonLd.tsx`, `app/robots.ts`, `app/sitemap.ts`, `app/opengraph-image.tsx`
- Modify: `app/layout.tsx`, `app/page.tsx`, `components/AgencySections.tsx`, `components/AgencyDeepDive.tsx`
- Test: `tests/jsonld.test.ts`

**Interfaces:**
- Produces: `FAQS: { q: string; a: string }[]` (`data/faqs.ts`, `AgencySections`'tan taşınır; içerik aynı, ancak "ödeme alınmaz" ve "süresiz kullanım hakkı" gibi iş taahhütlerini kullanıcıya doğrulat — metni değiştirme, yalnız Task sonunda kullanıcıya hatırlat).
- Produces (`lib/jsonld.ts`): `organizationLd(): object`, `faqLd(faqs: { q: string; a: string }[]): object` (`FAQPage`), `breadcrumbLd(items: { name: string; path: string }[]): object`; hepsi `SITE_URL`/`BRAND_NAME` kullanır.
- Produces (`components/JsonLd.tsx`): `JsonLd({ data }: { data: object })` — `<script type="application/ld+json">`; `<` karakterlerini `<` ile kaçırır.
- `app/layout.tsx`: `metadataBase: new URL(SITE_URL)`, `title: { default, template: "%s | " + BRAND_NAME }`, description, `openGraph` (`locale: "tr_TR"`, `type: "website"`), `twitter: summary_large_image`, `alternates.canonical: "/"`.
- `app/robots.ts`: izin `/`, engel `/admin` ve `/api`, `sitemap` URL'i. `app/sitemap.ts`: `/`, `/kvkk`, 6 sektör sayfası (Task 11 sabitini kullanır; Task 11 bitene kadar yalnız `/` ve `/kvkk`).
- `app/opengraph-image.tsx`: 1200×630, `BRAND_NAME` + tek cümle değer önerisi (`next/og`).
- "Ajans Adı" üç yerde (`app/page.tsx`, `AgencyDeepDive.tsx`, `AgencySections.tsx`) `BRAND_NAME` ile değişir.
- `app/page.tsx` ana sayfaya `organizationLd` ve `faqLd(FAQS)` JSON-LD'sini ekler. `@vercel/analytics` `<Analytics />` layout'a eklenir.

- [ ] **Step 1: Failing testler:** `faqLd "FAQPage" tipi ve soru sayısı kadar mainEntity üretir`; `JsonLd çıktısında "<" kaçırılır` (saf bir `serializeJsonLd(data: object): string` yardımcısı üzerinden test et); `breadcrumbLd position değerleri 1'den başlar`.
- [ ] **Step 2:** `npx vitest run tests/jsonld.test.ts` → FAIL.
- [ ] **Step 3:** `lib/jsonld.ts` (+ `serializeJsonLd`) yaz → PASS.
- [ ] **Step 4:** Kalan dosyaları yaz. Doğrula: `npm run build` hatasız; `npm run start` sonrası `curl -s localhost:3000/robots.txt`, `/sitemap.xml` beklenen içerikte; `curl -s localhost:3000 | grep -c 'application/ld+json'` ≥ 2; `/opengraph-image` 1200×630 PNG döner ve Türkçe karakterler (`ş ğ ı`) doğru çiziliyor (görüntüyü aç).
- [ ] **Step 5: Commit** — açık yollarla `git add data/faqs.ts lib/jsonld.ts components/JsonLd.tsx app/robots.ts app/sitemap.ts app/opengraph-image.tsx app/layout.tsx app/page.tsx components/AgencySections.tsx components/AgencyDeepDive.tsx tests/jsonld.test.ts && git commit -m "feat: seo foundation"`

---

### Task 11: Sektör sayfaları (TDD kısmı: slug eşlemesi)

**Files:**
- Create: `data/niche-pages.ts`, `app/ugc/[niche]/page.tsx`
- Modify: `app/sitemap.ts`, `app/page.tsx` (ön seçim)
- Test: `tests/niche-pages.test.ts`

**Interfaces:**
- Produces (`data/niche-pages.ts`):
  - `interface NichePage { slug: string; niche: Niche; title: string; description: string; h1: string; intro: string; points: string[]; faqs: { q: string; a: string }[] }`
  - `NICHE_PAGES: NichePage[]` — altı kayıt, slug'lar: `kozmetik-bakim`, `moda-aksesuar`, `teknoloji-uygulama`, `gida-takviye`, `ev-yasam`, `hizmet-yerel-isletme` (`NICHES` sırasıyla eşli).
  - `getNichePage(slug: string): NichePage | undefined`
- `app/ugc/[niche]/page.tsx`: `generateStaticParams`, `dynamicParams = false`, `generateMetadata` (title, description, canonical `/ugc/<slug>`), bilinmeyen slug'da `notFound()`, `JsonLd` (FAQPage + BreadcrumbList), `h1`, giriş, noktalar, SSS ve `href="/?niche=<slug>#eslesme"` CTA'sı; kısa üst bar (marka adı → `/`). Her sayfanın metni özgündür; sayfalar arası kopyala-yapıştır yok; uydurma rakam/referans yok.
- `app/page.tsx`: ilk render sonrası `?niche=<slug>` okunur, geçerliyse `brief.niche` ayarlanır ve eşleşme bölümüne kaydırılır.

- [ ] **Step 1: Failing testler:** `NICHE_PAGES 6 kayıt ve benzersiz slug içerir`; `her NichePage.niche NICHES içindedir ve her niş tam bir sayfaya sahiptir`; `getNichePage("yok") === undefined`; `title ≤ 60 ve description ≤ 160 karakter` (SEO sınırları).
- [ ] **Step 2:** `npx vitest run tests/niche-pages.test.ts` → FAIL.
- [ ] **Step 3:** `data/niche-pages.ts` (altı özgün Türkçe içerik) → PASS.
- [ ] **Step 4:** Sayfayı, sitemap güncellemesini ve ön seçimi yaz. Doğrula: `npm run build` altı rotayı statik üretir; `/ugc/yok` 404; `curl -s localhost:3000/sitemap.xml` altı sektör URL'sini içerir; `/ugc/kozmetik-bakim` CTA'sı ana sayfada "Kozmetik & Bakım"ı seçili açar.
- [ ] **Step 5: Commit** — `git add data/niche-pages.ts app/ugc app/sitemap.ts app/page.tsx tests/niche-pages.test.ts && git commit -m "feat: niche landing pages for seo"`

---

### Task 12: Yayın (GitHub + Vercel)

**Files:**
- Modify: yok (config/ortam)

**Interfaces:** Kullanıcıdan gelen: GitHub repo adresi, Vercel hesabı/ekibi, alan adı (varsa), ortam değerleri.

- [ ] **Step 1:** `npm test`, `npm run lint`, `npm run build` üçü de hatasız.
- [ ] **Step 2:** **Kullanıcının onayıyla:** `git branch -M main`, `git remote add origin <kullanıcının repo adresi>`, `git push -u origin main`. (Push dış etkilidir; adres ve onay olmadan çalıştırma.)
- [ ] **Step 3:** Vercel projesini repoya bağla (Vercel MCP `create_project` ya da kullanıcı panelden) ve altı ortam değişkenini ekle; `NEXT_PUBLIC_SITE_URL` canlı adrese eşit. Ortam değerlerini sohbette yazdırma.
- [ ] **Step 4:** Canlı duman testi: ana sayfa 200; `/robots.txt`, `/sitemap.xml`, `/opengraph-image`; `/admin` giriş sayfasına yönlenir; canlıda bir test brief'i gönder, `/admin/requests`'te göründüğünü doğrula, test verisini sil.
- [ ] **Step 5:** Kullanıcıya hatırlat: Search Console'a sitemap ekle; Task 10'daki SSS taahhütleri ("ödeme alınmaz", "süresiz kullanım hakkı") ve `/kvkk` metni yayın öncesi doğrulanmalı.

---

## Self-Review

- **Spec kapsamı:** 6.1 → T4; 6.2 → T4/T5/T8 (sapma Global Constraints'te yazılı); 6.3 → T1/T6; 6.4 → T2; 6.5 → T6; 6.6 → T8/T9; 6.7 → T7; 6.8 → T10/T11; 6.9 (profil sayfaları, e-posta bildirimi) → **bilerek plan dışı** (spec "zaman kalırsa"); 6.10 → T1/T6; 6.11 → T12; ölçüm → T5/T6/T7/T8.
- **Tip tutarlılığı:** `BriefState`, `PublicCreator`, `MatchedCreator`, `BrandRequestInput`, `CreatorApplication`, `rankCreators`, `decideStatus`, `normalizeTrPhone`, `waLink` tüm task'larda aynı adlarla kullanılır.
- **Orantı:** Kod gövdeleri yok, imza/test/değerler var.
