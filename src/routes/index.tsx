import { lazy, Suspense, useState } from "react";
import { ClientOnly, createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Clapperboard,
  PenTool,
  Compass,
  Workflow,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal, Parallax } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/SectionHeading";
import { ActionRow, BookCallButton, WhatsAppButton, GetInTouchButton } from "@/components/site/Actions";
import { CtaSection } from "@/components/site/CtaSection";
import { FAQS, PORTFOLIO, SERVICES, STATS, TESTIMONIALS } from "@/lib/site";

const HeroScene3D = lazy(() => import("@/components/site/HeroScene3D"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nyne Inc — One Content & Growth Team" },
      {
        name: "description",
        content:
          "Full-stack content and growth: video editing, design, strategy and automation for brands hiring direct and agencies scaling white-label.",
      },
      { property: "og:title", content: "Nyne Inc — One Content & Growth Team" },
      {
        property: "og:description",
        content:
          "Video editing, design, strategy and automation — one senior team behind your content output.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const serviceIcons = {
  "video-editing": Clapperboard,
  design: PenTool,
  strategy: Compass,
  automation: Workflow,
} as const;

function Home() {
  return (
    <>
      <Hero />
      <TwoPaths />
      <Stats />
      <ServicesTeaser />
      <PortfolioTeaser />
      <Testimonials />
      <Faq />
      <CtaSection />
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[760px] overflow-hidden px-6 pt-36 pb-24 lg:min-h-[820px] lg:px-10 lg:pt-44 lg:pb-32">
      <Parallax strength={0.18} className="pointer-events-none absolute inset-y-16 right-[-16%] w-[80%] sm:right-[-8%] lg:right-0 lg:w-[58%]">
        <ClientOnly fallback={<div className="h-full w-full" />}>
          <Suspense fallback={null}>
            <HeroScene3D />
          </Suspense>
        </ClientOnly>
      </Parallax>
      <div className="pointer-events-none absolute left-[12%] top-44 size-28 animate-ambient-drift rounded-full border border-lilac/15 bg-primary/10 blur-xl" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-background to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">Full-stack content & growth</p>
          <h1 className="mt-6 text-[2.55rem] font-semibold leading-[0.98] sm:text-6xl lg:text-[4.5rem]">
            Stop Juggling Freelancers.<br />
            <span className="text-gradient">Start Working With a Team.</span>
          </h1>
        </Reveal>
        <Reveal delay={140} className="max-w-2xl">
          <p className="mt-7 text-lg leading-relaxed text-muted-foreground">
            One partner for editing, design, strategy, and automation — for brands and
            agencies alike.
          </p>
        </Reveal>
        <Reveal delay={260}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <BookCallButton />
            <WhatsAppButton />
          </div>
        </Reveal>
        <Reveal delay={380}>
          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-sm text-muted-foreground">
            {["Video Editing", "Design", "Strategy", "Automation"].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-accent" />
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const paths = [
  {
    key: "brands",
    label: "For Brands & Founders",
    headline: "Your entire content department, hired in one move.",
    pitch:
      "You bring the offer and the ideas; we run production end to end — strategy, editing, design and the automations that keep it shipping. No juggling five freelancers, no dropped weeks, one accountable team.",
    points: [
      "Full-service production from concept to publish",
      "Consistent look and pacing across every platform",
      "Strategy and reporting built into the retainer",
    ],
  },
  {
    key: "agencies",
    label: "For Agencies",
    headline: "A white-label creative bench that scales with you.",
    pitch:
      "We work behind your brand, inside your workflows and naming conventions. Take on more retainers without hiring, and hand off the production load to a team your clients never see.",
    points: [
      "Fully white-label delivery under your brand",
      "Plugs into Slack, Notion, ClickUp, Frame.io, Drive",
      "Predictable turnaround at volume, no headcount risk",
    ],
  },
] as const;

function TwoPaths() {
  const [active, setActive] = useState<"brands" | "agencies">("brands");
  const current = paths.find((p) => p.key === active) ?? paths[0];

  return (
    <Section>
      <SectionHeading
        eyebrow="Two ways to work with us"
        title="Pick your path."
        description="The work is the same standard either way — how it's packaged and who it's branded for is what changes."
      />

      <Reveal className="mt-12 grid gap-4 md:grid-cols-2">
        {paths.map((p) => (
          <button
            key={p.key}
            type="button"
            onClick={() => setActive(p.key)}
            className={`card-surface rounded-3xl p-7 text-left ${
              active === p.key ? "border-accent/60 shadow-brand" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-display text-lg font-semibold sm:text-xl">{p.label}</span>
              <span
                className={`size-2.5 rounded-full transition-colors ${
                  active === p.key ? "bg-accent" : "bg-border"
                }`}
              />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {p.key === "brands"
                ? "Hire us directly as your content team."
                : "Add a white-label creative team to your agency."}
            </p>
          </button>
        ))}
      </Reveal>

      <Reveal key={current.key} className="mt-6 rounded-4xl border border-border bg-surface-strong p-8 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow">{current.label}</p>
            <h3 className="mt-4 text-2xl font-semibold leading-tight sm:text-3xl">
              {current.headline}
            </h3>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              {current.pitch}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookCallButton />
              <GetInTouchButton
                label={current.key === "brands" ? "Start a project" : "Partner with us"}
              />
            </div>
          </div>
          <ul className="space-y-4 border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {current.points.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}

function Stats() {
  return (
    <Section className="border-y border-border">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 90}>
            <p className="font-display text-4xl font-bold text-gradient sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{stat.label}</p>
          </Reveal>
        ))}
      </div>
      <Reveal delay={400}>
        <p className="mt-10 text-xs text-muted-foreground/70">
          Placeholder figures — editable at any time.
        </p>
      </Reveal>
    </Section>
  );
}

function ServicesTeaser() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Services"
        title="Four service lines, one delivery standard."
        description="Take one, take all four. Most partnerships start with editing and grow into the rest."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {SERVICES.map((service, i) => {
          const Icon = serviceIcons[service.slug as keyof typeof serviceIcons];
          return (
            <Reveal key={service.slug} delay={i * 90}>
              <Link
                to="/services"
                hash={service.slug}
                className="card-surface flex h-full flex-col rounded-3xl p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-gradient">
                    <Icon className="size-5 text-primary-foreground" />
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                    {service.tag}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.teaser}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-lilac">
                  Explore <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
      <Reveal delay={200} className="mt-10">
        <GetInTouchButton label="Get in Touch" />
      </Reveal>
    </Section>
  );
}

function PortfolioTeaser() {
  const featured = PORTFOLIO.filter((item) => item.featured).slice(0, 3);
  return (
    <Section className="border-t border-border">
      <SectionHeading
        eyebrow="Selected work"
        title="Work that carried real volume."
        description="A slice of recent delivery across editing, design and automation."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {featured.map((item, i) => (
          <Reveal key={item.title} delay={i * 110}>
            <Link to="/portfolio" className="card-surface block h-full overflow-hidden rounded-3xl">
              <div className="relative aspect-video overflow-hidden bg-secondary">
                <div className="glow-orb absolute inset-0 opacity-60" />
                <span className="absolute bottom-3 left-3 rounded-full border border-border bg-background/70 px-3 py-1 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                  {item.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-base font-semibold leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.caption}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <Reveal delay={220} className="mt-10">
        <Link
          to="/portfolio"
          className="group inline-flex items-center gap-2 font-display text-sm text-lilac"
        >
          View full portfolio
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </Reveal>
    </Section>
  );
}

function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const go = (dir: number) => setIndex((i) => (i + dir + total) % total);

  return (
    <Section className="border-t border-border">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Social proof"
          title="What partners say."
          description="Real quotes drop straight into these cards."
          className="max-w-xl"
        />
        <Reveal className="flex gap-2">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className="rounded-full border border-border p-3 text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className="rounded-full border border-border p-3 text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
          >
            <ChevronRight className="size-4" />
          </button>
        </Reveal>
      </div>

      <Reveal className="mt-12 overflow-hidden rounded-4xl border border-border bg-surface-strong">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {TESTIMONIALS.map((t, i) => (
            <figure key={i} className="w-full shrink-0 p-9 sm:p-14">
              <Quote className="size-8 text-accent" />
              <blockquote className="mt-6 font-display text-xl leading-snug sm:text-3xl">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 text-sm text-muted-foreground">
                <span className="text-foreground">{t.name}</span> — {t.role}
                <span className="ml-3 rounded-full border border-border px-2.5 py-0.5 text-[0.65rem] uppercase tracking-widest">
                  {t.type}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
      <div className="mt-6 flex gap-2">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to testimonial ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-8 bg-accent" : "w-4 bg-border"
            }`}
          />
        ))}
      </div>
    </Section>
  );
}

function Faq() {
  return (
    <Section className="border-t border-border">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions from both sides of the table."
          description="Brand-side and agency-side, answered up front."
        />
        <Reveal>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left font-display text-base hover:text-lilac hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <ActionRow className="mt-10" />
        </Reveal>
      </div>
    </Section>
  );
}
