import { formatTRY, type BriefState } from "@/data/creators";
import { normalizeTrPhone } from "@/lib/phone";

/** Geçerli bir cep numarası için hazır mesajlı wa.me bağlantısı; aksi halde null. */
export function waLink(phone: string, text: string): string | null {
  const number = normalizeTrPhone(phone);
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function creatorMessage(
  brandName: string,
  brief: BriefState,
  creatorName: string
): string {
  return [
    `Merhaba ${creatorName},`,
    `${brandName} markası için ${brief.niche} alanında ${brief.platform} videoları arıyoruz.`,
    `Paket: ${brief.videoPackage}. Video başı bütçe: ${formatTRY(brief.budgetMin)} – ${formatTRY(brief.budgetMax)}.`,
    "Bu brief için müsait misin?",
  ].join("\n");
}
