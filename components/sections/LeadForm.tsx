"use client";

import { useState, useId, FormEvent } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { TEAM_SIZES } from "@/lib/constants";
import type { LeadFormData } from "@/lib/types";

// ─── Types ────────────────────────────────────────────────────
type FormStatus = "idle" | "loading" | "success" | "error";
type FieldErrors = Partial<Record<keyof LeadFormData | "_root", string>>;

const EMPTY_FORM: LeadFormData = {
  name: "",
  email: "",
  company: "",
  teamSize: "",
  message: "",
};

// ─── Client-side validation (mirrors server rules) ────────────
function validate(data: LeadFormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.name.trim() || data.name.trim().length < 2)
    errors.name = "Please enter your full name (min 2 characters).";
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Please enter a valid work email address.";
  if (!data.company.trim() || data.company.trim().length < 2)
    errors.company = "Company name is required.";
  if (!data.teamSize)
    errors.teamSize = "Please select your team size.";
  return errors;
}

// ─── Reusable field wrapper ───────────────────────────────────
function Field({
  label,
  id,
  error,
  required,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-semibold text-text-base"
      >
        {label}
        {required && (
          <span className="text-brand-500 ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-xs text-red-600 flex items-center gap-1">
          <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

// ─── Shared input class builder ───────────────────────────────
function inputCls(hasError: boolean) {
  return [
    "w-full rounded-xl border px-4 py-3 text-sm text-text-base bg-white placeholder:text-text-muted/50",
    "focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-150",
    hasError
      ? "border-red-400 focus:ring-red-400/30 focus:border-red-400"
      : "border-border focus:ring-brand-400/40 focus:border-brand-400",
  ].join(" ");
}

export default function LeadForm() {
  const uid = useId();
  const [form, setForm] = useState<LeadFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [successId, setSuccessId] = useState<string>("");
  const [touched, setTouched] = useState<Partial<Record<keyof LeadFormData, boolean>>>({});

  // Update field + clear its error on change
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof LeadFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  // Mark field as touched on blur — show errors on blur
  function handleBlur(
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldErrors = validate(form);
    if (fieldErrors[name as keyof LeadFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: fieldErrors[name as keyof LeadFormData],
      }));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    // Mark all as touched
    setTouched({ name: true, email: true, company: true, teamSize: true, message: true });

    const fieldErrors = validate(form);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      // Focus first errored field
      const firstKey = Object.keys(fieldErrors)[0];
      document.getElementById(`${uid}-${firstKey}`)?.focus();
      return;
    }

    setStatus("loading");
    setErrors({});

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setSuccessId(data.id ?? "");
        setForm(EMPTY_FORM);
        setTouched({});
      } else {
        // Server returned validation errors
        if (data.errors) {
          setErrors(data.errors);
        }
        setStatus("error");
      }
    } catch {
      setErrors({ _root: "Network error — please check your connection and try again." });
      setStatus("error");
    }
  }

  // ── Success state ─────────────────────────────────────────
  if (status === "success") {
    return (
      <section id="lead-form" aria-labelledby="lead-form-success" className="py-20 lg:py-28 bg-bg">
        <Container>
          <div className="max-w-lg mx-auto text-center">
            <div
              aria-hidden="true"
              className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
            >
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 id="lead-form-success" className="text-2xl font-extrabold text-text-base mb-3">
              You're on our list!
            </h2>
            <p className="text-text-muted mb-2">
              Thanks for reaching out. Our team will be in touch within{" "}
              <strong>24 hours</strong> to schedule a discovery call.
            </p>
            {successId && (
              <p className="text-xs text-text-muted/50 font-mono mt-1">
                Reference ID: {successId}
              </p>
            )}
            <button
              onClick={() => setStatus("idle")}
              className="mt-8 text-sm text-brand-600 font-semibold hover:underline"
            >
              ← Submit another enquiry
            </button>
          </div>
        </Container>
      </section>
    );
  }

  // ── Form ─────────────────────────────────────────────────
  return (
    <section
      id="lead-form"
      aria-labelledby="lead-form-heading"
      className="py-20 lg:py-28 bg-bg"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* ── Left: pitch copy ─────────────────────────────── */}
          <div className="lg:sticky lg:top-24">
            <SectionHeading
              tag="Get in touch"
              title="Tell us about"
              highlight="your team."
              subtitle="Fill in the form and one of our enterprise learning consultants will reach out within 24 hours — no hard sell, just a conversation."
              center={false}
            />

            <ul className="mt-8 space-y-4" aria-label="What happens after you submit">
              {[
                {
                  icon: "📞",
                  title: "Discovery call",
                  desc: "30 minutes to understand your team's goals, current gaps, and timeline.",
                },
                {
                  icon: "📋",
                  title: "Custom proposal",
                  desc: "Within 5 business days we send you a tailored program outline.",
                },
                {
                  icon: "🚀",
                  title: "Pilot cohort",
                  desc: "Start small — we onboard a pilot group before any full rollout.",
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span aria-hidden="true" className="text-xl flex-shrink-0 mt-0.5">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-text-base">{item.title}</p>
                    <p className="text-sm text-text-muted">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Right: form ──────────────────────────────────── */}
          <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-[0_4px_24px_0_rgba(61,126,255,0.08)]">
            <h2 id="lead-form-heading" className="text-xl font-bold text-text-base mb-6">
              Request a Demo
            </h2>

            {/* Root error */}
            {errors._root && (
              <div role="alert" className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 flex items-start gap-2">
                <svg className="w-4 h-4 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                </svg>
                {errors._root}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Lead capture form"
              className="space-y-5"
            >
              {/* Name + Email row */}
              <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Full Name" id={`${uid}-name`} error={errors.name} required>
                  <input
                    id={`${uid}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Priya Sharma"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={inputCls(!!errors.name)}
                    aria-required="true"
                    aria-describedby={errors.name ? `${uid}-name-error` : undefined}
                    aria-invalid={!!errors.name}
                    disabled={status === "loading"}
                  />
                </Field>

                <Field label="Work Email" id={`${uid}-email`} error={errors.email} required>
                  <input
                    id={`${uid}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="priya@company.com"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={inputCls(!!errors.email)}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    disabled={status === "loading"}
                  />
                </Field>
              </div>

              {/* Company + Team size row */}
              <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Company" id={`${uid}-company`} error={errors.company} required>
                  <input
                    id={`${uid}-company`}
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Acme Corp"
                    value={form.company}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={inputCls(!!errors.company)}
                    aria-required="true"
                    aria-invalid={!!errors.company}
                    disabled={status === "loading"}
                  />
                </Field>

                <Field label="Team Size" id={`${uid}-teamSize`} error={errors.teamSize} required>
                  <select
                    id={`${uid}-teamSize`}
                    name="teamSize"
                    value={form.teamSize}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={inputCls(!!errors.teamSize) + " cursor-pointer"}
                    aria-required="true"
                    aria-invalid={!!errors.teamSize}
                    disabled={status === "loading"}
                  >
                    <option value="" disabled>
                      Select team size…
                    </option>
                    {TEAM_SIZES.map((s) => (
                      <option key={s} value={s}>
                        {s} people
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              {/* Message */}
              <Field label="Message (optional)" id={`${uid}-message`} error={errors.message}>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  rows={4}
                  placeholder="Tell us a bit about your learning goals, current challenges, or timeline…"
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputCls(!!errors.message) + " resize-none min-h-[120px]"}
                  disabled={status === "loading"}
                />
              </Field>

              {/* Submit */}
              <Button
                type="submit"
                size="lg"
                className="w-full justify-center mt-2"
                disabled={status === "loading"}
                id="lead-form-submit"
                aria-label="Submit your demo request"
              >
                {status === "loading" ? (
                  <>
                    <svg
                      className="w-4 h-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Sending…
                  </>
                ) : (
                  "Send My Request →"
                )}
              </Button>

              <p className="text-xs text-center text-text-muted/60">
                By submitting, you agree to our{" "}
                <a href="#" className="underline hover:text-brand-600">
                  Privacy Policy
                </a>
                . We'll never share your data.
              </p>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
