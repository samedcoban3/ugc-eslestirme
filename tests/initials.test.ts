import { describe, expect, it } from "vitest";
import { initialsOf } from "@/lib/initials";

describe("initialsOf", () => {
  it("ilk ve son kelimenin baş harflerini büyük verir", () => {
    expect(initialsOf("Ece Nur Yılmaz")).toBe("EY");
    expect(initialsOf("selin karahan")).toBe("SK");
  });
  it("tek kelimede tek harf, boşta '?' verir", () => {
    expect(initialsOf("Defne")).toBe("D");
    expect(initialsOf("   ")).toBe("?");
  });
  it("Türkçe i/İ doğru büyütülür", () => {
    expect(initialsOf("ilker işık")).toBe("İİ");
  });
});
