"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  adminToken,
  isValidAdminToken,
  requireAdmin,
} from "@/lib/admin-auth";
import { setCreatorStatus, setRequestStatus } from "@/lib/repo";

export type LoginState = { error?: string };

export async function loginAction(
  _prev: LoginState,
  formData: FormData
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !isValidAdminToken(adminToken(password), expected)) {
    return { error: "Şifre hatalı." };
  }
  (await cookies()).set(ADMIN_COOKIE, adminToken(expected), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" });
  redirect("/admin/login");
}

export async function moderateCreatorAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const decision = String(formData.get("decision") ?? "");
  if (!id || (decision !== "approved" && decision !== "rejected")) return;
  await setCreatorStatus(id, decision);
  revalidatePath("/admin/creators");
}

export async function setRequestStatusAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !["new", "in_progress", "done"].includes(status)) return;
  await setRequestStatus(id, status as "new" | "in_progress" | "done");
  revalidatePath("/admin/requests");
  revalidatePath(`/admin/requests/${id}`);
}
