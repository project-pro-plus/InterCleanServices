"use client";

import { useEffect, useState, type InputHTMLAttributes } from "react";
import { Icon } from "@/components/ui/Icon";

/** How long the password stays readable before it hides itself again. */
const REVEAL_MS = 1000;

/** Password field with a "show" button that reveals the text for a moment. */
export function PasswordInput({ className = "", ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), REVEAL_MS);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <div className="relative">
      <input {...props} type={visible ? "text" : "password"} className={`${className} pr-12`} autoCapitalize="none" autoCorrect="off" spellCheck={false} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        title={visible ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-xl text-muted hover:text-navy"
      >
        <Icon name={visible ? "eye-off" : "eye"} />
      </button>
    </div>
  );
}
