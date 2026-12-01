"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitContact } from "@/app/(site)/contact/actions";
import {
  contactFormDataToObject,
  contactSchema,
  fieldErrorsFrom,
  type ContactField,
  type ContactState,
} from "@/shared/validation/contact";
import { todayInColombo } from "@/shared/dates";
import { Icon } from "@/components/ui/Icon";

export interface ServiceOptionGroup {
  group: string;
  options: { value: string; label: string }[];
}

const initialState: ContactState = { status: "idle", message: "" };

/** `preselected` is the validated ?service= slug, read on the server so the form works without JavaScript. */
export function ContactForm({ serviceGroups, preselected = "" }: { serviceGroups: ServiceOptionGroup[]; preselected?: string }) {

  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const [clientErrors, setClientErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [minDate] = useState(() => todayInColombo());
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const errors = { ...(state.fieldErrors ?? {}), ...clientErrors };
  const values = state.values ?? {};

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const parsed = contactSchema.safeParse(contactFormDataToObject(new FormData(e.currentTarget)));
    if (!parsed.success) {
      e.preventDefault();
      const fe = fieldErrorsFrom(parsed.error);
      setClientErrors(fe);
      const first = Object.keys(fe)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setClientErrors({});
  };

  const clearError = (field: ContactField) => {
    if (clientErrors[field]) setClientErrors(({ [field]: _removed, ...rest }) => rest);
  };

  const fieldProps = (name: ContactField) => ({
    id: `cf-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cf-${name}-error` : undefined,
    onChange: () => clearError(name),
  });

  const errorText = (name: ContactField) =>
    errors[name] ? (
      <p id={`cf-${name}-error`} className="field-error">
        {errors[name]}
      </p>
    ) : null;

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-2xl border-2 border-green bg-[#EEF8EE] p-8 text-center outline-none">
        <Icon name="check-circle" className="mx-auto size-14 text-green-600" />
        <h3 className="mt-4 text-2xl">Request sent</h3>
        <p className="mt-3 text-lg">{state.message}</p>
        <button type="button" className="btn-outline mt-6" onClick={() => window.location.reload()}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate className="space-y-5" aria-describedby="cf-required-note">
      <div ref={statusRef} tabIndex={-1} className="outline-none" aria-live="assertive">
        {state.status === "error" && (
          <div role="alert" className="flex gap-3 rounded-xl border-2 border-red-700 bg-red-50 p-4 text-red-800">
            <Icon name="alert-circle" className="mt-0.5 size-5 shrink-0" />
            <p>{state.message}</p>
          </div>
        )}
      </div>

      <p id="cf-required-note" className="text-sm text-muted">
        Fields marked <span aria-hidden="true" className="font-bold text-red-700">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {/* Honeypot - hidden from people, tempting for bots */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="field-label">
            Full name <span aria-hidden="true" className="text-red-700">*</span>
          </label>
          <input {...fieldProps("name")} type="text" autoComplete="name" required maxLength={100} defaultValue={values.name} className="field" />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="cf-phone" className="field-label">
            Phone / WhatsApp <span aria-hidden="true" className="text-red-700">*</span>
          </label>
          <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" required maxLength={25} placeholder="077 123 4567" defaultValue={values.phone} className="field" />
          {errorText("phone")}
        </div>
        <div>
          <label htmlFor="cf-email" className="field-label">
            Email <span aria-hidden="true" className="text-red-700">*</span>
          </label>
          <input {...fieldProps("email")} type="email" autoComplete="email" required maxLength={254} defaultValue={values.email} className="field" />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor="cf-company" className="field-label">
            Company / organisation <span aria-hidden="true" className="text-red-700">*</span>
          </label>
          <input {...fieldProps("company")} type="text" autoComplete="organization" required maxLength={120} defaultValue={values.company} className="field" />
          {errorText("company")}
        </div>
        <div>
          <label htmlFor="cf-area" className="field-label">
            Area / City <span aria-hidden="true" className="text-red-700">*</span>
          </label>
          <input {...fieldProps("area")} type="text" autoComplete="address-level2" required maxLength={100} placeholder="e.g. Colombo 05" defaultValue={values.area} className="field" />
          {errorText("area")}
        </div>
        <div>
          <label htmlFor="cf-service" className="field-label">
            Service <span aria-hidden="true" className="text-red-700">*</span>
          </label>
          {/* `key` must come BEFORE the spread: after it, React falls back to createElement
              and reports the options as an unkeyed list. The key resets the choice after a server error. */}
          <select key={values.service ?? preselected} {...fieldProps("service")} required defaultValue={values.service ?? preselected} className="field">
            <option value="">Choose a service...</option>
            {serviceGroups.map((g) => (
              <optgroup key={g.group} label={g.group}>
                {g.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </optgroup>
            ))}
            <optgroup label="Other">
              <option value="other">Other / not sure</option>
            </optgroup>
          </select>
          {errorText("service")}
        </div>
        <div>
          <label htmlFor="cf-quantity" className="field-label">
            Quantity or size <span className="font-normal text-muted">(optional)</span>
          </label>
          <input {...fieldProps("quantity")} type="text" maxLength={120} placeholder="e.g. 2,000 sq ft office carpet, 3 lobby sofas" defaultValue={values.quantity} className="field" />
          {errorText("quantity")}
        </div>
        <div>
          <label htmlFor="cf-preferredDate" className="field-label">
            Preferred date <span className="font-normal text-muted">(optional)</span>
          </label>
          <input {...fieldProps("preferredDate")} type="date" min={minDate} defaultValue={values.preferredDate} className="field" />
          {errorText("preferredDate")}
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className="field-label">
          Message <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea {...fieldProps("message")} rows={5} maxLength={2000} placeholder="Tell us about the premises, carpet type, stains, access or timing." defaultValue={values.message} className="field" />
        {errorText("message")}
      </div>

      <p className="text-sm text-muted">
        By sending this form you agree that we may use your details to respond to your request, as described in our{" "}
        <a href="/privacy-policy" className="link">
          Privacy Policy
        </a>
        .
      </p>

      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={pending}>
        {pending ? (
          <>
            <span className="size-5 animate-spin rounded-full border-2 border-ink border-t-transparent" aria-hidden="true" /> Sending...
          </>
        ) : (
          <>
            Send request <Icon name="arrow-right" />
          </>
        )}
      </button>
    </form>
  );
}
