"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import ConfirmationCard from "@/components/form/ConfirmationCard";
import FormErrorBanner from "@/components/form/FormErrorBanner";
import { FormField, Input, Textarea } from "@/components/form/fields";
import { useFormSubmit } from "@/lib/useFormSubmit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormState {
  full_name: string;
  phone: string;
  email: string;
  notes: string;
}

const initialState: FormState = {
  full_name: "",
  phone: "",
  email: "",
  notes: "",
};

export default function JoinWaitlistForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const { status, error, submit } = useFormSubmit("/api/waitlist");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): Record<string, string> {
    const errs: Record<string, string> = {};
    if (!form.full_name.trim()) errs.full_name = "Please enter your full name.";
    if (!form.phone.trim()) errs.phone = "Please enter a phone number.";
    if (!form.email.trim()) {
      errs.email = "Please enter your email.";
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    return errs;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    submit(form);
  }

  if (status === "success") {
    return (
      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-xl px-gutter">
          <ConfirmationCard message="You're on the list! We'll reach out as soon as a bed becomes available. Thank you for trusting us with your recovery journey." />
        </div>
      </section>
    );
  }

  return (
    <section className="py-section-sm sm:py-section">
      <div className="mx-auto max-w-xl px-gutter">
        <div data-aos="fade-up" className="text-center">
          <h1 className="font-heading text-4xl font-semibold leading-tight text-primary sm:text-5xl lg:text-6xl">
            Join Our Waitlist
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-text-muted">
            Even if a bed isn&apos;t available right now, joining the
            waitlist means you&apos;ll be first to know when a spot opens.
          </p>
        </div>

        <form
          data-aos="fade-up"
          data-aos-delay="100"
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 flex flex-col gap-6 rounded-card bg-surface p-6 shadow-card sm:p-10"
        >
          <FormField label="Full name" htmlFor="full_name" required error={fieldErrors.full_name}>
            <Input
              id="full_name"
              name="full_name"
              type="text"
              placeholder="Jordan Smith"
              value={form.full_name}
              onChange={(e) => update("full_name", e.target.value)}
              invalid={!!fieldErrors.full_name}
              aria-invalid={!!fieldErrors.full_name}
              aria-describedby={fieldErrors.full_name ? "full_name-error" : undefined}
            />
          </FormField>

          <FormField label="Phone" htmlFor="phone" required error={fieldErrors.phone}>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="(713) 555-0142"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              invalid={!!fieldErrors.phone}
              aria-invalid={!!fieldErrors.phone}
              aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
            />
          </FormField>

          <FormField label="Email" htmlFor="email" required error={fieldErrors.email}>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              invalid={!!fieldErrors.email}
              aria-invalid={!!fieldErrors.email}
              aria-describedby={fieldErrors.email ? "email-error" : undefined}
            />
          </FormField>

          <FormField label="Anything you'd like us to know" htmlFor="notes">
            <Textarea
              id="notes"
              name="notes"
              placeholder="Optional — share anything that would help us reach out"
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
            />
          </FormField>

          {status === "error" && error && <FormErrorBanner message={error} />}

          <div className="flex flex-col items-center gap-3 pt-2">
            <Button
              type="submit"
              variant="primary"
              disabled={status === "loading"}
              className="w-full sm:w-auto sm:min-w-[220px]"
            >
              {status === "loading" ? "Submitting…" : "Join the Waitlist"}
            </Button>
            <p className="text-center text-xs text-text-muted">
              Your information is confidential and shared only with our
              admissions team.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
