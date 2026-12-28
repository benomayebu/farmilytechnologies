"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { REASONS as ALL, reasonLabel } from "@/lib/content/contact";
import { STORY } from "@/lib/features";

const REASONS = ALL.filter((r) => STORY || !("story" in r));

type Status = "idle" | "sending" | "success" | "error";
type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

// Lengths a real person needs, with room to spare. Without them a pasted
// document or a bot could send a message of any size.
const MAX = { name: 120, company: 160, email: 254, message: 5000 };

/** Check the three required fields before anything is sent. */
function validate(form: HTMLFormElement): FieldErrors {
  const errors: FieldErrors = {};
  const value = (n: string) =>
    (form.elements.namedItem(n) as HTMLInputElement | null)?.value.trim() ?? "";
  if (!value("name")) errors.name = "Enter your name.";
  const email = value("email");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Enter an email address we can reply to.";
  if (!value("message")) errors.message = "Write a short description. A few lines is enough.";
  return errors;
}

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mljrzevr";
// Review builds set NEXT_PUBLIC_CONTACT_TEST=on. The form then behaves the
// same, but nothing leaves the browser and the confirmation says so.
const TEST = process.env.NEXT_PUBLIC_CONTACT_TEST === "on";
const EMAIL = "benjamin.omayebu@farmilytechnologies.com";
// Give up after this long, so a stalled request shows the failure message.
const TIMEOUT_MS = 15000;

const fieldClass = (invalid: boolean) =>
  `w-full rounded-xl border bg-paper px-4 py-3 text-body text-ink placeholder:text-ink/65 transition-colors focus:border-teal-deep ${
    invalid ? "border-alert" : "border-ink/20"
  }`;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-small text-alert">
      {message}
    </p>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const reasonRef = useRef<HTMLSelectElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const sending = useRef(false);

  // The form is replaced on success; move focus to the confirmation.
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  // Links such as /contact?reason=pilot choose the reason. The visitor can
  // change it, and a value we don't offer is ignored.
  useEffect(() => {
    const label = reasonLabel(new URLSearchParams(window.location.search).get("reason"));
    if (label && reasonRef.current) reasonRef.current.value = label;
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    // A second press before the button turns off must not send twice.
    if (sending.current) return;

    // noValidate turns off the browser's bubbles, so check here instead:
    // nothing is sent until every required field is filled in.
    const errors = validate(form);
    setFieldErrors(errors);
    const firstInvalid = (Object.keys(errors) as FieldName[])[0];
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    sending.current = true;
    setStatus("sending");
    const formData = new FormData(form);

    // Formspree's own honeypot check, in addition to our hidden field.
    if (formData.get("website")) {
      sending.current = false;
      setStatus("success");
      form.reset();
      return;
    }

    // Confirm only after the provider accepts the message. A rejection,
    // a timeout or no connection all show the same failure, and the text
    // the visitor typed stays in the form.
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      // Longer than a double click, so its second click can't land on whatever
      // moves up when the confirmation replaces the form.
      const settle = new Promise((done) => setTimeout(done, 600));
      const response = TEST ? { ok: true } : await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (response.ok) {
        await settle;
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
      sending.current = false;
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="animate-pop-in rounded-2xl border border-teal/30 bg-teal/[0.06] p-8 outline-none"
      >
        <p className="font-display text-xl text-ink">{TEST ? "Test version. Your message was not sent." : "Thanks. Your message has reached FARMILY."}</p>
        <p className="mt-2 text-body text-ink/75">{TEST ? "On the live site, this is where it would confirm that FARMILY received it." : "Benjamin will reply by email."}</p>
      </div>
    );
  }

  // action + method let the form still send (to Formspree directly) when
  // JavaScript is off; with JavaScript, handleSubmit takes over.
  return (
    <form
      action={TEST ? "/contact" : FORMSPREE_ENDPOINT}
      method={TEST ? "GET" : "POST"}
      onSubmit={handleSubmit}
      onChange={(e) => {
        // Clear a field's message as soon as the visitor starts fixing it.
        const name = (e.target as unknown as HTMLInputElement).name as FieldName;
        if (fieldErrors[name]) setFieldErrors({ ...fieldErrors, [name]: undefined });
      }}
      className="space-y-5"
      noValidate
    >
      {/* Honeypot — hidden from real visitors, catches simple bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <input type="hidden" name="_subject" value="New message from farmilytechnologies.com" />

      {STORY && <p className="text-small text-ink/75">Every field is required unless it says optional.</p>}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-small font-medium text-ink/80">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={fieldErrors.name ? true : undefined}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            maxLength={MAX.name}
            className={fieldClass(!!fieldErrors.name)}
          />
          <FieldError id="name-error" message={fieldErrors.name} />
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-small font-medium text-ink/80">
            Company (optional)
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={MAX.company}
            className={fieldClass(false)}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-small font-medium text-ink/80">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={fieldErrors.email ? true : undefined}
          aria-describedby={fieldErrors.email ? "email-error" : undefined}
          maxLength={MAX.email}
          className={fieldClass(!!fieldErrors.email)}
        />
        <FieldError id="email-error" message={fieldErrors.email} />
      </div>

      <div>
        <label htmlFor="reason" className="mb-1.5 block text-small font-medium text-ink/80">
          Reason for getting in touch (optional)
        </label>
        {/* Own arrow, because Safari ignores the height of its native menu button. */}
        <div className="relative">
          <select ref={reasonRef} id="reason" name="reason" defaultValue="" className={`${fieldClass(false)} min-h-12 appearance-none pr-12`}>
            <option value="">Choose one</option>
            {REASONS.map((r) => (
              <option key={r.key} value={r.label}>
                {r.label}
              </option>
            ))}
          </select>
          <svg aria-hidden="true" viewBox="0 0 12 8" className="pointer-events-none absolute top-1/2 right-4 w-3 -translate-y-1/2 text-ink/75" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M1 1.5l5 5 5-5" />
          </svg>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-small font-medium text-ink/80">
          What would you like to share?
        </label>
        <p id="message-help" className="mb-2 text-small text-ink/75">
          Please leave out customer names, shipment IDs and private records.
        </p>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={fieldErrors.message ? "message-help message-error" : "message-help"}
          maxLength={MAX.message}
          className={`${fieldClass(!!fieldErrors.message)} resize-y`}
        />
        <FieldError id="message-error" message={fieldErrors.message} />
      </div>

      {status === "error" && (
        <p role="alert" className="animate-fade-in text-body text-alert">
          We couldn&apos;t send this. Your text is still here. Try again or{" "}
          <a href={`mailto:${EMAIL}`} className="font-medium underline underline-offset-4">
            email Benjamin
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-11 items-center gap-2.5 rounded-xl bg-teal-deep px-6 py-3.5 text-body font-medium tracking-wide text-paper transition-[background-color,color,border-color,transform] duration-200 ease-out hover:bg-ink active:scale-[0.97] disabled:opacity-60 disabled:active:scale-100"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
