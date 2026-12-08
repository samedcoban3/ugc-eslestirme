import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { formatTRY } from "@/data/creators";
import { requireAdmin } from "@/lib/admin-auth";
import { rankCreators } from "@/lib/matching";
import { getRequest, listApprovedCreatorsWithContact } from "@/lib/repo";
import { creatorMessage, waLink } from "@/lib/whatsapp";
import { setRequestStatusAction } from "../../actions";

export default function AdminRequestPage({ params }: PageProps<"/admin/requests/[id]">) {
  return (
    <Suspense fallback={<p className="p-8 text-sm text-muted">Yükleniyor...</p>}>
      <RequestDetail params={params} />
    </Suspense>
  );
}

async function RequestDetail({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const request = await getRequest(id);
  if (!request) notFound();

  const pool = await listApprovedCreatorsWithContact();
  const contactById = new Map(pool.map((c) => [c.id, c]));
  const candidates = rankCreators(request.brief, pool).slice(0, 15);
  const brandLink = waLink(request.contact, `Merhaba, ${request.brandName} talebiniz için yazıyoruz.`);
  const { brief } = request;

  return (
    <>
      <AdminNav />
      <main className="max-w-5xl mx-auto px-5 py-10 space-y-8">
        <header className="space-y-2">
          <h1 className="font-display text-4xl">{request.brandName}</h1>
          <p className="text-sm text-muted">
            {request.contact}
            {brandLink && (
              <>
                {" · "}
                <a href={brandLink} target="_blank" rel="noopener noreferrer" className="underline">
                  Markaya WhatsApp
                </a>
              </>
            )}
          </p>
        </header>

        <section className="rounded-2xl border border-line bg-paper p-5 space-y-2 text-sm">
          <p>
            <strong>{brief.niche}</strong> · {brief.platform} · {brief.videoPackage} ·{" "}
            {formatTRY(brief.budgetMin)} – {formatTRY(brief.budgetMax)}
          </p>
          <p className="text-muted">{brief.styles.join(", ")}</p>
          <p>{brief.productDescription}</p>
          {request.note && <p className="text-muted">Not: {request.note}</p>}
          <form action={setRequestStatusAction} className="flex items-center gap-2 pt-2">
            <input type="hidden" name="id" value={request.id} />
            <label htmlFor="status" className="text-muted">Durum</label>
            <select id="status" name="status" defaultValue={request.status} className="min-h-[44px] rounded-xl border border-line bg-bone px-3">
              <option value="new">Yeni</option>
              <option value="in_progress">Sürüyor</option>
              <option value="done">Bitti</option>
            </select>
            <button type="submit" className="min-h-[44px] px-4 rounded-full bg-ink text-bone text-sm font-semibold cursor-pointer">
              Kaydet
            </button>
          </form>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl">Markanın seçtikleri</h2>
          {request.chosen.length === 0 && (
            <p className="text-sm text-muted">Marka üretici seçmedi.</p>
          )}
          <ul className="space-y-2">
            {request.chosen.map(({ creator, score }) => (
              <li key={creator.id} className="text-sm">
                {creator.name} ({creator.handle}) · %{score} · {formatTRY(creator.pricePerVideo)}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl">Güncel havuzdan en uygun adaylar</h2>
          {candidates.length === 0 && (
            <p className="text-sm text-muted">Onaylı üretici yok. Önce başvuruları onaylayın.</p>
          )}
          <ul className="space-y-3">
            {candidates.map((c) => {
              const contact = contactById.get(c.id);
              const link = contact
                ? waLink(contact.whatsapp, creatorMessage(request.brandName, brief, c.name))
                : null;
              return (
                <li key={c.id} className="rounded-2xl border border-line bg-paper p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="font-semibold">
                      {c.name} <span className="font-normal text-muted">{c.handle}</span>
                    </p>
                    <p className="text-sm text-muted">
                      %{c.matchScore} · {formatTRY(c.pricePerVideo)} · {c.turnaround}
                    </p>
                    <p className="text-xs text-muted">{c.matchReason}</p>
                  </div>
                  {link ? (
                    <a href={link} target="_blank" rel="noopener noreferrer" className="min-h-[44px] inline-flex items-center px-5 rounded-full bg-accent text-bone text-sm font-semibold">
                      WhatsApp
                    </a>
                  ) : (
                    <span className="text-xs text-red-700">Geçersiz numara</span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </>
  );
}
