import Reveal from "./Reveal";
import PopularTimes from "./PopularTimes";
import { business } from "@/lib/site";
import {
  PinIcon,
  PhoneIcon,
  ClockIcon,
  ArrowIcon,
  WhatsappIcon,
  HeartIcon,
} from "./icons";

export default function Visit() {
  const { address } = business;
  return (
    <section id="visit" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald">
            Come visit
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-forest text-balance sm:text-5xl">
            Find us on Ring Road, Khadgaon
          </h2>
          <p className="mt-5 text-lg text-forest/70">
            Bring your questions and your planting plans — walk the rows, meet the
            team, and leave with healthy stock.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Map */}
          <Reveal className="overflow-hidden rounded-3xl shadow-soft">
            <iframe
              src={business.mapEmbed}
              title={`Map to ${business.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[22rem] w-full border-0"
            />
          </Reveal>

          {/* Details */}
          <div className="grid gap-5">
            <Reveal delay={80}>
              <div className="rounded-3xl bg-forest p-7 text-ivory shadow-soft">
                <ul className="space-y-5">
                  <li className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ivory/10 text-gold-soft">
                      <PinIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">Address</p>
                      <p className="mt-1 text-sm leading-relaxed text-ivory/75">
                        {address.line1}, {address.line2}, {address.line3}
                      </p>
                      <p className="mt-1 text-xs text-ivory/50">
                        Plus code: {address.plusCode}
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ivory/10 text-gold-soft">
                      <ClockIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">Hours</p>
                      <p className="mt-1 text-sm text-ivory/75">{business.hours}</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ivory/10 text-gold-soft">
                      <PhoneIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">Phone</p>
                      <a
                        href={business.phoneHref}
                        className="mt-1 block text-sm text-ivory/75 transition-colors hover:text-gold-soft"
                      >
                        {business.phoneDisplay}
                      </a>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={business.mapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-gold-soft"
                  >
                    Get directions
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href={business.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ivory/30 px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/10"
                  >
                    <WhatsappIcon className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>

                <p className="mt-5 flex items-center gap-2 text-xs text-ivory/60">
                  <HeartIcon className="h-3.5 w-3.5 text-gold-soft" />
                  LGBTQ+ friendly · Everyone welcome
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <PopularTimes />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
