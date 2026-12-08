import Link from "next/link";
import { Suspense } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/admin-auth";
import { countEvents } from "@/lib/repo";

const FUNNEL: { key: string; label: string }[] = [
  { key: "brief_started", label: "Brief başlatıldı" },
  { key: "brief_matched", label: "Eşleşme sonucu görüldü" },
  { key: "request_submitted", label: "Talep gönderildi" },
  { key: "creator_apply_opened", label: "Üretici formu açıldı" },
  { key: "creator_applied", label: "Üretici başvurusu yapıldı" },
];

export default function AdminHomePage() {
  return (
    <Suspense fallback={<p className="p-8 text-sm text-muted">Yükleniyor...</p>}>
      <AdminHome />
    </Suspense>
  );
}

async function AdminHome() {
  await requireAdmin();
  const counts = await countEvents();
  return (
    <>
      <AdminNav />
      <main className="max-w-5xl mx-auto px-5 py-10 space-y-8">
        <h1 className="font-display text-4xl">Genel bakış</h1>
        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {FUNNEL.map((f) => (
            <div key={f.key} className="rounded-2xl border border-line bg-paper p-4">
              <dt className="text-xs text-muted">{f.label}</dt>
              <dd className="font-display text-3xl tabular-nums mt-1">
                {counts[f.key] ?? 0}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted">
          Ziyaretçi sayısı için Vercel Analytics&apos;e bakın.{" "}
          <Link href="/admin/requests" className="underline">
            Talepleri gör
          </Link>
        </p>
      </main>
    </>
  );
}
