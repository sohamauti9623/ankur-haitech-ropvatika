import Image from "next/image";
import Reveal from "./Reveal";
import { gallery } from "@/lib/site";

export default function Gallery() {
  return (
    <section id="gallery" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald">
            Inside the nursery
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-forest text-balance sm:text-5xl">
            Acres of green, ready to take home
          </h2>
        </Reveal>

        <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-4 sm:auto-rows-[240px] lg:grid-cols-4">
          {gallery.map((img, i) => (
            <Reveal
              key={img.src}
              delay={(i % 4) * 80}
              className={`group relative overflow-hidden rounded-3xl shadow-soft ${
                img.tall ? "row-span-2" : ""
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/20" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
