import { NextResponse, type NextRequest } from "next/server";
import { NICHE_PAGES } from "@/data/niche-pages";

// Cache Components açıkken sayfa içindeki notFound() akış başladıktan sonra
// çalıştığı için durum kodu 200 kalır. Bilinmeyen sektör adreslerine gerçek
// 404 dönmesi için istek sayfadan önce burada elenir.
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (!NICHE_PAGES.some((p) => p.slug === slug)) {
    return NextResponse.rewrite(new URL("/_unknown-niche", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: "/ugc/:niche*" };
