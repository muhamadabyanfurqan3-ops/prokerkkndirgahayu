"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";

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
  if (!process.env.AUTH_SECRET || !process.env.DATABASE_URL) return { error: "Autentikasi atau database belum dikonfigurasi. Ikuti panduan setup proyek." };

  try {
    await signIn("credentials", { ...credentials.data, redirectTo: "/admin" });
  } catch (error) {
    if (error instanceof AuthError) return { error: "Email atau kata sandi tidak sesuai, atau akun tidak aktif." };
    if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) throw error;
    return { error: "Layanan login belum dapat dihubungi. Coba lagi beberapa saat." };
  }
  redirect("/admin");
}

export async function signOutAction() {
  await signOut({ redirectTo: "/admin/login" });
}
