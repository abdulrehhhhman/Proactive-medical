import type { Metadata } from "next";
import {
  CalendarCheck,
  Compass,
  Heart,
  HeartHandshake,
  Home as HomeIcon,
  Phone,
  Quote,
  ShieldCheck,
  Users,
} from "lucide-react";
import Button from "@/components/Button";
import IconCard from "@/components/IconCard";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import FaqAccordion from "@/components/FaqAccordion";
import CTASection from "@/components/CTASection";
import AmbientGlow from "@/components/AmbientGlow";
import PhotoGallery from "./PhotoGallery";

export const metadata: Metadata = {
  title: "Sober Living in Houston | Proactive Recovery Living",
  description:
    "A safe, structured sober living home in Houston, TX. Request a bed today and take the first step toward lasting recovery.",
  openGraph: {
    title: "Sober Living in Houston | Proactive Recovery Living",
    description:
      "A safe, structured sober living home in Houston, TX. Request a bed today and take the first step toward lasting recovery.",
    url: "/",
    type: "website",
  },
};

function photo(id: string, w: number, h: number) {
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;
}

const services = [
  {
    icon: HomeIcon,
    title: "Safe Structured Housing",
    description:
      "Clean, comfortable homes with clear routines that make early recovery feel manageable.",
  },
  {
    icon: Users,
    title: "Peer Support & Accountability",
    description:
      "Live alongside others who understand the work of recovery and hold each other to it.",
  },
  {
    icon: Compass,
    title: "Life Skills & Stability",
    description:
      "Practical support for budgeting, employment, and daily habits that rebuild independence.",
  },
  {
    icon: HeartHandshake,
    title: "Community & Connection",
    description:
      "A house culture built on belonging — not just a bed, but a place people call home.",
  },
];

const reasons = [
  {
    icon: Heart,
    title: "Dignity & Respect",
    description:
      "Every resident is treated as a whole person, not a diagnosis or a statistic.",
  },
  {
    icon: CalendarCheck,
    title: "Structured Environment",
    description:
      "Consistent house guidelines and routines that create the stability recovery needs.",
  },
  {
    icon: Users,
    title: "Supportive Community",
    description:
      "A house of peers walking the same road, encouraging one another forward.",
  },
  {
    icon: ShieldCheck,
    title: "Path to Independence",
    description:
      "Every part of our program is aimed at one thing: helping you stand on your own again.",
  },
];

const galleryItems = [
  {
    label: "Living Room",
    span: "md:col-span-2 md:row-span-2",
    aspect: "aspect-square",
    src: photo("1600210492486-724fe5c67fb0", 800, 800),
  },
  {
    label: "Common Area",
    span: "",
    aspect: "aspect-[4/3]",
    src: photo("1522708323590-d24dbb6b0267", 500, 375),
  },
  {
    label: "Bedroom",
    span: "",
    aspect: "aspect-[4/3]",
    src: photo("1505693416388-ac5ce068fe85", 500, 375),
  },
  {
    label: "Kitchen",
    span: "",
    aspect: "aspect-[4/3]",
    src: photo("1556911220-e15b29be8c8f", 500, 375),
  },
  {
    label: "Exterior & Porch",
    span: "",
    aspect: "aspect-[4/3]",
    src: photo("1560184897-ae75f418493e", 500, 375),
  },
  {
    label: "Community Space",
    span: "",
    aspect: "aspect-[4/3]",
    src: photo("1493809842364-78817add7ffb", 500, 375),
  },
];

// Placeholder testimonials — replace with real resident quotes (with permission) before launch.
const testimonials = [
  {
    name: "Marcus T.",
    role: "Former Resident",
    quote:
      "This house gave me structure when I had none. The accountability from the other guys is what kept me consistent.",
  },
  {
    name: "Danielle R.",
    role: "Former Resident",
    quote:
      "I felt respected here, not judged. That made all the difference in the early months.",
  },
  {
    name: "James O.",
    role: "Former Resident",
    quote:
      "Proactive Recovery Living felt like a real home while I rebuilt my life. I'm grateful every day.",
  },
];

const faqItems = [
  {
    question: "Who is eligible to live here?",
    answer:
      "We welcome individuals who have completed treatment or are otherwise committed to sober living and ready to follow house guidelines. Reach out and our admissions team can help you determine fit.",
  },
  {
    question: "What does it cost to stay?",
    answer:
      "Rates vary by room type and length of stay. Contact our admissions team for current pricing and any available payment options.",
  },
  {
    question: "How long can I stay?",
    answer:
      "There's no fixed timeline — residents typically stay as long as it takes to build a stable, independent foundation, often several months or more.",
  },
  {
    question: "Is the home substance-free?",
    answer:
      "Yes. Sobriety is required to live here, supported by regular accountability and a house culture built around recovery.",
  },
  {
    question: "How do I apply?",
    answer:
      "Start by submitting a bed request online or calling us directly. Our admissions team will walk you through a brief screening and next steps.",
  },
  {
    question: "What kind of support is provided?",
    answer:
      "Residents receive peer accountability, structured house routines, and connections to outside resources for employment, counseling, and life skills.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <AmbientGlow variant="teal" className="-left-32 -top-32" />
        <AmbientGlow variant="warm" className="-right-40 top-1/3" />
        <div className="relative mx-auto grid max-w-container items-start gap-12 px-gutter py-section-sm sm:py-section lg:grid-cols-2">
          <div data-aos="fade-up" className="flex flex-col gap-7">
            <h1 className="font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:text-6xl xl:text-7xl">
              A safe place to start{" "}
              <span className="text-accent">again.</span>
            </h1>
            <p className="max-w-lg text-lg leading-relaxed text-text-muted">
              Structured, supportive sober living in Houston — a calm place to
              rebuild stability, accountability, and independence, one day at
              a time.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button href="/request-a-bed" variant="primary">
                Request a Bed
              </Button>
              <Button href="/join-waitlist" variant="secondary">
                Join Our Waitlist
              </Button>
            </div>
            <a
              href="tel:+17135550142"
              className="flex w-fit items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent-dark"
            >
              <Phone size={16} aria-hidden />
              (713) 555-0142
            </a>
            <p className="text-xs uppercase tracking-wide text-text-muted">
              Confidential · Compassionate · Available 7 days a week
            </p>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="relative mx-auto w-full max-w-md"
          >
            <div
              aria-hidden
              className="absolute -right-4 -top-4 h-full w-full rounded-card bg-gradient-to-br from-accent/15 to-primary/10"
            />
            <ImagePlaceholder
              label="Sunlit home interior"
              src={photo("1600210492486-724fe5c67fb0", 600, 750)}
              aspect="aspect-[4/5]"
              className="relative shadow-card-hover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Mission statement */}
      <section data-aos="fade-up" className="bg-surface py-section-sm sm:py-section">
        <div className="mx-auto max-w-2xl px-gutter text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Our Mission
          </span>
          <p className="mt-5 font-heading text-2xl font-medium leading-relaxed text-primary sm:text-3xl md:text-4xl">
            We help individuals transition from treatment into independent,
            productive living — through housing, structure, peer support, and
            genuine community.
          </p>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-container px-gutter">
          <div data-aos="fade-up" className="mx-auto max-w-xl text-center">
            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
              How we support you
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <div
                key={service.title}
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <IconCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose PRL */}
      <section className="bg-surface py-section-sm sm:py-section">
        <div className="mx-auto max-w-container px-gutter">
          <div data-aos="fade-up" className="mx-auto max-w-xl text-center">
            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
              Why Choose Proactive Recovery Living
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, i) => (
              <div
                key={reason.title}
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <IconCard
                  icon={reason.icon}
                  title={reason.title}
                  description={reason.description}
                  tone="onSurface"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo gallery */}
      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-container px-gutter">
          <div data-aos="fade-up" className="mx-auto max-w-xl text-center">
            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
              A look inside our home
            </h2>
            <p className="mt-3 text-sm text-text-muted">
              Tap any photo for a closer look.
            </p>
          </div>
          <PhotoGallery items={galleryItems} />
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-surface py-section-sm sm:py-section">
        <div className="mx-auto max-w-container px-gutter">
          <div data-aos="fade-up" className="mx-auto max-w-xl text-center">
            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
              Voices from our community
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                className="relative flex flex-col gap-5 overflow-hidden rounded-card bg-bg p-8 shadow-card transition-all duration-300 ease-premium hover:-translate-y-1 hover:shadow-card-hover motion-reduce:hover:translate-y-0"
              >
                <Quote
                  size={64}
                  strokeWidth={1}
                  className="absolute -right-2 -top-2 text-primary/[0.06]"
                  aria-hidden
                />
                <p className="relative text-sm italic leading-relaxed text-text">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="relative flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/12 to-accent/12 font-heading text-sm font-semibold text-primary">
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-primary">
                      {t.name}
                    </p>
                    <p className="text-xs text-text-muted">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-2xl px-gutter">
          <div data-aos="fade-up" className="text-center">
            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
              Frequently asked questions
            </h2>
          </div>
          <div data-aos="fade-up" className="mt-10">
            <FaqAccordion items={faqItems} />
          </div>
        </div>
      </section>

      <CTASection
        heading="Ready when you are."
        subheading="Beds are limited — reach out today and take the next step toward stability."
      />
    </>
  );
}
