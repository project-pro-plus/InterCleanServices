import type { Metadata } from "next";
import { adminBase } from "@/lib/auth/admin-path";
import { Logo } from "@/components/layout/Logo";
import { ForgotPasswordForm, LoginForm } from "@/components/admin/LoginForms";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  adminBase(); // 404 when the admin is not configured
  const sp = await searchParams;
  const notice = sp.changed
    ? "Your password was changed. Please sign in with the new password."
    : sp.loggedout
      ? "You have been signed out."
      : sp.expired
        ? "Your session has ended. Please sign in again."
        : null;

  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo className="h-auto w-52" sizes="208px" />
        </div>
        <div className="card p-8">
          <h1 className="mb-1 text-2xl">Blog admin</h1>
          <p className="mb-6 text-muted">Sign in to manage blog posts.</p>
          {notice && (
            <p role="status" className="mb-5 rounded-xl bg-aqua-100 p-3 text-sm text-navy">
              {notice}
            </p>
          )}
          <LoginForm />
          <div className="mt-6 border-t border-line pt-5">
            <ForgotPasswordForm />
          </div>
        </div>
      </div>
    </main>
  );
}
