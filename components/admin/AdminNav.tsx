import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";

const links = [
  { href: "/admin", label: "Genel" },
  { href: "/admin/requests", label: "Talepler" },
  { href: "/admin/creators", label: "Başvurular" },
];

export function AdminNav() {
  return (
    <header className="border-b border-line bg-paper">
      <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between gap-4">
        <nav aria-label="Yönetim menüsü" className="flex items-center gap-5 text-sm font-medium">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-muted hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
        <form action={logoutAction}>
          <button type="submit" className="text-sm text-muted hover:text-ink cursor-pointer min-h-[44px]">
            Çıkış
          </button>
        </form>
      </div>
    </header>
  );
}
