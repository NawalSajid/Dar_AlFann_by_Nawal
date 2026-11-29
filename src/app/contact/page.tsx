import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";

export const metadata = {
  title: "Contact | Dar Al-Fann by Nawal",
};

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="floral-corner pointer-events-none absolute right-0 bottom-0 h-60 w-60 -scale-x-100 opacity-60" />
      <div className="relative mx-auto max-w-2xl px-6 pt-20 pb-10 text-center">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-accent">
          Contact
        </p>
        <h1 className="font-serif text-4xl leading-tight">
          Let&rsquo;s Create Something
          <br />
          Beautiful Together
        </h1>
        <span className="mx-auto mt-4 block h-px w-16 bg-accent" />
      </div>

      <div className="relative mx-auto grid max-w-5xl gap-12 px-6 pb-24 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-background">
              <Icon name="mail" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">Email</p>
              <a
                href="mailto:nsqtr.123@gmail.com"
                className="text-accent-deep hover:underline"
              >
                nsqtr.123@gmail.com
              </a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-background">
              <Icon name="instagram" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">
                Instagram
              </p>
              <a
                href="https://instagram.com/dar_alfann_by_nawal"
                className="text-accent-deep hover:underline"
              >
                @dar_alfann_by_nawal
              </a>
            </div>
          </div>
          <p className="pt-2 text-sm text-muted">
            Online ordering and secure checkout are coming soon — for now,
            please reach out directly to purchase a piece.
          </p>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
