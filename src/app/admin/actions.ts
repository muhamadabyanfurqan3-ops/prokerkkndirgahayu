"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export type LoginActionState = { error: string | null };

const credentialsSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(128),
});

export async function signInAction(_previousState: LoginActionState, formData: FormData): Promise<LoginActionState> {
  const credentials = credentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!credentials.success) return { error: "Masukkan email dan kata sandi yang valid." };
  if (!isSupabaseConfigured()) return { error: "Supabase belum dikonfigurasi. Ikuti panduan setup proyek." };

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword(credentials.data);
    if (error || !data.user) return { error: "Email atau kata sandi tidak sesuai." };

    const { data: profile, error: profileError } = await supabase
      .from("admin_profiles")
      .select("is_active")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (profileError || !profile?.is_active) {
      await supabase.auth.signOut();
      return { error: "Akun ini belum memiliki akses admin aktif." };
    }
  } catch {
    return { error: "Layanan login belum dapat dihubungi. Coba lagi beberapa saat." };
  }

  redirect("/admin");
}

export async function signOutAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }

  redirect("/admin/login");
}
