"use client";

import { useState, type FormEvent } from "react";
import { Clock, HeartHandshake, MessageCircle } from "lucide-react";
import Button from "@/components/Button";
import IconCard from "@/components/IconCard";
import ConfirmationCard from "@/components/form/ConfirmationCard";
import FormErrorBanner from "@/components/form/FormErrorBanner";
import { FormField, Input, Textarea } from "@/components/form/fields";
import { useFormSubmit } from "@/lib/useFormSubmit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const expectations = [
  {
    icon: Clock,
    title: "Fast Response",
    description:
      "We follow up on every referral quickly, often the same day, so your client doesn't wait.",
  },
  {
    icon: MessageCircle,
    title: "Clear Communication",
    description:
      "You'll hear directly from our admissions team about availability and next steps.",
  },
  {
    icon: HeartHandshake,
    title: "Dignified Care",
    description:
      "Every person you refer is welcomed with respect, confidentiality, and genuine support.",
  },
];

interface FormState {
  partner_name: string;
  organization: string;
  partner_phone: string;
  partner_email: string;
  client_info: string;
  message: string;
}

const initialState: FormState = {
  partner_name: "",
  organization: "",
  partner_phone: "",
  partner_email: "",
  client_info: "",
  message: "",
};

export default function ReferralPartnersContent() {
  const [form, setForm] = useState<FormState>(initialState);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const { status, error, submit } = useFormSubmit("/api/referral");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): Record<string, string> {
    const errs: Record<string, string> = {};
    if (!form.partner_name.trim()) errs.partner_name = "Please enter your name.";
    if (!form.partner_email.trim()) {
      errs.partner_email = "Please enter your email.";
    } else if (!EMAIL_REGEX.test(form.partner_email.trim())) {
      errs.partner_email = "Please enter a valid email address.";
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

  return (
    <>
      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-2xl px-gutter text-center">
          <h1
            data-aos="fade-up"
            className="font-heading text-4xl font-semibold leading-tight text-primary sm:text-5xl lg:text-6xl"
          >
            Partner with us in recovery.
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 text-lg leading-relaxed text-text-muted"
          >
            Hospitals, detox facilities, treatment centers, therapists,
            social workers, case managers, probation officers, drug courts,
            and behavioral health providers all refer clients to us. Submit a
            referral below and our admissions team will take it from there —
            quickly, clearly, and with the dignity every client deserves.
          </p>
        </div>
      </section>

      <section className="bg-surface py-section-sm sm:py-section">
        <div className="mx-auto max-w-container px-gutter">
          <h2 className="sr-only">What Partners Can Expect</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {expectations.map((item, i) => (
              <div key={item.title} data-aos="fade-up" data-aos-delay={i * 100}>
                <IconCard
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  tone="onSurface"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-xl px-gutter">
          {status === "success" ? (
            <ConfirmationCard message="Thank you for your referral. Our admissions team will follow up with you promptly to coordinate next steps." />
          ) : (
            <>
              <div data-aos="fade-up" className="text-center">
                <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
                  Submit a Referral
                </h2>
              </div>

              <form
                data-aos="fade-up"
                data-aos-delay="100"
                onSubmit={handleSubmit}
                noValidate
                className="mt-10 flex flex-col gap-6 rounded-card bg-surface p-6 shadow-card sm:p-10"
              >
                <FormField label="Your name" htmlFor="partner_name" required error={fieldErrors.partner_name}>
                  <Input
                    id="partner_name"
                    name="partner_name"
                    type="text"
                    placeholder="Jordan Smith"
                    value={form.partner_name}
                    onChange={(e) => update("partner_name", e.target.value)}
                    invalid={!!fieldErrors.partner_name}
                    aria-invalid={!!fieldErrors.partner_name}
                    aria-describedby={fieldErrors.partner_name ? "partner_name-error" : undefined}
                  />
                </FormField>

                <FormField label="Organization" htmlFor="organization">
                  <Input
                    id="organization"
                    name="organization"
                    type="text"
                    placeholder="Facility or practice name"
                    value={form.organization}
                    onChange={(e) => update("organization", e.target.value)}
                  />
                </FormField>

                <FormField label="Your phone" htmlFor="partner_phone">
                  <Input
                    id="partner_phone"
                    name="partner_phone"
                    type="tel"
                    placeholder="(713) 555-0142"
                    value={form.partner_phone}
                    onChange={(e) => update("partner_phone", e.target.value)}
                  />
                </FormField>

                <FormField label="Your email" htmlFor="partner_email" required error={fieldErrors.partner_email}>
                  <Input
                    id="partner_email"
                    name="partner_email"
                    type="email"
                    placeholder="you@organization.com"
                    value={form.partner_email}
                    onChange={(e) => update("partner_email", e.target.value)}
                    invalid={!!fieldErrors.partner_email}
                    aria-invalid={!!fieldErrors.partner_email}
                    aria-describedby={fieldErrors.partner_email ? "partner_email-error" : undefined}
                  />
                </FormField>

                <FormField label="Client information" htmlFor="client_info">
                  <Textarea
                    id="client_info"
                    name="client_info"
                    placeholder="Brief, non-identifying details about the individual"
                    value={form.client_info}
                    onChange={(e) => update("client_info", e.target.value)}
                  />
                </FormField>

                <FormField label="Message" htmlFor="message">
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Anything else we should know"
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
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
                    {status === "loading" ? "Submitting…" : "Submit Referral"}
                  </Button>
                  <p className="text-center text-xs text-text-muted">
                    Your information is confidential and shared only with our
                    admissions team.
                  </p>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}
