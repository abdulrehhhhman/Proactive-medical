"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import ConfirmationCard from "@/components/form/ConfirmationCard";
import FormErrorBanner from "@/components/form/FormErrorBanner";
import { FormField, Input, Select, Textarea } from "@/components/form/fields";
import { useFormSubmit } from "@/lib/useFormSubmit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormState {
  full_name: string;
  phone: string;
  email: string;
  gender: string;
  current_city: string;
  in_treatment: string;
  move_in_date: string;
  insurance: string;
  referral_source: string;
  comments: string;
}

const initialState: FormState = {
  full_name: "",
  phone: "",
  email: "",
  gender: "",
  current_city: "",
  in_treatment: "",
  move_in_date: "",
  insurance: "",
  referral_source: "",
  comments: "",
};

export default function RequestABedForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const { status, error, submit } = useFormSubmit("/api/bed-request");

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

    submit({
      ...form,
      in_treatment: form.in_treatment === "yes",
    });
  }

  if (status === "success") {
    return (
      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-xl px-gutter">
          <ConfirmationCard message="Thank you — we've received your request. A member of our admissions team will contact you soon about availability and next steps." />
        </div>
      </section>
    );
  }

  return (
    <section className="py-section-sm sm:py-section">
      <div className="mx-auto max-w-xl px-gutter">
        <div data-aos="fade-up" className="text-center">
          <h1 className="font-heading text-4xl font-semibold leading-tight text-primary sm:text-5xl lg:text-6xl">
            Request a Bed
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-text-muted">
            Take the first step — tell us a little about yourself and our
            admissions team will reach out.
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

          <FormField label="Gender" htmlFor="gender">
            <Select
              id="gender"
              name="gender"
              value={form.gender}
              onChange={(e) => update("gender", e.target.value)}
            >
              <option value="">Select an option</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </Select>
          </FormField>

          <FormField label="Current city" htmlFor="current_city">
            <Input
              id="current_city"
              name="current_city"
              type="text"
              placeholder="Houston, TX"
              value={form.current_city}
              onChange={(e) => update("current_city", e.target.value)}
            />
          </FormField>

          <FormField label="Are you currently in treatment?" htmlFor="in_treatment">
            <Select
              id="in_treatment"
              name="in_treatment"
              value={form.in_treatment}
              onChange={(e) => update("in_treatment", e.target.value)}
            >
              <option value="">Select an option</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </Select>
          </FormField>

          <FormField label="Expected move-in date" htmlFor="move_in_date">
            <Input
              id="move_in_date"
              name="move_in_date"
              type="date"
              value={form.move_in_date}
              onChange={(e) => update("move_in_date", e.target.value)}
            />
          </FormField>

          <FormField label="Insurance (optional)" htmlFor="insurance">
            <Input
              id="insurance"
              name="insurance"
              type="text"
              placeholder="Provider name, if any"
              value={form.insurance}
              onChange={(e) => update("insurance", e.target.value)}
            />
          </FormField>

          <FormField label="Referral source" htmlFor="referral_source">
            <Input
              id="referral_source"
              name="referral_source"
              type="text"
              placeholder="How did you hear about us?"
              value={form.referral_source}
              onChange={(e) => update("referral_source", e.target.value)}
            />
          </FormField>

          <FormField label="Additional comments" htmlFor="comments">
            <Textarea
              id="comments"
              name="comments"
              placeholder="Anything else you'd like us to know"
              value={form.comments}
              onChange={(e) => update("comments", e.target.value)}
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
              {status === "loading" ? "Submitting…" : "Request a Bed"}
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
