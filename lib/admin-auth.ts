import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const ADMIN_COOKIE = "admin_session";

export function adminToken(password: string): string {
  return createHmac("sha256", password).update("ugc-admin-v1").digest("hex");
}

export function isValidAdminToken(
  token: string | undefined,
  password: string | undefined
): boolean {
  if (!token || !password) return false;
  const expected = Buffer.from(adminToken(password));
  const given = Buffer.from(token);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** Her admin sayfası ve server action'ı bunu çağırır; geçersizse girişe yönlendirir. */
export async function requireAdmin(): Promise<void> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  if (!isValidAdminToken(token, process.env.ADMIN_PASSWORD)) {
    redirect("/admin/login");
  }
}
