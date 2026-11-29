import Link from "next/link";
import GalleryGrid from "@/components/GalleryGrid";
import { artworks } from "@/data/artworks";

export const metadata = {
  title: "Gallery | Dar Al-Fann by Nawal",
};

export default function GalleryPage() {
  return (
    <div>
      <div className="mx-auto max-w-2xl px-6 pt-20 pb-14 text-center">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-accent">
          Gallery
        </p>
        <h1 className="font-serif text-4xl">A Glimpse of My Work</h1>
        <span className="mx-auto mt-4 block h-px w-16 bg-accent" />
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-24">
        <GalleryGrid artworks={artworks} />
      </div>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 px-6 py-14 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-serif text-2xl">Have a vision in mind?</h2>
            <p className="mt-1 text-muted">
              Let&rsquo;s create something beautiful together.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-sm bg-ink px-7 py-3 text-sm tracking-wide text-background transition-opacity hover:opacity-90"
          >
            Order Custom Artwork
          </Link>
        </div>
      </section>
    </div>
  );
}
