"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    setPending(false);
    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      setError(data?.error ?? "Giriş yapılamadı.");
      return;
    }
    router.refresh();
  };

  return (
    <main className="bg-texture flex min-h-svh items-center justify-center px-5">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
      >
        <p className="text-xs font-medium tracking-[0.22em] text-gold-700 uppercase">BG Yapı</p>
        <h1 className="mt-3 text-3xl font-light text-navy-900">Yönetim girişi</h1>
        <p className="mt-2 text-sm text-slate-600">Projeleri buradan düzenleyebilirsiniz.</p>

        <label className="mt-8 block text-sm font-medium text-navy-900" htmlFor="kullanici">
          Kullanıcı adı
        </label>
        <input
          id="kullanici"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-gold-500"
        />

        <label className="mt-4 block text-sm font-medium text-navy-900" htmlFor="sifre">
          Şifre
        </label>
        <input
          id="sifre"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-gold-500"
        />

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-600">
            {error}
          </p>
        )}

        <button type="submit" disabled={pending} className="btn btn-gold mt-6 w-full">
          {pending ? "Giriş yapılıyor…" : "Giriş yap"}
        </button>
      </form>
    </main>
  );
}
