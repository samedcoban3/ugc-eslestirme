/** Türkiye cep numarasını wa.me biçimine ("90" + 10 hane) çevirir; geçersizse null. */
export function normalizeTrPhone(input: string): string | null {
  let digits = input.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("90")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length !== 10 || !digits.startsWith("5")) return null;
  return `90${digits}`;
}
