import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import OrnamentDivider from "@/components/OrnamentDivider";
import { artworks } from "@/data/artworks";

function find(slug: string) {
  return artworks.find((a) => a.slug === slug)!;
}

const creates = [
  {
    icon: "pen" as const,
    title: "Calligraphy",
    desc: "Elegant Arabic calligraphy.A Perfect for walls, gifts & keepsakes.",
  },
  {
    icon: "brush" as const,
    title: "Paintings",
    desc: "Acrylic, watercolor & mixed media paintings that bring beauty to your space.",
  },
  {
    icon: "pencil" as const,
    title: "Sketches",
    desc: "Realistic pencil sketches capturing emotions, moments & memories.",
  },
];

const badges = [
  { icon: "star" as const, title: "Handcrafted", desc: "Made with passion and precision" },
  { icon: "leaf" as const, title: "Custom Made", desc: "Personalized artworks just for you" },
  { icon: "gift" as const, title: "Perfect Gift", desc: "Meaningful gifts for every occasion" },
  { icon: "shield" as const, title: "Premium Quality", desc: "Fine materials & lasting beauty" },
];

export default function Home() {
  const featured = artworks.filter((a) => a.featured && a.images?.length);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[640px] items-center overflow-hidden bg-ink sm:min-h-[720px] lg:min-h-[800px]">
        <Image
          src="/Dar_AlFann_by_Nawal/images/stock/warm-wall.jpg"   
          alt=""
          fill
          sizes="100vw"
          className="object-cover transition-transform duration-[10s] scale-105 group-hover:scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/40" />
        <div className="relative mx-auto w-full max-w-7xl px-6 py-28 lg:py-36">
          <div className="max-w-2xl text-center text-background lg:text-left">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-accent/10 px-5 py-2 text-sm uppercase tracking-[0.3em] text-accent border border-accent/20">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse"></span>
              Handcrafted With Passion
            </span>
            <h1 className="font-serif text-6xl leading-tight sm:text-7xl lg:text-8xl">
              Where Art
              <br />
              <span className="text-accent">Meets Soul</span>
            </h1>
            <div className="mt-8 lg:mx-0 mx-auto">
              <OrnamentDivider align="left" />
            </div>
            <p className="mx-auto mt-8 max-w-lg text-xl text-background/80 leading-relaxed lg:mx-0">
              Timeless calligraphy, captivating paintings, and heartfelt sketches.
              <br className="hidden sm:block" />
              Handcrafted artworks that speak to the heart and transform your spaces.
            </p>
            <div className="mt-12 flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-10 py-4 text-base font-medium tracking-wide text-ink transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-accent/30"
              >
                Explore Gallery
                <Icon name="arrowRight" className="h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-background/30 px-10 py-4 text-base font-medium tracking-wide text-background transition-all duration-300 hover:bg-background hover:text-ink hover:border-background"
              >
                Commission Art
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* What I Create — light beige, keeps the dark band below from repeating */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-[1600px] px-10 text-center lg:px-20">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">
            What I Create
          </p>
          <OrnamentDivider />
          <h2 className="mt-1 font-serif text-3xl">Art That Inspires</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3 sm:divide-x sm:divide-foreground/10">
            {creates.map((item) => (
              <div key={item.title} className="px-6 lg:px-20">
                <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-accent">
                  <Icon name={item.icon} className="h-6 w-6" />
                </span>
                <h3 className="font-serif text-lg uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.desc}</p>
                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-wide text-accent hover:underline"
                >
                  Learn More
                  <Icon name="arrowRight" className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Art With Meaning */}
      <section className="grain-texture relative overflow-hidden bg-ink text-background">
        <div className="islamic-edge relative opacity-70" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center">
          <div className="relative z-10 mx-auto w-full max-w-sm rotate-1 lg:max-w-none">
            <div className="relative aspect-[4/3] overflow-hidden shadow-2xl">
              <Image
                src="/Dar_AlFann_by_Nawal/images/artworks/process-writing.jpg"
                alt="Nawal hand-lettering a piece of calligraphy"
                fill
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="relative z-10 text-center lg:text-left">
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-accent">
              About Dar Al Fann
            </p>
            <h2 className="font-serif text-3xl">Art With Meaning</h2>
            <span className="mx-auto mt-4 block h-px w-16 bg-accent lg:mx-0" />
            <p className="mt-6 text-background/70">
              Dar Al-Fann by Nawal is a space where creativity meets meaning.
              Every piece is thoughtfully designed to reflect emotion,
              spirituality, and timeless beauty.
            </p>
            <p className="font-script mt-4 text-3xl text-accent">Nawal</p>
          </div>
        </div>
        <div className="islamic-edge scale-y-[-1] opacity-70" />
      </section>

      {/* Featured Works */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-[1600px] px-10 text-center lg:px-20">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">
            Glimpse of My Work
          </p>
          <OrnamentDivider />
          <h2 className="mt-1 font-serif text-3xl">Featured Collections</h2>
          
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {/* Calligraphy Section */}
            <Link
              href="/gallery?category=Calligraphy"
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/5"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative aspect-square overflow-hidden rounded-xl bg-ink/5">
                <Image
                  src="/Dar_AlFann_by_Nawal/images/artworks/crescent-moon-2.jpeg"
                  alt="Calligraphy"
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-contain transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="relative mt-6">
                <span className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink text-accent">
                  <Icon name="pen" className="h-5 w-5" />
                </span>
                <h3 className="font-serif text-2xl uppercase tracking-wide">Calligraphy</h3>
                <p className="mt-3 text-muted leading-relaxed">Elegant Arabic calligraphy pieces that bring sacred words to life on canvas</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm text-accent-deep font-medium">
                  Explore Collection
                  <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>

            {/* Paintings Section */}
            <Link
              href="/gallery?category=Paintings"
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/5"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative aspect-square overflow-hidden rounded-xl bg-ink/5">
                <Image
                  src="/Dar_AlFann_by_Nawal/images/artworks/paintings.jpeg"
                  alt="Paintings"
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-contain transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="relative mt-6">
                <span className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink text-accent">
                  <Icon name="brush" className="h-5 w-5" />
                </span>
                <h3 className="font-serif text-2xl uppercase tracking-wide">Paintings</h3>
                <p className="mt-3 text-muted leading-relaxed">Original acrylic & mixed-media art that adds depth and beauty to any space</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm text-accent-deep font-medium">
                  Explore Collection
                  <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>

            {/* Sketches Section */}
            <Link
              href="/gallery?category=Sketches"
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/5"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative aspect-square overflow-hidden rounded-xl bg-ink/5">
                <Image
                  src="/Dar_AlFann_by_Nawal/images/artworks/sketch-portrait.jpeg"
                  alt="Sketches"
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-contain transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="relative mt-6">
                <span className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink text-accent">
                  <Icon name="pencil" className="h-5 w-5" />
                </span>
                <h3 className="font-serif text-2xl uppercase tracking-wide">Sketches</h3>
                <p className="mt-3 text-muted leading-relaxed">Realistic pencil sketches capturing emotions, moments & precious memories</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm text-accent-deep font-medium">
                  Explore Collection
                  <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>

          <Link
            href="/gallery"
            className="mt-10 inline-block rounded-sm bg-accent px-7 py-3 text-sm tracking-wide text-ink transition-opacity hover:opacity-90"
          >
            View Full Gallery
          </Link>
        </div>
      </section>

      {/* Trust badges */}
      <section className="border-t border-border bg-surface py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 sm:grid-cols-4">
          {badges.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <Icon name={item.icon} className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-muted">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}