import "server-only";

import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { canManageModule, type AdminModule } from "@/lib/admin/modules";

export async function getAdminSession() {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) return null;

    const user = await prisma.adminUser.findUnique({ where: { id: userId } });
    if (!user?.isActive) return null;
    return {
      userId,
      profile: {
        user_id: user.id,
        full_name: user.fullName,
        role: user.role,
        assigned_modules: user.assignedModules,
        is_active: user.isActive,
      },
    };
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
