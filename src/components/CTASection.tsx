import Link from "next/link";
import { Phone } from "lucide-react";
import AmbientGlow from "@/components/AmbientGlow";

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
      className="relative overflow-hidden bg-primary py-section-sm sm:py-section"
    >
      <AmbientGlow variant="warm" className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div className="relative mx-auto flex max-w-container flex-col items-center gap-6 px-gutter text-center">
        <h2 className="font-heading text-3xl font-semibold leading-tight text-on-primary sm:text-4xl md:text-5xl">
          {heading}
        </h2>
        {subheading && (
          <p className="max-w-xl text-on-primary/80">{subheading}</p>
        )}
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/request-a-bed"
            className="inline-flex items-center justify-center rounded-button bg-accent px-8 py-3 text-sm font-semibold text-on-primary shadow-glow-accent transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:bg-accent-dark active:translate-y-0 active:scale-[0.98] motion-reduce:transition-colors motion-reduce:hover:translate-y-0"
          >
            Request a Bed
          </Link>
          <Link
            href="/join-waitlist"
            className="inline-flex items-center justify-center rounded-button border border-on-primary/40 px-8 py-3 text-sm font-semibold text-on-primary transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:border-on-primary/70 hover:bg-on-primary/10 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-colors motion-reduce:hover:translate-y-0"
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
