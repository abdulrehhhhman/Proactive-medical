import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import IconCard from "@/components/IconCard";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Proactive Recovery Living Houston",
  description:
    "Reach out to our Houston sober living team by phone, email, or contact form. We're here to help, every day.",
  openGraph: {
    title: "Contact Us | Proactive Recovery Living Houston",
    description:
      "Reach out to our Houston sober living team by phone, email, or contact form. We're here to help, every day.",
    url: "/contact",
    type: "website",
  },
};

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    description: "(713) 555-0142",
    href: "tel:+17135550142",
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "admissions@proactiverecoveryliving.com",
    href: "mailto:admissions@proactiverecoveryliving.com",
  },
  {
    icon: Clock,
    title: "Business Hours",
    description: "Mon–Fri 8AM–8PM · Sat–Sun 10AM–6PM",
  },
  {
    icon: MapPin,
    title: "Service Area",
    description: "Houston, Texas and surrounding areas",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-2xl px-gutter text-center">
          <h1
            data-aos="fade-up"
            className="font-heading text-4xl font-semibold leading-tight text-primary sm:text-5xl lg:text-6xl"
          >
            We&apos;re here to help — reach out anytime.
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 text-lg leading-relaxed text-text-muted"
          >
            Whether you have a question about admissions, our home, or
            anything else, our team is ready to talk.
          </p>
        </div>
      </section>

      <section className="bg-surface py-section-sm sm:py-section">
        <div className="mx-auto max-w-container px-gutter">
          <h2 className="sr-only">Contact Information</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactDetails.map((item, i) => (
              <div key={item.title} data-aos="fade-up" data-aos-delay={i * 100}>
                <IconCard
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  href={item.href}
                  tone="onSurface"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-xl px-gutter">
          <ContactForm />
        </div>
      </section>

      {/* TODO: replace with a real Google Map embed once the location is finalized. */}
      <section className="pb-section-sm sm:pb-section">
        <div className="mx-auto max-w-container px-gutter">
          <div
            data-aos="fade-up"
            className="flex aspect-[16/6] flex-col items-center justify-center gap-2 rounded-card bg-surface text-primary/40"
          >
            <MapPin size={28} strokeWidth={1.5} aria-hidden />
            <span className="text-xs font-medium uppercase tracking-wide text-text-muted">
              Map coming soon
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
