"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Button from "./Button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/our-home", label: "Our Home" },
  { href: "/admissions", label: "Admissions" },
  { href: "/contact", label: "Contact" },
];

const phoneNumber = "(713) 555-0142";
const phoneHref = "tel:+17135550142";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 bg-bg/95 shadow-nav backdrop-blur">
      <div className="mx-auto flex h-20 max-w-container items-center justify-between px-gutter">
        <Link
          href="/"
          className="font-heading text-xl font-semibold text-primary sm:text-2xl"
          onClick={() => setIsOpen(false)}
        >
          Proactive Recovery Living
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-text transition-colors duration-200 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 after:ease-premium hover:text-primary hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={phoneHref}
            className="flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent"
          >
            <Phone size={16} strokeWidth={2} aria-hidden />
            {phoneNumber}
          </a>
          <Button href="/request-a-bed" variant="primary">
            Request a Bed
          </Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <Button href="/request-a-bed" variant="primary" className="px-4 py-2 text-xs">
            Request a Bed
          </Button>
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-surface"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-primary/20 transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden={!isOpen}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-xs transform flex-col gap-8 bg-bg px-8 py-8 shadow-card-hover transition-transform duration-500 ease-premium motion-reduce:transition-none lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between">
          <span className="font-heading text-lg font-semibold text-primary">
            Menu
          </span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setIsOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-surface"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-text transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href={phoneHref}
          className="mt-auto flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent"
        >
          <Phone size={16} strokeWidth={2} aria-hidden />
          {phoneNumber}
        </a>
      </aside>
    </header>
  );
}
