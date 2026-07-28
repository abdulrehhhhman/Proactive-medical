"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import ConfirmationCard from "@/components/form/ConfirmationCard";
import FormErrorBanner from "@/components/form/FormErrorBanner";
import { FormField, Input, Textarea } from "@/components/form/fields";
import { useFormSubmit } from "@/lib/useFormSubmit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const { status, error, submit } = useFormSubmit("/api/contact");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): Record<string, string> {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Please enter your name.";
    if (!form.email.trim()) {
      errs.email = "Please enter your email.";
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) errs.message = "Please enter a message.";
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
      <ConfirmationCard message="Thank you for reaching out — we've received your message and will get back to you soon." />
    );
  }

  return (
    <form
      data-aos="fade-up"
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-6 rounded-card bg-surface p-6 shadow-card sm:p-10"
    >
      <FormField label="Name" htmlFor="name" required error={fieldErrors.name}>
        <Input
          id="name"
          name="name"
          type="text"
          placeholder="Jordan Smith"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          invalid={!!fieldErrors.name}
          aria-invalid={!!fieldErrors.name}
          aria-describedby={fieldErrors.name ? "name-error" : undefined}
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

      <FormField label="Subject" htmlFor="subject">
        <Input
          id="subject"
          name="subject"
          type="text"
          placeholder="What's this about?"
          value={form.subject}
          onChange={(e) => update("subject", e.target.value)}
        />
      </FormField>

      <FormField label="Message" htmlFor="message" required error={fieldErrors.message}>
        <Textarea
          id="message"
          name="message"
          placeholder="How can we help?"
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          invalid={!!fieldErrors.message}
          aria-invalid={!!fieldErrors.message}
          aria-describedby={fieldErrors.message ? "message-error" : undefined}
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
          {status === "loading" ? "Sending…" : "Send Message"}
        </Button>
        <p className="text-center text-xs text-text-muted">
          Your information is confidential and shared only with our
          admissions team.
        </p>
      </div>
    </form>
  );
}
