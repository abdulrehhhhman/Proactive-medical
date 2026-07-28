import type { Metadata } from "next";
import { Eye, HeartHandshake, ShieldCheck, Sprout, Star, Target } from "lucide-react";
import IconCard from "@/components/IconCard";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us | Sober Living Houston — Proactive Recovery Living",
  description:
    "Learn about our mission, values, and commitment to dignified recovery housing in Houston, Texas.",
  openGraph: {
    title: "About Us | Sober Living Houston — Proactive Recovery Living",
    description:
      "Learn about our mission, values, and commitment to dignified recovery housing in Houston, Texas.",
    url: "/about",
    type: "website",
  },
};

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To help individuals transition from treatment into independent, productive living through housing, structure, peer support, accountability, and community resources.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "A community where every person in recovery has a safe, dignified place to rebuild their life.",
  },
  {
    icon: Star,
    title: "Our Values",
    description:
      "Dignity, respect, accountability, support, and empowerment — the principles that shape every part of how we operate.",
  },
  {
    icon: HeartHandshake,
    title: "Our Commitment to Recovery",
    description:
      "We treat every resident with dignity. This is a home where people feel supported, encouraged, and empowered to succeed — not just a place to stay.",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    description: "A secure, substance-free environment residents can rely on.",
  },
  {
    icon: HeartHandshake,
    title: "Genuine Care",
    description: "Real relationships and accountability, not just a program.",
  },
  {
    icon: Sprout,
    title: "Room to Grow",
    description: "Space and support to rebuild at your own pace.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-2xl px-gutter text-center">
          <h1
            data-aos="fade-up"
            className="font-heading text-4xl font-semibold leading-tight text-primary sm:text-5xl lg:text-6xl"
          >
            Recovery deserves a home that feels like one.
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 text-lg leading-relaxed text-text-muted"
          >
            Proactive Recovery Living is a sober living community in Houston
            built for people who are serious about their recovery and ready
            for a supportive, structured place to call home while they
            rebuild.
          </p>
        </div>
      </section>

      <section className="bg-surface py-section-sm sm:py-section">
        <div className="mx-auto max-w-container px-gutter">
          <h2 className="sr-only">Our Mission, Vision, Values, and Commitment</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {pillars.map((pillar, i) => (
              <div key={pillar.title} data-aos="fade-up" data-aos-delay={i * 100}>
                <IconCard
                  icon={pillar.icon}
                  title={pillar.title}
                  description={pillar.description}
                  tone="onSurface"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-container px-gutter">
          <div data-aos="fade-up" className="mx-auto max-w-xl text-center">
            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
              What guides us day to day
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {values.map((value, i) => (
              <div key={value.title} data-aos="fade-up" data-aos-delay={i * 100}>
                <IconCard
                  icon={value.icon}
                  title={value.title}
                  description={value.description}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading="Ready when you are."
        subheading="Take the next step toward a stable, supported recovery."
      />
    </>
  );
}
