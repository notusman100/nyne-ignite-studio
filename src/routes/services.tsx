import { createFileRoute } from "@tanstack/react-router";
import { Check, Clapperboard, Compass, PenTool, Workflow } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/SectionHeading";
import { ActionRow, BookCallButton, WhatsAppButton } from "@/components/site/Actions";
import { CtaSection } from "@/components/site/CtaSection";
import { SERVICES } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Video Editing, Design, Strategy & Automation | Nyne Inc" },
      {
        name: "description",
        content:
          "Four service lines from Nyne Inc: video editing, design, strategy and automation — direct for brands, white-label for agencies.",
      },
      { property: "og:title", content: "Services — Nyne Inc" },
      {
        property: "og:description",
        content:
          "Video editing, design, strategy and automation. Direct for brands, white-label for agencies.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const icons = {
  "video-editing": Clapperboard,
  design: PenTool,
  strategy: Compass,
  automation: Workflow,
} as const;

const audienceLabel = {
  agency: "Best for agencies · white-label",
  brand: "Best for brands · direct",
  both: "Brands & agencies",
} as const;

function Services() {
  return (
    <>
      <Section className="pt-36 lg:pt-44">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Everything the content <span className="text-gradient">engine</span> needs.
            </>
          }
          description="Four service lines that run independently or as one pipeline. Scope drives the number — contact us for a custom quote, never a fixed package."
        />
        <Reveal delay={160} className="mt-10 flex flex-wrap gap-3">
          <BookCallButton />
          <WhatsAppButton />
        </Reveal>
      </Section>

      {SERVICES.map((service, i) => {
        const Icon = icons[service.slug as keyof typeof icons];
        return (
          <Section key={service.slug} id={service.slug} className="border-t border-border">
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-gradient">
                    <Icon className="size-5 text-primary-foreground" />
                  </span>
                  <span className="font-display text-sm text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
                <h2 className="mt-7 text-3xl font-semibold sm:text-4xl">{service.title}</h2>
                <span className="mt-5 inline-flex rounded-full border border-accent/50 bg-surface px-3.5 py-1.5 text-[0.65rem] uppercase tracking-widest text-lilac">
                  {audienceLabel[service.audience]}
                </span>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <div className="mt-8 rounded-3xl border border-border bg-surface p-6">
                  <p className="eyebrow">Who it's best for</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.bestFor}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={140} className="card-surface rounded-4xl p-8 sm:p-10">
                <p className="eyebrow">What's included</p>
                <ul className="mt-6 space-y-4">
                  {service.included.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-9 border-t border-border pt-7">
                  <p className="font-display text-sm">Investment</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Contact us for a custom quote.
                  </p>
                  <ActionRow className="mt-6" />
                </div>
              </Reveal>
            </div>
          </Section>
        );
      })}

      <CtaSection
        eyebrow="Scope it with us"
        title="Not sure which lines you need?"
        description="Bring us the goal and the current bottleneck. We'll map the service mix and send a custom quote — no published rates, no packages you don't need."
      />
    </>
  );
}
