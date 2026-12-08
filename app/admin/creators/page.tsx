import { Suspense } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/admin-auth";
import { formatTRY } from "@/data/creators";
import { listPendingCreators } from "@/lib/repo";
import { moderateCreatorAction } from "../actions";

export default function AdminCreatorsPage() {
  return (
    <Suspense fallback={<p className="p-8 text-sm text-muted">Yükleniyor...</p>}>
      <PendingCreators />
    </Suspense>
  );
}

async function PendingCreators() {
  await requireAdmin();
  const creators = await listPendingCreators();
  return (
    <>
      <AdminNav />
      <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
        <h1 className="font-display text-4xl">Bekleyen üretici başvuruları</h1>
        {creators.length === 0 && (
          <p className="text-sm text-muted">Bekleyen başvuru yok.</p>
        )}
        <ul className="space-y-4">
          {creators.map((c) => (
            <li key={c.id} className="rounded-2xl border border-line bg-paper p-5 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-2xl">{c.name}</h2>
                <span className="text-sm text-muted">
                  {c.handle} · {c.city || "şehir yok"} · {formatTRY(c.pricePerVideo)} · {c.turnaround}
                </span>
              </div>
              <p className="text-sm text-muted">
                {c.niches.join(", ")} · {c.styles.join(", ")} · {c.platforms.join(", ")}
              </p>
              {c.bio && <p className="text-sm">{c.bio}</p>}
              <p className="text-sm">
                <a href={c.sampleVideoUrl} target="_blank" rel="noopener noreferrer" className="underline">
                  Örnek video
                </a>{" "}
                · WhatsApp: {c.whatsapp} · {c.email}
              </p>
              <form action={moderateCreatorAction} className="flex gap-2">
                <input type="hidden" name="id" value={c.id} />
                <button name="decision" value="approved" className="min-h-[44px] px-5 rounded-full bg-accent text-bone text-sm font-semibold cursor-pointer">
                  Onayla
                </button>
                <button name="decision" value="rejected" className="min-h-[44px] px-5 rounded-full border border-line text-sm font-semibold hover:border-ink cursor-pointer">
                  Reddet
                </button>
              </form>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
