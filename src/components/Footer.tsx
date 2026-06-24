import { business } from "@/lib/site";
import { LeafIcon, PhoneIcon, PinIcon } from "./icons";

const links = [
  { href: "#about", label: "About" },
  { href: "#collection", label: "Collection" },
  { href: "#why", label: "Why us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

export default function Footer() {
  return (
    <footer className="bg-forest-700 text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ivory/10 text-gold-soft">
                <LeafIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-xl font-semibold">{business.name}</p>
                <p className="font-deva text-sm text-mist">{business.nameHi}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/65">
              {business.tagline} — flowers, fruit, ornamentals, and renowned
              Chandan (sandalwood) saplings grown by {business.owner}.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-soft">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/70">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-gold-soft">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-soft">
              Reach us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/70">
              <li className="flex gap-2.5">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" />
                <span>
                  {business.address.line1}, {business.address.line2},{" "}
                  {business.address.line3}
                </span>
              </li>
              <li>
                <a
                  href={business.phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-gold-soft"
                >
                  <PhoneIcon className="h-4 w-4 shrink-0 text-gold-soft" />
                  {business.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-6 text-xs text-ivory/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <p>Khadgaon · Latur · Maharashtra 413531, India</p>
        </div>
      </div>
    </footer>
  );
}
