export const TONES = [
  "bg-[#d6eef0]",
  "bg-[#e3f0ec]",
  "bg-[#e6eef5]",
  "bg-[#dde9ea]",
];

export function frameTone(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return TONES[h % TONES.length];
}
