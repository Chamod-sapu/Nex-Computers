import { brands } from "../../data/mockData";

export default function BrandsSection() {
  // Duplicate for seamless loop
  const allBrands = [...brands, ...brands];

  return (
    <section className="py-16 overflow-hidden bg-surface-container-lowest border-y border-outline-variant/10">
      <p className="text-center text-[10px] font-headline uppercase tracking-[0.4em] text-on-surface-variant/40 mb-8">
        Trusted Brands
      </p>

      {/* Row 1 — left to right */}
      <div className="relative mb-5 overflow-hidden">
        <div className="flex gap-0 animate-marquee hover:[animation-play-state:paused]">
          {allBrands.map((brand, i) => (
            <span
              key={`r1-${brand}-${i}`}
              className="font-headline text-2xl md:text-3xl font-black text-on-surface-variant/20 tracking-tighter uppercase px-8 flex-shrink-0 hover:text-primary/50 transition-colors cursor-default"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Row 2 — right to left (reversed) */}
      <div className="relative overflow-hidden">
        <div
          className="flex gap-0 hover:[animation-play-state:paused]"
          style={{
            display: "flex",
            width: "max-content",
            animation: "marquee 25s linear infinite reverse",
          }}
        >
          {allBrands.map((brand, i) => (
            <span
              key={`r2-${brand}-${i}`}
              className="font-headline text-xl md:text-2xl font-black text-on-surface-variant/10 tracking-tighter uppercase px-8 flex-shrink-0 hover:text-secondary/30 transition-colors cursor-default"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
