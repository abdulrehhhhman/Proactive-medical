import type { Metadata } from "next";
import { Check } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Admissions Process | Sober Living Houston",
  description:
    "Simple, supportive admissions for our Houston sober living home. See how the process works and what to expect.",
  openGraph: {
    title: "Admissions Process | Sober Living Houston",
    description:
      "Simple, supportive admissions for our Houston sober living home. See how the process works and what to expect.",
    url: "/admissions",
    type: "website",
  },
};

const steps = [
  {
    title: "Submit a bed request",
    description: "Fill out a short online form or call our admissions line.",
  },
  {
    title: "Admissions team reaches out",
    description: "We'll respond quickly to talk through next steps.",
  },
  {
    title: "Brief phone screening",
    description: "A short, respectful conversation to confirm fit.",
  },
  {
    title: "Confirm availability & move-in date",
    description: "We'll find a bed and a date that works for you.",
  },
  {
    title: "Welcome home",
    description: "Move in and start building your new routine.",
  },
];

const requirements = [
  "Commitment to sobriety",
  "Willingness to follow house guidelines",
  "Respect for peers and staff",
  "Participation in house accountability structure",
  "Completion of a brief intake screening",
];

const faqItems = [
  {
    question: "How quickly can I move in?",
    answer:
      "Many residents move in within days of completing the screening, depending on bed availability.",
  },
  {
    question: "Do I need to complete treatment first?",
    answer:
      "Not necessarily — reach out and our admissions team can help determine if our home is the right fit for where you are right now.",
  },
  {
    question: "What should I bring?",
    answer:
      "Clothing, personal hygiene items, and any medications. Our admissions team will send a full move-in checklist once your bed is confirmed.",
  },
  {
    question: "Can family or referral partners help with the process?",
    answer:
      "Yes. Family members, case managers, and referral partners are welcome to reach out on a resident's behalf.",
  },
  {
    question: "What if a bed isn't available right away?",
    answer:
      "You can join our waitlist and we'll contact you as soon as a bed opens up.",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-2xl px-gutter text-center">
          <h1
            data-aos="fade-up"
            className="font-heading text-4xl font-semibold leading-tight text-primary sm:text-5xl lg:text-6xl"
          >
            Your path starts here.
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 text-lg leading-relaxed text-text-muted"
          >
            Our admissions process is simple and supportive, designed to get
            you into stable housing without unnecessary delay.
          </p>
        </div>
      </section>

      <section className="bg-surface py-section-sm sm:py-section">
        <div className="mx-auto max-w-3xl px-gutter">
          <div data-aos="fade-up" className="mx-auto max-w-xl text-center">
            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
              How the process works
            </h2>
          </div>
          <ol className="relative mt-14 flex flex-col gap-10 sm:before:absolute sm:before:bottom-4 sm:before:left-5 sm:before:top-4 sm:before:w-px sm:before:bg-primary/15 sm:before:content-['']">
            {steps.map((step, i) => (
              <li
                key={step.title}
                data-aos="fade-up"
                data-aos-delay={i * 120}
                className="relative flex items-start gap-5"
              >
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-sm font-semibold text-on-primary shadow-glow-primary">
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-heading text-lg font-semibold text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-section-sm sm:py-section">
        <div className="mx-auto grid max-w-container gap-12 px-gutter sm:grid-cols-2">
          <div data-aos="fade-up">
            <h2 className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
              Admission requirements
            </h2>
            <ul className="mt-6 flex flex-col gap-4">
              {requirements.map((item) => (
                <li key={item} className="flex items-start gap-3 text-text">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/14 to-accent/14 text-primary">
                    <Check size={14} strokeWidth={2.5} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div data-aos="fade-up" data-aos-delay="100">
            <h2 className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
              What to expect
            </h2>
            <p className="mt-6 leading-relaxed text-text-muted">
              From your first call to move-in day, our team is here to guide
              you — no judgment, no pressure. We know reaching out can be
              hard, so we keep the process straightforward and treat every
              conversation with care.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-section-sm sm:py-section">
        <div className="mx-auto max-w-2xl px-gutter">
          <div data-aos="fade-up" className="text-center">
            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
              Admissions FAQ
            </h2>
          </div>
          <div data-aos="fade-up" className="mt-10">
            <FaqAccordion items={faqItems} />
          </div>
        </div>
      </section>

      <CTASection
        heading="Request your bed today."
        subheading="Our admissions team is ready to help you take the next step."
      />
    </>
  );
}
