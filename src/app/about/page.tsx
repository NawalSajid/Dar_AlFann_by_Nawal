import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";

export const metadata = {
  title: "About | Dar Al-Fann by Nawal",
};

const stats = [
  { icon: "heart" as const, title: "Passion", desc: "Every piece is made with love" },
  { icon: "sparkle" as const, title: "Originality", desc: "Unique designs, personally crafted" },
  { icon: "target" as const, title: "Meaningful", desc: "Art that connects with your soul" },
  { icon: "gem" as const, title: "Quality", desc: "Finest materials & attention to detail" },
];

export default function AboutPage() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch">
          <div className="text-center lg:text-left">
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-accent">
              About Me
            </p>
            <h1 className="font-serif text-4xl leading-tight">
              The Artist Behind
              <br />
              Dar Al-Fann
            </h1>
            <span className="mx-auto mt-4 block h-px w-16 bg-accent lg:mx-0" />
            <div className="mx-auto mt-6 space-y-4 text-muted lg:mx-0">
              <p>
                I&rsquo;m Nawal, a software engineer by profession and an
                artist by passion. My professional life revolves around
                technology, problem solving, and building digital
                experiences, while art has always been my way of slowing
                down, expressing myself, and creating something with my
                hands.
              </p>
              <p>
                My journey with art began from a simple love for creativity.
                Over time, calligraphy, painting, and sketching became more
                than hobbies for me — they became a way to turn ideas,
                emotions, and inspiration into something tangible and
                meaningful.
              </p>
              <p>
                That passion led me to create Dar Al-Fann, meaning
                &ldquo;the house of art.&rdquo; I wanted a space where my two
                worlds could come together: the precision and patience I
                developed through engineering influence how I approach my
                artwork, while creativity lets me look beyond structure and
                explore new ideas.
              </p>
              <p>
                I create each piece with patience, attention to detail, and
                a personal touch — from elegant calligraphy to paintings and
                detailed sketches, my goal is artwork that feels beautiful,
                personal, and timeless.
              </p>
              <p className="font-serif text-lg text-foreground italic">
                For me, Dar Al-Fann is more than a collection of artwork. It
                is a reflection of the belief that creativity can exist
                alongside technology, and that there is always room in a
                structured world for something made by hand and from the
                heart.
              </p>
            </div>
            <p className="font-script mt-4 text-3xl text-accent-deep">
              Nawal
            </p>
            <Link
              href="/gallery"
              className="mt-6 inline-block rounded-sm bg-ink px-7 py-3 text-sm tracking-wide text-background transition-opacity hover:opacity-90"
            >
              Know More
            </Link>
          </div>

          <div className="mx-auto flex w-full max-w-sm lg:max-w-none">
            <div className="gold-frame flex w-full">
              <div className="gold-frame-inner w-full">
                <div className="relative h-full min-h-[420px] w-full overflow-hidden bg-background">
                  <Image
                    src="/Dar_AlFann_by_Nawal/images/artworks/nawal-portrait.jpeg"
                    alt="Nawal"
                    fill
                    sizes="(min-width: 1024px) 40vw, 80vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-8 border-t border-border pt-12 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.title} className="text-center">
              <Icon
                name={stat.icon}
                className="mx-auto mb-3 h-7 w-7 text-accent"
              />
              <p className="text-sm font-medium uppercase tracking-wide">
                {stat.title}
              </p>
              <p className="mt-1 text-xs text-muted">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="pattern-heritage relative bg-ink text-background">
        <div className="islamic-edge opacity-70" />
        <div className="relative mx-auto max-w-2xl px-6 py-20 text-center">
          <p className="font-serif text-2xl leading-relaxed sm:text-3xl">
            &ldquo;Art is not what you see, but what you make others
            feel.&rdquo;
          </p>
        </div>
        <div className="islamic-edge scale-y-[-1] opacity-70" />
      </section>
    </div>
  );
}
