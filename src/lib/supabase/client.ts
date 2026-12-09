"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnvironment } from "@/lib/supabase/env";
import type { Database } from "@/types/database";

export function createClient() {
  const environment = getSupabaseEnvironment();
  if (!environment) throw new Error("Supabase belum dikonfigurasi. Isi variabel di .env.local.");

  return createBrowserClient<Database>(environment.url, environment.publishableKey);
}
