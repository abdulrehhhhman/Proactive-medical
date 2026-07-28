import Link from "next/link";
import { Phone } from "lucide-react";

interface CTASectionProps {
  heading?: string;
  subheading?: string;
}

export default function CTASection({
  heading = "Ready when you are.",
  subheading,
}: CTASectionProps) {
  return (
    <section
      data-aos="fade-up"
      className="bg-primary py-section-sm sm:py-section"
    >
      <div className="mx-auto flex max-w-container flex-col items-center gap-6 px-gutter text-center">
        <h2 className="font-heading text-3xl font-semibold text-on-primary sm:text-4xl">
          {heading}
        </h2>
        {subheading && (
          <p className="max-w-xl text-on-primary/80">{subheading}</p>
        )}
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/request-a-bed"
            className="inline-flex items-center justify-center rounded-button bg-accent px-8 py-3 text-sm font-semibold text-on-primary transition-colors duration-200 hover:bg-accent/90"
          >
            Request a Bed
          </Link>
          <Link
            href="/join-waitlist"
            className="inline-flex items-center justify-center rounded-button border border-on-primary/40 px-8 py-3 text-sm font-semibold text-on-primary transition-colors duration-200 hover:bg-on-primary/10"
          >
            Join Our Waitlist
          </Link>
        </div>
        <a
          href="tel:+17135550142"
          className="flex items-center gap-2 text-sm text-on-primary/80 transition-colors duration-200 hover:text-on-primary"
        >
          <Phone size={16} aria-hidden />
          Call Now — (713) 555-0142
        </a>
      </div>
    </section>
  );
}
