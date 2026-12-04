import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/session";
import { adminBase } from "@/lib/auth/admin-path";
import { AdminShell } from "@/components/admin/AdminShell";
import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";
import { Logo } from "@/components/layout/Logo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Change password" };

export default async function ChangePasswordPage() {
  const session = await requireAdmin({ allowMustChange: true });
  const base = adminBase();

  if (session.mc) {
    // Signed in with a temporary password: only this screen is available.
    return (
      <main className="flex min-h-dvh items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex justify-center">
            <Logo className="h-auto w-52" sizes="208px" />
          </div>
          <div className="card p-8">
            <h1 className="mb-2 text-2xl">Choose a new password</h1>
            <p className="mb-6 text-muted">You signed in with a temporary password. Please set a new password to continue.</p>
            <ChangePasswordForm mustChange />
          </div>
        </div>
      </main>
    );
  }

  return (
    <AdminShell base={base} title="Change password">
      <div className="card max-w-lg p-8">
        <ChangePasswordForm mustChange={false} />
      </div>
    </AdminShell>
  );
}
