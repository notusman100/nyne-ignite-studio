import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PlayCircle } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/SectionHeading";
import { BookCallButton, WhatsAppButton } from "@/components/site/Actions";
import { CtaSection } from "@/components/site/CtaSection";
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from "@/lib/site";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Client Work by Nyne Inc" },
      {
        name: "description",
        content:
          "Selected editing, design and automation work from Nyne Inc, with case-study notes on what was delivered for brands and white-label agency partners.",
      },
      { property: "og:title", content: "Portfolio — Nyne Inc" },
      {
        property: "og:description",
        content: "Editing, design and automation work delivered for brands and agencies.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [filter, setFilter] = useState<(typeof PORTFOLIO_CATEGORIES)[number]>("All");
  const items = useMemo(
    () => (filter === "All" ? PORTFOLIO : PORTFOLIO.filter((i) => i.category === filter)),
    [filter],
  );

  return (
    <>
      <Section className="pt-36 lg:pt-44">
        <SectionHeading
          eyebrow="Portfolio"
          title={
            <>
              The work, and what it <span className="text-gradient">moved</span>.
            </>
          }
          description="Video embeds, design mockups and automation builds. Swap any card's media and caption without touching the layout."
        />
        <Reveal delay={140} className="mt-10 flex flex-wrap gap-2">
          {PORTFOLIO_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`rounded-full border px-5 py-2.5 font-display text-sm transition-all duration-300 ${
                filter === category
                  ? "border-transparent bg-brand-gradient text-primary-foreground shadow-brand"
                  : "border-border text-muted-foreground hover:border-accent hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </Reveal>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 100}>
              <article className="card-surface flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="relative aspect-video overflow-hidden bg-secondary">
                  {item.videoUrl ? (
                    <iframe
                      src={item.videoUrl}
                      title={item.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="size-full"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <div className="glow-orb absolute inset-0 opacity-60" />
                      <PlayCircle className="relative size-10 text-lilac/80" />
                    </div>
                  )}
                  <span className="absolute left-3 top-3 rounded-full border border-border bg-background/75 px-3 py-1 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                    {item.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-base font-semibold leading-snug">{item.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.caption}
                  </p>
                  <dl className="mt-6 space-y-2.5 border-t border-border pt-5 text-xs text-muted-foreground">
                    <div className="flex gap-2">
                      <dt className="text-foreground/70">Client type</dt>
                      <dd>{item.clientType}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-foreground/70">Delivered</dt>
                      <dd>{item.delivered}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-foreground/70">Result</dt>
                      <dd>{item.result}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={160} className="mt-14 flex flex-wrap gap-3">
          <BookCallButton />
          <WhatsAppButton />
        </Reveal>
      </Section>

      <CtaSection
        eyebrow="Want work like this?"
        title="Tell us what you're shipping next."
        description="Send the brief or the raw footage folder — we'll come back with an approach and a custom quote."
      />
    </>
  );
}
