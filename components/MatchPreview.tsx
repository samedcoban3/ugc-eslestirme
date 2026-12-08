// Brief gönderilmeden önce sonuç alanının nasıl görüneceğini gösteren yapı önizlemesi.
// Gerçek üretici gibi görünmesin diye değer yerine alan adları ve boş çubuklar kullanılır.

const FIELDS = [
  { label: "Eşleşme puanı", hint: "niş, platform, bütçe ve süre uyumu" },
  { label: "Video tarzı", hint: "ve çalıştığı nişler" },
  { label: "Teslim süresi", hint: "gün cinsinden" },
  { label: "Video başı fiyat", hint: "bütçenize göre" },
];

const VISIBILITY = ["flex", "hidden sm:flex", "hidden lg:flex"];

function PreviewCard({ index }: { index: number }) {
  return (
    <div
      className={`flex-col overflow-hidden rounded-2xl border border-dashed border-line bg-paper ${VISIBILITY[index]}`}
    >
      <div className="relative flex h-32 items-center justify-center bg-accent-soft">
        <span className="h-14 w-14 rounded-full bg-aqua/60" aria-hidden="true" />
        <span className="absolute right-3 top-3 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-semibold text-bone">
          %— Eşleşme
        </span>
      </div>
      <div className="flex-1 space-y-4 p-4">
        <div className="space-y-2" aria-hidden="true">
          <div className="h-4 w-2/3 rounded bg-aqua/40" />
          <div className="h-3 w-1/3 rounded bg-aqua/25" />
        </div>
        <dl className="space-y-3">
          {FIELDS.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-3">
              <dt className="text-xs font-semibold text-ink">{f.label}</dt>
              <dd className="text-right text-xs text-muted">{f.hint}</dd>
            </div>
          ))}
        </dl>
        <div className="flex items-center justify-between border-t border-line pt-3">
          <span className="h-6 w-20 rounded bg-aqua/40" aria-hidden="true" />
          <span className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-bone">
            Listeye Ekle
          </span>
        </div>
      </div>
    </div>
  );
}

export function MatchPreview() {
  return (
    <section
      id="sonuc-onizleme"
      aria-label="Eşleşme sonuçları nasıl görünür"
      className="pb-24 sm:pb-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-8 max-w-xl">
          <h2 className="font-display text-3xl leading-[1.05] sm:text-4xl">
            Brief&apos;inizi gönderince sonuçlar <em>burada</em> açılır
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Onaylı üreticiler puanları, fiyatları ve teslim süreleriyle sıralanır.
            Beğendiklerinizi listeye ekleyip talebinizi gönderirsiniz.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <PreviewCard key={i} index={i} />
          ))}
        </div>
        <p className="mt-5 text-sm text-muted">
          Yapı örneğidir; gerçek üreticiler brief&apos;inize göre listelenir.
        </p>
      </div>
    </section>
  );
}
