import { LoginForm } from "./login-form";

export default function AdminLoginPage() {
  return (
    <main className="max-w-sm mx-auto px-5 py-24 space-y-6">
      <h1 className="font-display text-4xl">Yönetim girişi</h1>
      <LoginForm />
    </main>
  );
}
