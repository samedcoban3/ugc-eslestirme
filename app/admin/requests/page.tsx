import Link from "next/link";
import { Suspense } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/admin-auth";
import { listRequests } from "@/lib/repo";

const STATUS_LABEL = { new: "Yeni", in_progress: "Sürüyor", done: "Bitti" } as const;

export default function AdminRequestsPage() {
  return (
    <Suspense fallback={<p className="p-8 text-sm text-muted">Yükleniyor...</p>}>
      <RequestList />
    </Suspense>
  );
}

async function RequestList() {
  await requireAdmin();
  const requests = await listRequests();
  return (
    <>
      <AdminNav />
      <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
        <h1 className="font-display text-4xl">Marka talepleri</h1>
        {requests.length === 0 && <p className="text-sm text-muted">Henüz talep yok.</p>}
        <ul className="divide-y divide-line border border-line rounded-2xl bg-paper">
          {requests.map((r) => (
            <li key={r.id}>
              <Link
                href={`/admin/requests/${r.id}`}
                className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 hover:bg-bone/60 min-h-[56px]"
              >
                <span className="font-semibold">{r.brandName}</span>
                <span className="text-sm text-muted">
                  {r.niche} · {r.platform} · {STATUS_LABEL[r.status]} ·{" "}
                  {new Date(r.createdAt).toLocaleString("tr-TR")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
