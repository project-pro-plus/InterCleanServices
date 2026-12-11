"use client";

import { useActionState } from "react";
import { forgotPasswordAction, loginAction } from "@/app/icsadm/actions";
import type { FormState } from "@/shared/validation/admin";
import { Icon } from "@/components/ui/Icon";
import { PasswordInput } from "./PasswordInput";

const idle: FormState = { status: "idle", message: "" };

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, idle);
  return (
    <form action={action} className="space-y-5">
      {state.status === "error" && (
        <div role="alert" className="flex gap-2 rounded-xl border-2 border-red-700 bg-red-50 p-3 text-red-800">
          <Icon name="alert-circle" className="mt-0.5 size-5 shrink-0" /> {state.message}
        </div>
      )}
      <div>
        <label htmlFor="username" className="field-label">
          Username
        </label>
        <input id="username" name="username" type="text" autoComplete="username" required maxLength={200} className="field" autoFocus />
      </div>
      <div>
        <label htmlFor="password" className="field-label">
          Password
        </label>
        <PasswordInput id="password" name="password" autoComplete="current-password" required maxLength={200} className="field" />
      </div>
      <button type="submit" className="btn-navy w-full" disabled={pending}>
        <Icon name="lock" /> {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}

/** One button, no e-mail input: the server sends a temporary password to the fixed recovery address. */
export function ForgotPasswordForm() {
  const [state, action, pending] = useActionState(forgotPasswordAction, idle);
  return (
    <form action={action} className="text-center">
      {state.status === "success" ? (
        <p role="status" className="rounded-xl bg-aqua-100 p-3 text-sm text-navy">
          {state.message}
        </p>
      ) : (
        <button type="submit" className="link text-sm" disabled={pending}>
          {pending ? "Please wait..." : "Forgot password?"}
        </button>
      )}
    </form>
  );
}
