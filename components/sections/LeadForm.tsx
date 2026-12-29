"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { HONEYPOT_FIELD, leadSchema, type LeadInput } from "@/lib/lead-schema";
import { procedureSelectOptions } from "@/lib/procedures-config";
import { siteConfig } from "@/lib/site-config";
import { hashEmail, hashPhone } from "@/lib/hashing";
import { useTracking } from "@/components/tracking/useTracking";
import { SourceQuestion } from "@/components/sections/SourceQuestion";
import { currentAttribution } from "@/lib/attribution-capture";
import type { DeclaredSource } from "@/lib/lead-source";

/** sessionStorage key handing the conversion to /thank-you (fires there). */
export const LEAD_HANDOFF_KEY = "dps_lead_handoff";

type Variant = "hero" | "full";

export function LeadForm({
  variant = "full",
  defaultProcedure = "",
  idPrefix = "lead",
}: {
  variant?: Variant;
  defaultProcedure?: string;
  idPrefix?: string;
}) {
  const router = useRouter();
  const { formStart } = useTracking();
  const startedRef = useRef(false);
  const mountTs = useRef<number>(0);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [declaredSource, setDeclaredSource] = useState<DeclaredSource | undefined>();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      procedure: defaultProcedure,
      message: "",
      [HONEYPOT_FIELD]: "",
    },
  });

  useEffect(() => {
    mountTs.current = Date.now();
    setValue("ts", mountTs.current);
  }, [setValue]);

  const handleFocus = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    formStart();
  };

  const onSubmit = async (data: LeadInput) => {
    setServerError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // attribution + declaredSource go to /api/lead (practice email) ONLY;
        // never into the /thank-you handoff, CAPI, Pixel or dataLayer.
        body: JSON.stringify({
          ...data,
          ts: mountTs.current,
          attribution: currentAttribution(),
          declaredSource,
        }),
      });
      const json = (await res.json()) as { ok: boolean; leadId?: string; error?: string };
      if (!res.ok || !json.ok || !json.leadId) {
        throw new Error(json.error || "Something went wrong. Please call us instead.");
      }

      // Hash PII client-side for Enhanced Conversions + CAPI; hand off to
      // /thank-you which fires the conversion (keeps the reporting page clean).
      const [hashedEmail, hashedPhone] = await Promise.all([
        hashEmail(data.email),
        hashPhone(data.phone),
      ]);
      sessionStorage.setItem(
        LEAD_HANDOFF_KEY,
        JSON.stringify({ eventId: json.leadId, hashedEmail, hashedPhone }),
      );
      router.push("/thank-you");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
      setSubmitting(false);
    }
  };

  const compact = variant === "hero";

  return (
    // eslint-disable-next-line react-hooks/refs -- RHF handleSubmit; refs are read in async handlers, not during render
    <form className="form-fields" onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* honeypot: people never see it, password managers are told to skip it */}
      <div className="honeypot" aria-hidden>
        <label htmlFor={`${idPrefix}-hp`}>Leave this empty</label>
        <input
          id={`${idPrefix}-hp`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          data-1p-ignore
          data-lpignore="true"
          data-bwignore
          data-form-type="other"
          {...register(HONEYPOT_FIELD)}
        />
      </div>

      <div className="form-field">
        {!compact && (
          <label className="form-field-label" htmlFor={`${idPrefix}-name`}>
            Full name
          </label>
        )}
        <input
          id={`${idPrefix}-name`}
          className="form-input"
          placeholder="Full name"
          autoComplete="name"
          aria-invalid={!!errors.fullName}
          onFocus={handleFocus}
          {...register("fullName")}
        />
        {errors.fullName && <p className="form-error">{errors.fullName.message}</p>}
      </div>

      <div className="form-row">
        <div className="form-field">
          {!compact && (
            <label className="form-field-label" htmlFor={`${idPrefix}-email`}>
              Email
            </label>
          )}
          <input
            id={`${idPrefix}-email`}
            type="email"
            className="form-input"
            placeholder="Email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            onFocus={handleFocus}
            {...register("email")}
          />
          {errors.email && <p className="form-error">{errors.email.message}</p>}
        </div>
        <div className="form-field">
          {!compact && (
            <label className="form-field-label" htmlFor={`${idPrefix}-phone`}>
              Phone
            </label>
          )}
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            className="form-input"
            placeholder="Phone"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            onFocus={handleFocus}
            {...register("phone")}
          />
          {errors.phone && <p className="form-error">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="form-field">
        {!compact && (
          <label className="form-field-label" htmlFor={`${idPrefix}-procedure`}>
            Procedure of interest
          </label>
        )}
        <select
          id={`${idPrefix}-procedure`}
          className="form-select"
          defaultValue={defaultProcedure}
          aria-invalid={!!errors.procedure}
          onFocus={handleFocus}
          {...register("procedure")}
        >
          <option value="" disabled>
            Procedure of interest
          </option>
          {procedureSelectOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.procedure && <p className="form-error">{errors.procedure.message}</p>}
      </div>

      {!compact && (
        <div className="form-field">
          <label className="form-field-label" htmlFor={`${idPrefix}-message`}>
            Message <span style={{ opacity: 0.6 }}>(optional)</span>
          </label>
          <textarea
            id={`${idPrefix}-message`}
            className="form-textarea"
            placeholder="Tell us a little about your goals…"
            onFocus={handleFocus}
            {...register("message")}
          />
        </div>
      )}

      <SourceQuestion idPrefix={idPrefix} value={declaredSource} onChange={setDeclaredSource} />

      <label className="form-consent" htmlFor={`${idPrefix}-consent`}>
        <input id={`${idPrefix}-consent`} type="checkbox" {...register("consent")} />
        <span>
          I agree to be contacted by {siteConfig.practice} about my consultation. I understand
          messaging may include calls, texts and email. See our{" "}
          <a href={siteConfig.legal.privacy}>Privacy Policy</a>.
        </span>
      </label>
      {errors.consent && <p className="form-error">{errors.consent.message}</p>}

      {serverError && (
        <p className="form-error" role="alert">
          {serverError}{" "}
          <a href={`tel:${siteConfig.phone.tel}`} style={{ textDecoration: "underline" }}>
            {siteConfig.phone.display}
          </a>
        </p>
      )}

      <button type="submit" className="form-submit" disabled={submitting}>
        {submitting ? "Sending…" : siteConfig.cta.primary} {!submitting && <span aria-hidden>→</span>}
      </button>
    </form>
  );
}

/** Success state (rendered on /thank-you) — animated check. */
export function FormSuccess({ children }: { children?: React.ReactNode }) {
  return (
    <div className="form-success">
      <span className="success-check">
        <Check size={28} strokeWidth={2.5} />
      </span>
      {children}
    </div>
  );
}
