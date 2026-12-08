/** Profil görseli yalnızca https adresi ya da site içi yol olabilir. */
export function safePhotoUrl(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  if (value.startsWith("https://")) return value;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  return undefined;
}
