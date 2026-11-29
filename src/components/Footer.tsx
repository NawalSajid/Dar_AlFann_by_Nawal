import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-ink text-background">
      <div className="islamic-edge relative opacity-70" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-3 sm:divide-x sm:divide-background/10">
        <div className="sm:pr-8">
          <p className="font-serif text-lg">
            Dar Al-Fann <span className="text-accent">by Nawal</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-background/60">
            Creating timeless calligraphy, paintings and sketches that
            bring beauty and meaning to your space.
          </p>
        </div>

        <div className="text-center sm:px-8">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">
            Follow Me
          </p>
          <div className="flex justify-center gap-3">
            <a
              href="https://instagram.com/dar_alfann_by_nawal"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/50 text-background/80 transition-colors hover:border-accent hover:text-accent"
            >
              <Icon name="instagram" className="h-4 w-4" />
            </a>
            <a
              href="mailto:nsqtr.123@gmail.com"
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/50 text-background/80 transition-colors hover:border-accent hover:text-accent"
            >
              <Icon name="mail" className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="sm:pl-8">
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-accent">
            Stay Connected
          </p>
          <p className="mb-4 text-sm text-background/60">
            Get updates on new artworks, offers and more.
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              required
              placeholder="Your email address"
              className="min-w-0 flex-1 border border-background/20 bg-background/5 px-4 py-2.5 text-sm text-background placeholder:text-background/40 outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="shrink-0 rounded-sm bg-accent px-5 py-2.5 text-xs uppercase tracking-wide text-ink transition-opacity hover:opacity-90"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="relative border-t border-background/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 py-6 text-center text-xs text-background/50 sm:flex-row sm:justify-between sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} Dar Al-Fann by Nawal. All
            rights reserved.
          </p>
          <p>Designed with passion ♥</p>
        </div>
      </div>
    </footer>
  );
}
