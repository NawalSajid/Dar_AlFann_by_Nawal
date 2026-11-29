"use client";

import { useState } from "react";
import ArtworkCard from "./ArtworkCard";
import type { Artwork } from "@/data/artworks";

const categories = ["All", "Calligraphy", "Paintings", "Sketches"] as const;

export default function GalleryGrid({ artworks }: { artworks: Artwork[] }) {
  const [active, setActive] = useState<(typeof categories)[number]>("All");

  const items = artworks.filter(
    (a) => active === "All" || a.category === active,
  );

  return (
    <div>
      <div className="mb-14 flex flex-wrap justify-center gap-4">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`rounded-full px-8 py-3 text-sm uppercase tracking-wide transition-all duration-300 ${
              active === cat
                ? "bg-ink text-background shadow-lg shadow-ink/20 scale-105"
                : "border-2 border-border text-muted hover:border-accent hover:text-accent-deep hover:bg-accent/5"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((artwork) => (
          <div key={artwork.slug} id={artwork.slug} className="group">
            <ArtworkCard artwork={artwork} variant="flat" />
          </div>
        ))}
      </div>
    </div>
  );
}