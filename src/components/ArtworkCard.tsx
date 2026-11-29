"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Artwork } from "@/data/artworks";

type Slide = { type: "image"; src: string } | { type: "video"; src: string };

export default function ArtworkCard({
  artwork,
  variant = "framed",
}: {
  artwork: Artwork;
  variant?: "framed" | "flat";
}) {
  const slides: Slide[] = [
    ...(artwork.images ?? []).map((src): Slide => ({ type: "image", src })),
    ...(artwork.video ? [{ type: "video", src: artwork.video } as Slide] : []),
  ];
  const [index, setIndex] = useState(0);
  const hasMultiple = slides.length > 1;
  const current = slides[index];

  function goTo(e: React.MouseEvent, next: number) {
    e.preventDefault();
    e.stopPropagation();
    setIndex((next + slides.length) % slides.length);
  }

  const media = (
    <div
      className={`relative overflow-hidden bg-ink/5 ${
        variant === "framed" ? "aspect-[4/5]" : "aspect-square"
      }`}
    >
      {current ? (
        current.type === "image" ? (
          <Image
            src={`/Dar_AlFann_by_Nawal/images/artworks/${current.src}`}
            alt={`${artwork.title}${hasMultiple ? ` — photo ${index + 1}` : ""}`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <video
            src={`/Dar_AlFann_by_Nawal/images/artworks/${current.src}`}
            controls
            playsInline
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-0 h-full w-full object-contain"
          />
        )
      ) : (
        <div
          className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${artwork.gradient}`}
        >
          <span className="font-serif text-sm tracking-widest text-white/70 uppercase">
            {artwork.category}
          </span>
        </div>
      )}

      {variant === "flat" && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
      )}
      {variant === "flat" && (
        <p className="font-serif pointer-events-none absolute bottom-3 left-3 text-background">
          {artwork.title}
        </p>
      )}

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={(e) => goTo(e, index - 1)}
            aria-label="Previous"
            className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 text-lg text-background transition-colors hover:bg-ink/80"
          >
            &#8249;
          </button>
          <button
            type="button"
            onClick={(e) => goTo(e, index + 1)}
            aria-label="Next"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 text-lg text-background transition-colors hover:bg-ink/80"
          >
            &#8250;
          </button>
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
            {slides.map((slide, i) => (
              <span
                key={slide.src}
                className={`h-1.5 w-1.5 rounded-full ${
                  i === index ? "bg-accent" : "bg-background/60"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );

  if (variant === "flat") {
    return (
      <Link
        href={`/gallery#${artworks.slug}`}
        className="group relative block"
      >
        {media}
      </Link>
    );
  }

  return (
    <Link href={`/gallery#${artworks.slug}`} className="group block">
      <div className="frame-corners border border-border bg-surface p-3 transition-colors group-hover:border-accent">
        {media}
      </div>
      <div className="mt-3">
        <h3 className="font-serif text-lg">{artworks.title}</h3>
        <p className="text-sm text-muted">{artworks.medium}</p>
      </div>
    </Link>
  );
}
