import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { artworks } from "@/data/artworks";

export const metadata = {
  title: "Services | Dar Al-Fann by Nawal", 
};

function firstImage(slug: string) {
  return artworks.find((a) => a.slug === slug)?.images?.[0];
}

const services = [
  {
    icon: "pen" as const,
    title: "Calligraphy",
    desc: "Custom Arabic calligraphy for frames, canvases, weddings, gifts and more.",
    image: "crescent-moon-1.jpeg",
    gradient: "from-[#2f3a2c] via-[#4a5642] to-[#c9a24b]",
  },
  {
    icon: "brush" as const,
    title: "Paintings",
    desc: "Original acrylic and mixed-media paintings on canvas and paper.",
    image: firstImage("paintings"),
    gradient: "from-[#3d1220] via-[#6b1f30] to-[#c9a24b]",
  },
  {
    icon: "pencil" as const,
    title: "Sketches",
    desc: "Realistic pencil sketches of portraits, landmarks, still life and custom requests.",
    image: firstImage("quiet-grace"),
    gradient: "from-[#3a3a38] via-[#7a7a72] to-[#d8d4c8]",
  },
];

const trust = [
  { icon: "custom" as const, title: "Custom Orders", desc: "Made just for you" },
  { icon: "package" as const, title: "Careful Packaging", desc: "Carefully packed & protected" },
  { icon: "shield" as const, title: "Safe Handling", desc: "Handled with care, start to finish" },
];

export default function ServicesPage() {
  return (
    <div>
      <div className="mx-auto max-w-2xl px-6 pt-20 pb-14 text-center">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-accent">
          Services
        </p>
        <h1 className="font-serif text-4xl">What I Offer</h1>
        <span className="mx-auto mt-4 block h-px w-16 bg-accent" />
      </div>

      <div className="mx-auto max-w-6xl grid gap-10 px-6 pb-20 sm:grid-cols-3">
        {services.map((service) => (
          <Link
            key={service.title}
            href="/gallery"
            className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-accent/5"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative aspect-square overflow-hidden rounded-xl bg-ink/5">
              {service.image ? (
                <Image
                  src={`/Dar_AlFann_by_Nawal/images/artworks/${service.image}`}
                  alt={service.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-contain transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div
                  className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${service.gradient}`}
                >
                  <span className="font-serif text-sm tracking-widest text-white/70 uppercase">
                    {service.title}
                  </span>
                </div>
              )}
            </div>
            <div className="relative mt-6">
              <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-accent">
                <Icon name={service.icon} className="h-6 w-6" />
              </span>
              <h2 className="font-serif text-2xl uppercase tracking-wide">
                {service.title}
              </h2>
              <p className="mt-3 text-muted leading-relaxed">{service.desc}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm text-accent-deep font-medium">
                Explore Collection
                <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <section className="border-t border-border bg-ink text-background">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 px-6 py-12 sm:grid-cols-3">
          {trust.map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <Icon name={item.icon} className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-background/60">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}