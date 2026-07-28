import type { Metadata } from "next";
import { Check } from "lucide-react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Our Sober Living Home in Houston | Proactive Recovery Living",
  description:
    "Take a look inside our comfortable, structured sober living home in Houston — amenities, atmosphere, and what to expect.",
  openGraph: {
    title: "Our Sober Living Home in Houston | Proactive Recovery Living",
    description:
      "Take a look inside our comfortable, structured sober living home in Houston — amenities, atmosphere, and what to expect.",
    url: "/our-home",
    type: "website",
  },
};

function photo(id: string, w: number, h: number) {
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;
}

const supportingPhotos = [
  { label: "Living Room", src: photo("1493663284031-b7e3aefcae8e", 400, 300) },
  { label: "Bedroom", src: photo("1505693416388-ac5ce068fe85", 400, 300) },
  { label: "Kitchen", src: photo("1484154218962-a197022b5858", 400, 300) },
  { label: "Exterior & Porch", src: photo("1560184897-ae75f418493e", 400, 300) },
];

const amenities = [
  "Furnished private & shared rooms",
  "Comfortable common areas",
  "Fully-equipped kitchen",
  "On-site laundry",
  "Close to transit & services",
  "Clear supportive house guidelines",
  "Peer accountability",
  "Quiet residential neighborhood",
];

export default function OurHomePage() {
  return (
    <>
      <section className="py-section-sm sm:py-section">
        <div className="mx-auto max-w-2xl px-gutter text-center">
          <h1
            data-aos="fade-up"
            className="font-heading text-4xl font-semibold leading-tight text-primary sm:text-5xl lg:text-6xl"
          >
            Comfortable homes designed for healing.
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 text-lg leading-relaxed text-text-muted"
          >
            Clean, furnished, thoughtfully arranged spaces — every detail
            considered so residents can focus on what matters most.
          </p>
        </div>
      </section>

      <section className="pb-section-sm sm:pb-section">
        <div className="mx-auto max-w-container px-gutter">
          <div data-aos="fade-up">
            <ImagePlaceholder
              label="Featured home interior"
              src={photo("1616486338812-3dadae4b4ace", 1200, 525)}
              aspect="aspect-[16/7]"
              priority
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {supportingPhotos.map((item, i) => (
              <div key={item.label} data-aos="fade-up" data-aos-delay={i * 80}>
                <ImagePlaceholder label={item.label} src={item.src} hoverZoom />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-section-sm sm:py-section">
        <div className="mx-auto max-w-container px-gutter">
          <div data-aos="fade-up" className="mx-auto max-w-xl text-center">
            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
              Amenities
            </h2>
          </div>
          <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
            {amenities.map((item, i) => (
              <li
                key={item}
                data-aos="fade-up"
                data-aos-delay={i * 60}
                className="flex items-start gap-3 text-text"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/14 to-accent/14 text-primary">
                  <Check size={14} strokeWidth={2.5} aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-section-sm sm:py-section">
        <div className="mx-auto grid max-w-container gap-10 px-gutter sm:grid-cols-2">
          <div data-aos="fade-up">
            <h2 className="font-heading text-xl font-semibold text-primary sm:text-2xl">
              Community atmosphere
            </h2>
            <p className="mt-3 leading-relaxed text-text-muted">
              Our homes are built around connection, not isolation. Shared
              meals, shared spaces, and shared accountability create a
              culture where residents genuinely support one another.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="100">
            <h2 className="font-heading text-xl font-semibold text-primary sm:text-2xl">
              Safe environment
            </h2>
            <p className="mt-3 leading-relaxed text-text-muted">
              Clear house guidelines and consistent accountability keep every
              home substance-free and secure, so residents can focus on
              rebuilding without added stress.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        heading="Ready when you are."
        subheading="Come see what a supportive home can look like."
      />
    </>
  );
}
