import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { VillageBrand } from "@/components/brand/village-brand";
import { getAdminSession } from "@/lib/admin/authorization";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Login Admin", robots: { index: false, follow: false } };

export default async function AdminLoginPage() {
  const configured = isSupabaseConfigured();
  if (configured && await getAdminSession()) redirect("/admin");

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center"><VillageBrand /></div>
        <section className="rounded-2xl border border-border bg-surface p-6 shadow-[0_18px_60px_-44px_rgba(23,75,53,0.35)] sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.13em] text-secondary">Area pengelolaan</p>
          <h1 className="font-heading mt-2 text-2xl font-semibold tracking-[-0.035em] text-ink">Masuk admin</h1>
          <p className="mt-2 mb-6 text-sm leading-6 text-muted">Gunakan akun yang telah dibuat dan diberi akses oleh administrator desa.</p>
          <LoginForm configured={configured} />
        </section>
      </div>
    </main>
  );
}
