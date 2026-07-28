import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FACEBOOK_URL, INSTAGRAM_URL } from "@/lib/socials";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18} aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18} aria-hidden>
      <path d="M15 3h-2a5 5 0 0 0-5 5v3H6v4h2v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/our-home", label: "Our Home" },
  { href: "/admissions", label: "Admissions" },
  { href: "/request-a-bed", label: "Request a Bed" },
  { href: "/join-waitlist", label: "Join Our Waitlist" },
  { href: "/referral-partners", label: "Referral Partners" },
  { href: "/contact", label: "Contact" },
];

const phoneNumber = "(713) 555-0142";
const phoneHref = "tel:+17135550142";
const email = "admissions@proactiverecoveryliving.com";

export default function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-surface">
      <div className="mx-auto max-w-container px-gutter py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <span className="font-heading text-xl font-semibold text-primary">
              Proactive Recovery Living
            </span>
            <p className="text-sm text-text-muted">A safe place to start again.</p>
            <div className="mt-2 flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full text-primary transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:bg-primary/10 motion-reduce:hover:translate-y-0"
              >
                <InstagramIcon />
              </a>
              <a
                href={FACEBOOK_URL}
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full text-primary transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:bg-primary/10 motion-reduce:hover:translate-y-0"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-heading text-sm font-semibold text-primary">
              Quick Links
            </span>
            <nav className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-2">
            <span className="font-heading text-sm font-semibold text-primary">
              Contact
            </span>
            <a
              href={phoneHref}
              className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-accent"
            >
              <Phone size={16} aria-hidden />
              {phoneNumber}
            </a>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-accent"
            >
              <Mail size={16} aria-hidden />
              {email}
            </a>
            <span className="flex items-center gap-2 text-sm text-text-muted">
              <MapPin size={16} aria-hidden />
              Houston, Texas
            </span>
          </div>
        </div>

        <div className="mt-12 border-t border-primary/10 pt-8 text-center text-xs text-text-muted">
          © 2026 Proactive Recovery Living LLC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
