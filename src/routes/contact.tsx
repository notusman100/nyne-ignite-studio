import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Instagram, Mail, MessageCircle, User } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/SectionHeading";
import { BookCallButton, WhatsAppButton } from "@/components/site/Actions";
import {
  CALENDLY_URL,
  EMAIL,
  INSTAGRAM_URL,
  LEADERSHIP,
  TEAM,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Nyne Inc — Book a Call or Message the Team" },
      {
        name: "description",
        content:
          "Book a call, message us on WhatsApp, or send a brief. Meet the Nyne Inc content production team and start a brand or white-label agency partnership.",
      },
      { property: "og:title", content: "Contact Nyne Inc" },
      {
        property: "og:description",
        content: "Book a call, message us on WhatsApp, or send your brief to the Nyne Inc team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <Section className="pt-36 lg:pt-44">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Let's talk about <span className="text-gradient">what's next</span>.
            </>
          }
          description="Three ways in: book a call, message us on WhatsApp, or send the brief below. We reply within one business day."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: CalendarDays,
              title: "Book a Call",
              body: "30 minutes to scope the work and answer questions.",
              href: CALENDLY_URL,
              cta: "Open Calendly",
            },
            {
              icon: MessageCircle,
              title: "WhatsApp",
              body: `Fastest route for quick questions — ${WHATSAPP_DISPLAY}.`,
              href: WHATSAPP_URL,
              cta: "Message us",
            },
            {
              icon: Mail,
              title: "Email",
              body: `Send briefs and footage links to ${EMAIL}.`,
              href: `mailto:${EMAIL}`,
              cta: "Write to us",
            },
          ].map((option, i) => (
            <Reveal key={option.title} delay={i * 100}>
              <a
                href={option.href}
                target={option.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="card-surface flex h-full flex-col rounded-3xl p-7"
              >
                <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-gradient">
                  <option.icon className="size-5 text-primary-foreground" />
                </span>
                <h2 className="mt-6 text-lg font-semibold">{option.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {option.body}
                </p>
                <span className="mt-6 text-sm text-lilac">{option.cta}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Send a brief"
              title="Tell us about the work."
              description="No pricing pages here — share the scope and we'll come back with a custom quote."
            />
            <Reveal delay={160} className="mt-9 flex flex-wrap gap-3">
              <BookCallButton />
              <WhatsAppButton />
            </Reveal>
            <Reveal delay={240} className="mt-9">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-lilac"
              >
                <Instagram className="size-4" /> Follow us on Instagram
              </a>
            </Reveal>
          </div>
          <ContactForm />
        </div>
      </Section>

      <Section className="overflow-hidden border-t border-border">
        <div className="pointer-events-none absolute -right-20 top-10 size-64 animate-ambient-drift rounded-full border border-accent/20 bg-primary/10 blur-2xl" />
        <SectionHeading
          eyebrow="The team"
          title="Leadership, backed by specialists."
          description="The people setting the direction, followed by the team delivering the work."
        />

        <div className="mt-14">
          <p className="eyebrow mb-5">Leadership</p>
          <div className="grid gap-5 lg:grid-cols-2">
            {LEADERSHIP.map((member, i) => (
              <Reveal key={member.role} delay={i * 100}>
                <article className="card-surface grid h-full gap-7 rounded-3xl p-7 sm:grid-cols-[7rem_1fr] sm:p-9">
                  <div className="relative flex aspect-square w-28 items-center justify-center overflow-hidden rounded-2xl border border-accent/30 bg-secondary">
                    <div className="glow-orb absolute inset-0 opacity-80" />
                    <User className="relative size-8 text-lilac" />
                    <span className="absolute bottom-2 right-2 text-[0.6rem] font-semibold text-lilac/70">
                      {member.initials}
                    </span>
                  </div>
                  <div className="self-center">
                    <h2 className="text-2xl font-semibold">{member.name}</h2>
                    <p className="mt-1 text-sm font-medium text-lilac">{member.role}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-12">
          <p className="eyebrow mb-5">The wider team</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member, i) => (
            <Reveal key={member.role} delay={(i % 3) * 100}>
              <article className="card-surface flex h-full flex-col items-start rounded-3xl p-7">
                <div className="relative flex size-16 items-center justify-center overflow-hidden rounded-2xl border border-border bg-secondary">
                  <div className="glow-orb absolute inset-0 opacity-70" />
                  <User className="relative size-6 text-lilac/80" />
                </div>
                <p className="mt-6 font-display text-lg font-semibold">{member.name}</p>
                <p className="mt-1 text-sm text-lilac">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {member.specialty}
                </p>
              </article>
            </Reveal>
          ))}
          </div>
        </div>
      </Section>
    </>
  );
}

function ContactForm() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    const form = event.currentTarget;
    // Placeholder submit — connect to email or a database when ready.
    setTimeout(() => {
      setSubmitting(false);
      form.reset();
      toast.success("Thanks — we'll be in touch within one business day.");
    }, 600);
  };

  const fieldClass =
    "mt-2 w-full rounded-2xl border border-input bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent";

  return (
    <Reveal delay={120} className="card-surface rounded-4xl p-8 sm:p-10">
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="text-muted-foreground">Name</span>
            <input required name="name" placeholder="Your name" className={fieldClass} />
          </label>
          <label className="block text-sm">
            <span className="text-muted-foreground">Email</span>
            <input
              required
              type="email"
              name="email"
              placeholder="you@company.com"
              className={fieldClass}
            />
          </label>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="text-muted-foreground">Company</span>
            <input name="company" placeholder="Company name" className={fieldClass} />
          </label>
          <label className="block text-sm">
            <span className="text-muted-foreground">Are you a Brand or Agency?</span>
            <select required name="audience" defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Select one
              </option>
              <option value="brand">Brand / Founder</option>
              <option value="agency">Agency (white-label)</option>
              <option value="other">Something else</option>
            </select>
          </label>
        </div>
        <label className="block text-sm">
          <span className="text-muted-foreground">Message</span>
          <textarea
            required
            name="message"
            rows={5}
            placeholder="What are you working on, and what's the deadline?"
            className={`${fieldClass} resize-none`}
          />
        </label>
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-brand-gradient px-6 py-3.5 font-display text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-brand disabled:opacity-60"
        >
          {submitting ? "Sending…" : "Get in Touch"}
        </button>
        <p className="text-xs text-muted-foreground/70">
          Prefer to talk live? Book a call or message us on WhatsApp instead.
        </p>
      </form>
    </Reveal>
  );
}
