import { ActionRow } from "./Actions";
import { Reveal } from "./Reveal";

export function CtaSection({
  title = "Let's build the content engine.",
  description = "Tell us where the bottleneck is — production volume, creative direction, or delivery chaos — and we'll scope it. No packages, no published rates: contact us for a custom quote.",
  eyebrow = "Next step",
}: {
  title?: string;
  description?: string;
  eyebrow?: string;
}) {
  return (
    <section className="relative px-6 pb-28 lg:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="relative overflow-hidden rounded-4xl border border-border bg-surface-strong px-8 py-16 text-center sm:px-14 sm:py-20">
          <div className="glow-orb pointer-events-none absolute -top-32 left-1/2 size-[420px] -translate-x-1/2 opacity-70" />
          <div className="relative">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold leading-[1.1] sm:text-4xl md:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
            <ActionRow className="mt-9 justify-center" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
