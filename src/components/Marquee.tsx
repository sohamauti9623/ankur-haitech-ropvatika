import { LeafIcon } from "./icons";

const items = [
  "Chandan / Sandalwood",
  "White Jasmine",
  "Fruit Saplings",
  "Marigold",
  "Ornamental Greens",
  "Shade Trees",
  "Flowering Plants",
  "Avenue Trees",
  "Indoor Plants",
];

export default function Marquee() {
  const loop = [...items, ...items];
  return (
    <div className="border-y border-forest/10 bg-forest text-ivory">
      <div className="group relative flex overflow-hidden py-4">
        <div className="flex shrink-0 animate-[marquee_32s_linear_infinite] items-center gap-8 pr-8 group-hover:[animation-play-state:paused]">
          {loop.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-3 whitespace-nowrap text-sm font-medium uppercase tracking-[0.18em] text-ivory/85"
            >
              <LeafIcon className="h-4 w-4 text-gold-soft" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
