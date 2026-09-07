import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { CALENDLY_URL, WHATSAPP_URL } from "@/lib/site";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-medium tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function BookCallButton({ className }: { className?: string }) {
  return (
    <a
      href={CALENDLY_URL}
      target="_blank"
      rel="noreferrer"
      className={cn(
        base,
        "bg-brand-gradient text-primary-foreground hover:shadow-brand hover:-translate-y-0.5",
        className,
      )}
    >
      <CalendarDays className="size-4" />
      Book a Call
    </a>
  );
}

export function WhatsAppButton({ className }: { className?: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className={cn(
        base,
        "border border-border bg-surface text-foreground hover:-translate-y-0.5 hover:border-accent hover:text-lilac",
        className,
      )}
    >
      <MessageCircle className="size-4" />
      Message us on WhatsApp
    </a>
  );
}

export function GetInTouchButton({ className, label = "Get in Touch" }: { className?: string; label?: string }) {
  return (
    <Link
      to="/contact"
      className={cn(
        base,
        "border border-border bg-transparent text-muted-foreground hover:-translate-y-0.5 hover:border-accent hover:text-foreground",
        className,
      )}
    >
      {label}
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export function ActionRow({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <BookCallButton />
      <WhatsAppButton />
      <GetInTouchButton />
    </div>
  );
}
