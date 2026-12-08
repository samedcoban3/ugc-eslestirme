export const TONES = [
  "bg-[#ebe5d8]",
  "bg-[#dfe9e1]",
  "bg-[#efe3d9]",
  "bg-[#e4e2dd]",
];

export function frameTone(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return TONES[h % TONES.length];
}
