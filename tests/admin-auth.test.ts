import { describe, expect, it } from "vitest";
import { adminToken, isValidAdminToken } from "@/lib/admin-auth";

describe("admin auth", () => {
  it("doğru şifreyle üretilen token geçerlidir", () => {
    expect(isValidAdminToken(adminToken("gizli-sifre"), "gizli-sifre")).toBe(true);
  });

  it("yanlış token reddedilir", () => {
    expect(isValidAdminToken(adminToken("baska-sifre"), "gizli-sifre")).toBe(false);
    expect(isValidAdminToken("uydurma", "gizli-sifre")).toBe(false);
  });

  it("ADMIN_PASSWORD tanımsız ya da boşsa her token reddedilir", () => {
    expect(isValidAdminToken(adminToken("x"), undefined)).toBe(false);
    expect(isValidAdminToken(adminToken(""), "")).toBe(false);
  });

  it("token undefined iken false döner", () => {
    expect(isValidAdminToken(undefined, "gizli-sifre")).toBe(false);
  });
});
