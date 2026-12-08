import { CreatorCard } from "@/components/CreatorCard";
import type { MatchedCreator } from "@/data/creators";

// Brief gönderilince çıkacak kartların birebir aynısı. Veriler uydurmadır; her kartın üstünde "ÖRNEK" yazar.
const SAMPLES: MatchedCreator[] = [
  {
    id: "ornek-1",
    slug: "ornek-1",
    name: "Örnek Üretici",
    handle: "@ornek.uretici",
    city: "İstanbul",
    niches: ["Kozmetik & Bakım"],
    styles: ["Kullanıcı Deneyimi (Testimonial)"],
    platforms: ["TikTok"],
    pricePerVideo: 2400,
    turnaround: "48 Saat",
    sampleVideoUrl: "#",
    photoUrl: "/samples/sample-1.jpg",
    bio: "Cilt bakımı ürünlerini günlük rutinin içinde anlatan kısa videolar çeker.",
    matchScore: 92,
    matchReason: "Niş, platform ve bütçe brief'inizle uyumlu.",
  },
  {
    id: "ornek-2",
    slug: "ornek-2",
    name: "Örnek Üretici",
    handle: "@ornek.uretici",
    city: "Ankara",
    niches: ["Kozmetik & Bakım", "Moda & Aksesuar"],
    styles: ["Kutu Açılımı (Unboxing)"],
    platforms: ["TikTok", "Instagram Reels"],
    pricePerVideo: 2900,
    turnaround: "24 Saat",
    sampleVideoUrl: "#",
    photoUrl: "/samples/sample-2.jpg",
    bio: "Kutu açılımı ve ilk izlenim videolarında uzmanlaşmış bir üretici.",
    matchScore: 84,
    matchReason: "Niş ve platform uyumlu, teslim süresi kısa.",
  },
  {
    id: "ornek-3",
    slug: "ornek-3",
    name: "Örnek Üretici",
    handle: "@ornek.uretici",
    city: "İzmir",
    niches: ["Kozmetik & Bakım"],
    styles: ["Kanca + Problem/Çözüm"],
    platforms: ["Instagram Reels"],
    pricePerVideo: 3200,
    turnaround: "3 Gün",
    sampleVideoUrl: "#",
    photoUrl: "/samples/sample-3.jpg",
    bio: "Problemi gösterip çözümü anlatan, izleyiciyi ilk saniyede tutan videolar.",
    matchScore: 76,
    matchReason: "Niş uyumlu, bütçeniz aralığında.",
  },
];

const VISIBILITY = ["block", "hidden sm:block", "hidden lg:block"];

export function MatchPreview() {
  return (
    <section
      id="sonuc-onizleme"
      aria-label="Eşleşme sonuçları örneği"
      className="pb-24 sm:pb-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-8 max-w-xl">
          <h2 className="font-display text-3xl leading-[1.05] sm:text-4xl">
            Brief&apos;inizi gönderince sonuçlar <em>böyle</em> açılır
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Onaylı üreticiler puanları, fiyatları ve teslim süreleriyle sıralanır.
            Beğendiklerinizi listeye ekleyip talebinizi gönderirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLES.map((creator, i) => (
            <div key={creator.id} className={`relative ${VISIBILITY[i]}`}>
              <div inert className="flex">
                <CreatorCard
                  creator={creator}
                  isSelected={false}
                  onToggleSelect={() => {}}
                />
              </div>
              <span className="pointer-events-none absolute left-1/2 top-[6.25rem] -translate-x-1/2 rounded-full bg-ink px-4 py-1.5 text-base font-bold tracking-wide text-bone shadow-sm">
                ÖRNEK
              </span>
            </div>
          ))}
        </div>

        <p className="mt-5 text-base font-semibold text-ink">
          Bu kartlar örnektir. Gerçek üreticiler brief&apos;inize göre listelenir.
        </p>
      </div>
    </section>
  );
}
