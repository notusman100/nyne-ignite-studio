// Central place to edit site copy, links and placeholder content.
export const CALENDLY_URL = "https://calendly.com/nyneincc/30min";
export const WHATSAPP_URL = "https://wa.me/923337833943";
export const WHATSAPP_DISPLAY = "+92 333 7833943";
export const INSTAGRAM_URL = "https://instagram.com/nyneincc";
export const EMAIL = "hello@nyneinc.com";

export const NAV_LINKS = [
  { label: "Home", to: "/" as const },
  { label: "Services", to: "/services" as const },
  { label: "Portfolio", to: "/portfolio" as const },
  { label: "Contact", to: "/contact" as const },
];

// EDITABLE: replace with real numbers.
export const STATS = [
  { value: "150+", label: "Projects Delivered" },
  { value: "12,000+", label: "Hours of Content Edited" },
  { value: "40+", label: "Agencies Partnered" },
  { value: "24h", label: "Average First Draft" },
];

// EDITABLE: swap in real client quotes.
export const TESTIMONIALS = [
  {
    quote: "[Client testimonial placeholder]",
    name: "Client name",
    role: "Founder, brand",
    type: "Brand",
  },
  {
    quote: "[Client testimonial placeholder]",
    name: "Client name",
    role: "Agency owner",
    type: "Agency",
  },
  {
    quote: "[Client testimonial placeholder]",
    name: "Client name",
    role: "Head of content",
    type: "Brand",
  },
  {
    quote: "[Client testimonial placeholder]",
    name: "Client name",
    role: "Creative director",
    type: "Agency",
  },
];

export const SERVICES = [
  {
    slug: "video-editing",
    title: "Video Editing",
    tag: "White-label ready",
    audience: "agency" as const,
    teaser:
      "Short-form, long-form and ad creative edited to a repeatable standard, at volume.",
    description:
      "A senior editing bench that plugs into your pipeline: shorts, reels, YouTube long-form, podcast repurposing, UGC ads and retention-focused storytelling. Consistent style guides, versioned revisions and predictable delivery windows.",
    included: [
      "Short-form (Reels, Shorts, TikTok) at volume",
      "Long-form YouTube edits with retention pacing",
      "Paid ad creative and hook variations",
      "Captions, sound design, motion accents",
      "Style guide setup and quality control passes",
    ],
    bestFor:
      "Agencies needing an invisible editing team, and brands publishing daily without an in-house editor.",
  },
  {
    slug: "design",
    title: "Design",
    tag: "Brand + agency",
    audience: "both" as const,
    teaser: "Thumbnails, brand systems, social kits and landing visuals that hold up.",
    description:
      "Design that makes the content work harder: thumbnail systems built for click-through, social templates your team can reuse, pitch and deck design, plus full brand kits when the identity needs a reset.",
    included: [
      "Thumbnail systems and A/B variants",
      "Social templates and carousel kits",
      "Brand identity, logo and guideline docs",
      "Pitch decks and sales collateral",
      "Landing page and web visuals",
    ],
    bestFor:
      "Brands building a recognisable look, and agencies white-labelling design overflow.",
  },
  {
    slug: "strategy",
    title: "Strategy",
    tag: "Direct engagements",
    audience: "brand" as const,
    teaser: "Content systems, positioning and calendars built around one growth goal.",
    description:
      "We map the offer, the audience and the platform mechanics into a content engine: hook libraries, series formats, publishing cadence and a reporting loop so the next month is informed by the last one.",
    included: [
      "Positioning and messaging clarity",
      "Channel and format strategy",
      "Hook libraries and series concepts",
      "Monthly calendar and cadence planning",
      "Performance reviews and iteration loops",
    ],
    bestFor:
      "Founders and brands who need direction, not just deliverables.",
  },
  {
    slug: "automation",
    title: "Automation",
    tag: "White-label ready",
    audience: "agency" as const,
    teaser: "Delivery pipelines, CRM flows and internal ops that remove the chaos.",
    description:
      "The unglamorous layer that keeps output stable: intake forms, asset routing, approval flows, CRM and lead follow-up, reporting dashboards and internal AI-assisted workflows for repetitive production tasks.",
    included: [
      "Client intake and onboarding pipelines",
      "Asset routing, storage and approval flows",
      "CRM and follow-up automations",
      "Reporting dashboards",
      "AI-assisted production workflows",
    ],
    bestFor:
      "Agencies scaling headcount-free, and teams whose delivery breaks at volume.",
  },
];

export const FAQS = [
  {
    q: "How does white-label editing work?",
    a: "You stay the agency of record. We work behind your brand, inside your naming conventions and folder structure, delivering files ready for your client-facing review. Your clients never see us; your capacity just goes up.",
  },
  {
    q: "What's your turnaround time?",
    a: "Short-form typically comes back within 24-48 hours of receiving footage. Long-form and campaign work runs on an agreed schedule set during onboarding, with rush lanes available for launches.",
  },
  {
    q: "What industries do you work with?",
    a: "Coaching and education, SaaS, e-commerce, fintech, health and fitness, agencies, and personal brands. If the content needs volume and a consistent standard, the process transfers.",
  },
  {
    q: "Do you work on retainer or per project?",
    a: "Both. Most agencies run monthly retainers with a set output volume; brands often start with a single project or campaign and move into a retainer once the format is proven.",
  },
  {
    q: "How much does it cost?",
    a: "Scope drives pricing, so we quote per engagement rather than list packages. Book a call and we'll put together a custom quote the same week.",
  },
  {
    q: "Can you plug into our existing tools?",
    a: "Yes. Slack, Notion, ClickUp, Frame.io, Drive, Dropbox — we adopt your stack rather than forcing ours, and we can automate the handoffs between them.",
  },
];

export const PORTFOLIO_CATEGORIES = ["All", "Video Editing", "Design", "Automation"] as const;

// EDITABLE: swap `videoUrl` in for a real embed (YouTube/Vimeo) or `image` for stills.
export type PortfolioItem = {
  title: string;
  category: "Video Editing" | "Design" | "Automation";
  clientType: string;
  delivered: string;
  result: string;
  caption: string;
  videoUrl?: string;
  featured?: boolean;
};

export const PORTFOLIO: PortfolioItem[] = [
  {
    title: "Short-form engine for a coaching brand",
    category: "Video Editing",
    clientType: "Brand — coaching",
    delivered: "60 short-form edits / month",
    result: "[Result placeholder]",
    caption: "[Portfolio piece caption]",
    featured: true,
  },
  {
    title: "White-label YouTube edits for a creative agency",
    category: "Video Editing",
    clientType: "Agency — white-label",
    delivered: "Long-form edits, agency-branded delivery",
    result: "[Result placeholder]",
    caption: "[Portfolio piece caption]",
    featured: true,
  },
  {
    title: "Thumbnail system rebuild",
    category: "Design",
    clientType: "Brand — creator business",
    delivered: "Thumbnail system + 40 variants",
    result: "[Result placeholder]",
    caption: "[Portfolio piece caption]",
    featured: true,
  },
  {
    title: "Delivery pipeline automation",
    category: "Automation",
    clientType: "Agency — 14 person team",
    delivered: "Intake, routing and approval automation",
    result: "[Result placeholder]",
    caption: "[Portfolio piece caption]",
  },
  {
    title: "Paid ad creative sprints",
    category: "Video Editing",
    clientType: "Brand — e-commerce",
    delivered: "Hook variations and UGC edits",
    result: "[Result placeholder]",
    caption: "[Portfolio piece caption]",
  },
  {
    title: "Brand identity + social kit",
    category: "Design",
    clientType: "Brand — SaaS",
    delivered: "Identity, guidelines, template kit",
    result: "[Result placeholder]",
    caption: "[Portfolio piece caption]",
  },
  {
    title: "CRM follow-up automation",
    category: "Automation",
    clientType: "Agency — outbound heavy",
    delivered: "CRM flows and reporting dashboard",
    result: "[Result placeholder]",
    caption: "[Portfolio piece caption]",
  },
  {
    title: "Podcast repurposing system",
    category: "Video Editing",
    clientType: "Brand — B2B founder",
    delivered: "1 episode → 12 assets weekly",
    result: "[Result placeholder]",
    caption: "[Portfolio piece caption]",
  },
  {
    title: "Deck and pitch design",
    category: "Design",
    clientType: "Agency — new business",
    delivered: "Pitch deck template system",
    result: "[Result placeholder]",
    caption: "[Portfolio piece caption]",
  },
];

// EDITABLE: 6 placeholder team cards — replace names, roles and photos.
export const TEAM = [
  { name: "Team member", role: "Creative Director", specialty: "Story and creative direction", initials: "01" },
  { name: "Team member", role: "Lead Video Editor", specialty: "Long-form and retention pacing", initials: "02" },
  { name: "Team member", role: "Short-Form Editor", specialty: "Reels, Shorts, TikTok volume", initials: "03" },
  { name: "Team member", role: "Graphic Designer", specialty: "Thumbnails and brand systems", initials: "04" },
  { name: "Team member", role: "Content Strategist", specialty: "Positioning and calendars", initials: "05" },
  { name: "Team member", role: "Automation Engineer", specialty: "Pipelines, CRM and ops", initials: "06" },
];

export const LEADERSHIP = [
  {
    name: "[CEO Name]",
    role: "Chief Executive Officer",
    bio: "[Short bio about the CEO's experience, vision, and role at Nyne Inc.]",
    initials: "CEO",
  },
  {
    name: "[Director Name]",
    role: "Director",
    bio: "[Short bio about the Director's expertise, leadership, and work at Nyne Inc.]",
    initials: "DIR",
  },
];
