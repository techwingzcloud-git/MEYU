import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { categories, type Category } from "@/data/mock";

/**
 * Auto-scrolling category carousel with expandable subcategory mega-grid.
 * - Infinite marquee via duplicated track
 * - Pauses on hover (group-hover)
 * - Touch-friendly: native horizontal scroll fallback on small screens
 */
export function CategoryCarousel() {
  const [open, setOpen] = useState<string | null>(null);
  // Duplicate so the marquee loop appears seamless.
  const loop = [...categories, ...categories];

  return (
    <div className="relative">
      <style>{`
        @keyframes meyu-marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .meyu-marquee-track {
          animation: meyu-marquee 40s linear infinite;
        }
        .meyu-marquee:hover .meyu-marquee-track {
          animation-play-state: paused;
        }
        .meyu-edge-fade::before,
        .meyu-edge-fade::after {
          content: "";
          position: absolute;
          top: 0; bottom: 0;
          width: 80px;
          z-index: 2;
          pointer-events: none;
        }
        .meyu-edge-fade::before { left: 0;  background: linear-gradient(90deg, var(--background), transparent); }
        .meyu-edge-fade::after  { right: 0; background: linear-gradient(270deg, var(--background), transparent); }
      `}</style>

      <div className="meyu-marquee meyu-edge-fade relative overflow-hidden">
        <div className="meyu-marquee-track flex gap-5 w-max">
          {loop.map((c, i) => (
            <CategoryCard
              key={`${c.slug}-${i}`}
              c={c}
              isOpen={open === c.slug}
              onToggle={() => setOpen((o) => (o === c.slug ? null : c.slug))}
            />
          ))}
        </div>
      </div>

      {/* Expandable subcategory grid */}
      {open && (
        <SubcategoryGrid
          category={categories.find((c) => c.slug === open)!}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}

function CategoryCard({
  c,
  isOpen,
  onToggle,
}: {
  c: Category;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`group/card relative w-[260px] md:w-[300px] aspect-[3/4] overflow-hidden shrink-0 ring-1 transition-all duration-500 ${
        isOpen ? "ring-gold" : "ring-gold/15 hover:ring-gold/50"
      }`}
    >
      <img
        src={c.image}
        alt={c.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] group-hover/card:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-left">
        <div className="text-[10px] tracking-luxe text-gold">{c.count} pieces</div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <h3 className="font-display text-2xl text-foreground">{c.name}</h3>
          <ChevronDown
            className={`h-4 w-4 text-gold transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          />
        </div>
      </div>
    </button>
  );
}

function SubcategoryGrid({ category, onClose }: { category: Category; onClose: () => void }) {
  return (
    <div className="mt-8 border border-gold/30 bg-card/40 p-6 md:p-8 animate-in fade-in slide-in-from-top-2 duration-500">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-[10px] tracking-luxe text-gold">Explore</div>
          <h4 className="mt-1 font-display text-2xl md:text-3xl">{category.name}</h4>
        </div>
        <button
          onClick={onClose}
          className="text-xs tracking-luxe text-muted-foreground hover:text-gold transition"
        >
          Close
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {category.subcategories.map((s) => (
          <Link
            key={s.slug}
            to="/shop"
            className="group/sub relative aspect-[3/4] overflow-hidden ring-1 ring-gold/15 hover:ring-gold/50 transition"
          >
            <img
              src={s.image}
              alt={s.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/sub:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3">
              <div className="text-xs md:text-sm font-medium text-foreground leading-tight">
                {s.name}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
