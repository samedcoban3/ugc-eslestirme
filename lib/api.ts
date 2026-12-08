export async function readJson(req: Request): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    return undefined;
  }
}

export const ok = () => Response.json({ ok: true });

export const badRequest = (message = "Lütfen formu kontrol edin.") =>
  Response.json({ error: message }, { status: 400 });

export const serverError = () =>
  Response.json({ error: "Bir sorun oluştu, lütfen tekrar deneyin." }, { status: 500 });

/** Honeypot: bot'lar görünmeyen "website" alanını doldurur. */
export function isHoneypotFilled(body: unknown): boolean {
  if (typeof body !== "object" || body === null) return false;
  const v = (body as Record<string, unknown>).website;
  return typeof v === "string" && v.trim().length > 0;
}

/** Olay kaydı gibi yan etkilerde hata sorgu sonucunu bozmasın. */
export async function bestEffort(fn: () => Promise<unknown>): Promise<void> {
  try {
    await fn();
  } catch {
    // ölçüm hatası kullanıcı akışını engellemez
  }
}
