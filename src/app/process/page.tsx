import Icon from "@/components/Icon";

export const metadata = {
  title: "Process | Dar Al-Fann by Nawal",
};

const steps = [
  {
    icon: "chat" as const,
    title: "Discuss",
    desc: "We discuss your ideas, preferences and requirements.",
  },
  {
    icon: "create" as const,
    title: "Create",
    desc: "I create a design and share it for your feedback.",
  },
  {
    icon: "refine" as const,
    title: "Refine",
    desc: "Revisions are made to perfect every detail.",
  },
  {
    icon: "deliver" as const,
    title: "Deliver",
    desc: "The final artwork is carefully packed and delivered to you.",
  },
];

export default function ProcessPage() {
  return (
    <div>
      <div className="mx-auto max-w-2xl px-6 pt-20 pb-14 text-center">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-accent">
          Process
        </p>
        <h1 className="font-serif text-4xl">My Creative Process</h1>
        <span className="mx-auto mt-4 block h-px w-16 bg-accent" />
      </div>

      <div className="mx-auto max-w-5xl px-6 pb-20">
        <div className="grid gap-10 sm:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.title} className="relative text-center">
              {i < steps.length - 1 && (
                <span className="absolute top-7 left-1/2 hidden h-px w-full border-t border-dashed border-border sm:block" />
              )}
              <span className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-accent">
                <Icon name={step.icon} className="h-6 w-6" />
              </span>
              <h2 className="font-serif text-lg uppercase tracking-wide">
                {step.title}
              </h2>
              <p className="mt-2 text-sm text-muted">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="pattern-heritage relative bg-surface">
        <div className="relative mx-auto max-w-2xl px-6 py-16 text-center">
          <p className="font-serif text-xl italic text-foreground sm:text-2xl">
            &ldquo;From vision to artwork, crafted with care at every
            step.&rdquo;
          </p>
        </div>
      </section>
    </div>
  );
}
