"use client";

import { useEffect, useState } from "react";
import { business } from "@/lib/site";
import { LeafIcon, PhoneIcon, MenuIcon, CloseIcon } from "./icons";

const links = [
  { href: "#about", label: "About" },
  { href: "#collection", label: "Collection" },
  { href: "#why", label: "Why us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ivory/90 shadow-soft backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className={`flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight transition-colors ${
            scrolled ? "text-forest" : "text-ivory"
          }`}
        >
          <span
            className={`grid h-9 w-9 place-items-center rounded-full transition-colors ${
              scrolled ? "bg-forest text-gold-soft" : "bg-ivory/15 text-ivory ring-1 ring-ivory/30"
            }`}
          >
            <LeafIcon className="h-5 w-5" />
          </span>
          <span className="leading-none">
            Ankur Haitech
            <span className="block text-[11px] font-normal uppercase tracking-[0.2em] opacity-70">
              Ropvatika
            </span>
          </span>
        </a>

        <ul
          className={`hidden items-center gap-8 text-sm font-medium lg:flex ${
            scrolled ? "text-forest/80" : "text-ivory/90"
          }`}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative transition-colors hover:text-gold after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-gold after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={business.phoneHref}
            className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all sm:inline-flex ${
              scrolled
                ? "bg-forest text-ivory hover:bg-pine"
                : "bg-ivory text-forest hover:bg-cream"
            }`}
          >
            <PhoneIcon className="h-4 w-4" />
            Call now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={`grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden ${
              scrolled ? "text-forest hover:bg-forest/10" : "text-ivory hover:bg-ivory/15"
            }`}
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden bg-ivory/95 backdrop-blur-md transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-5 pb-6 pt-2 text-forest">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium hover:bg-forest/5"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a
              href={business.phoneHref}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 font-semibold text-ivory"
            >
              <PhoneIcon className="h-4 w-4" /> {business.phoneDisplay}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
