"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "../actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    loginAction,
    {}
  );
  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="admin-password" className="block text-sm font-semibold mb-1.5">
          Şifre
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full min-h-[48px] rounded-xl border border-line bg-paper px-4 py-2.5 text-base focus:border-accent focus:outline-none"
        />
      </div>
      {state.error && (
        <p role="alert" className="text-sm font-medium text-red-700">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full min-h-[48px] rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent cursor-pointer disabled:opacity-60"
      >
        {pending ? "Giriş yapılıyor..." : "Giriş Yap"}
      </button>
    </form>
  );
}
