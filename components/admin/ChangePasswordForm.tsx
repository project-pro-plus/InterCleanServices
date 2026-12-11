"use client";

import { useActionState } from "react";
import { changePasswordAction } from "@/app/icsadm/actions";
import type { FormState } from "@/shared/validation/admin";
import { Icon } from "@/components/ui/Icon";
import { PasswordInput } from "./PasswordInput";

type F = "currentPassword" | "newPassword" | "confirmPassword";
const idle: FormState<F> = { status: "idle", message: "" };

export function ChangePasswordForm({ mustChange }: { mustChange: boolean }) {
  const [state, action, pending] = useActionState(changePasswordAction, idle);
  const e = state.fieldErrors ?? {};
  const field = (name: F, label: string, autoComplete: string, hint?: string) => (
    <div>
      <label htmlFor={`cp-${name}`} className="field-label">
        {label}
      </label>
      <PasswordInput
        id={`cp-${name}`}
        name={name}
        autoComplete={autoComplete}
        required
        maxLength={128}
        className="field"
        aria-invalid={e[name] ? true : undefined}
        aria-describedby={e[name] ? `cp-${name}-error` : hint ? `cp-${name}-hint` : undefined}
      />
      {hint && !e[name] && (
        <p id={`cp-${name}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      )}
      {e[name] && (
        <p id={`cp-${name}-error`} className="field-error">
          {e[name]}
        </p>
      )}
    </div>
  );

  return (
    <form action={action} className="space-y-5">
      {state.status === "error" && (
        <p role="alert" className="flex items-center gap-2 rounded-xl border-2 border-red-700 bg-red-50 p-3 text-red-800">
          <Icon name="alert-circle" /> {state.message}
        </p>
      )}
      {!mustChange && field("currentPassword", "Current password", "current-password")}
      {field("newPassword", "New password", "new-password", "At least 12 characters, with letters and numbers.")}
      {field("confirmPassword", "Confirm new password", "new-password")}
      <button type="submit" className="btn-navy w-full" disabled={pending}>
        {pending ? "Saving..." : "Change password"}
      </button>
      <p className="text-xs text-muted">After changing the password, every signed-in session (including this one) is signed out.</p>
    </form>
  );
}
