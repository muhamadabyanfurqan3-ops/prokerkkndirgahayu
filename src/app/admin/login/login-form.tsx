"use client";

import { useActionState } from "react";
import { signInAction, type LoginActionState } from "@/app/admin/actions";

const initialState: LoginActionState = { error: null };

export function LoginForm({ configured }: { configured: boolean }) {
  const [state, formAction, pending] = useActionState(signInAction, initialState);

  return (
    <form action={formAction} className="space-y-5">
      {!configured && (
        <p role="status" className="rounded-lg border border-accent/40 bg-[#fbf7ec] p-3 text-sm leading-6 text-ink">
          Autentikasi belum dikonfigurasi. Salin `.env.example` ke `.env.local`, lalu isi `AUTH_SECRET` dan `DATABASE_URL`.
        </p>
      )}
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">Email admin</label>
        <input id="email" name="email" type="email" autoComplete="username" maxLength={254} required disabled={!configured || pending} className="min-h-12 w-full rounded-lg border border-border bg-white px-3 text-sm text-ink placeholder:text-muted/70 disabled:cursor-not-allowed disabled:bg-background" placeholder="nama@contoh.id" />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-ink">Kata sandi</label>
        <input id="password" name="password" type="password" autoComplete="current-password" maxLength={128} required disabled={!configured || pending} className="min-h-12 w-full rounded-lg border border-border bg-white px-3 text-sm text-ink disabled:cursor-not-allowed disabled:bg-background" />
      </div>
      {state.error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-800">{state.error}</p>}
      <button type="submit" disabled={!configured || pending} className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60">
        {pending ? "Memeriksa akses…" : "Masuk ke dashboard"}
      </button>
    </form>
  );
}
