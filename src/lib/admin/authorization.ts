import "server-only";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { canManageModule, type AdminModule } from "@/lib/admin/modules";

export async function getAdminSession() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getClaims();
    const userId = data?.claims?.sub;

    if (error || typeof userId !== "string") return null;

    const { data: profile, error: profileError } = await supabase
      .from("admin_profiles")
      .select("user_id, full_name, role, assigned_modules, is_active")
      .eq("user_id", userId)
      .maybeSingle();

    if (profileError || !profile?.is_active) return null;
    return { userId, profile };
  } catch {
    return null;
  }
}

export async function canAccessAdminModule(module: AdminModule) {
  const session = await getAdminSession();
  return Boolean(session && canManageModule(session.profile, module));
}

export async function requireAdmin() {
  try {
    const session = await getAdminSession();
    if (session) return session;
  } catch {
    redirect("/admin/login?reason=setup");
  }

  redirect("/admin/login?reason=access");
}

export { canManageModule } from "@/lib/admin/modules";
