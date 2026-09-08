# Nyne Inc: Elevated Presence

Build a multi-page, dark-themed website for Nyne Inc, a full-stack content and growth agency offering video editing, design, strategy, and automation services. The brand serves two distinct audiences: (1) brands/founders hiring directly, and (2) agencies wanting a white-label editing/creative team to expand without chaos. The site should feel corporate-premium, confident, and modern — think high-end SaaS/agency site, not a template-y freelancer portfolio.

Brand & Visual Style

Dark theme as the base (near-black background), with a purple/violet accent color and gradient treatments matching the existing Nyne Inc logo (a glossy purple sphere with "NYNE" wordmark)

Clean, bold sans-serif typography for headlines; a legible secondary font for body text

Bold, scroll-triggered animations throughout — fade-ins, slide-ins, parallax effects, subtle hover interactions on cards and buttons — should feel like a modern, high-production SaaS landing page

Generous whitespace/negative space despite the dark theme; avoid visual clutter

Use the uploaded logo and brand assets consistently across the header, footer, and favicon

Site Structure (4 core pages)

Home

Services

Portfolio

Contact

Page-by-Page Requirements

1. Home

Hero section with a strong headline (e.g. "From Idea to Empire — We Handle It All") and subheadline explaining the full-stack offering (editing, design, strategy, automation)

Immediately below the hero, a clear two-path split for the two audiences — either as two large interactive cards/tabs or a toggle:

"For Brands & Founders" → messaging about full-service content production, direct hiring

"For Agencies" → messaging about white-label editing teams, scaling without chaos, plugging into existing workflows

Each path should have its own headline, short pitch, and its own CTA button

Stats/numbers section (e.g. "X projects delivered," "X hours of content edited," "X agencies partnered with") — use placeholder numbers I can edit later

Testimonials/social proof carousel section — placeholder structure for real client testimonials

Services overview (short teaser cards linking to the full Services page)

Portfolio teaser (a few featured pieces linking to the full Portfolio page)

FAQ accordion section addressing common questions from both audience types (e.g. "How does white-label editing work?", "What's your turnaround time?", "What industries do you work with?")

Final CTA section before the footer with all contact/conversion options (see Conversion Actions below)

2. Services

Break down all four service lines clearly: Video Editing, Design, Strategy, Automation

Each service gets its own section with: description, what's included, and who it's best for (brand vs agency)

Include a subtle visual distinction or tag showing which services are most relevant to agencies (white-label) vs brands (direct)

3. Portfolio

Grid/gallery layout showcasing real client work (video embeds, before/after sliders, design mockups)

Filterable by category if possible (e.g. Video Editing / Design / Automation)

Each portfolio piece should have a short caption/case-study blurb (client type, what was delivered, result if available)

Structure this so real video embeds and images can be swapped in easily

4. Contact

Team section with a grid of team member cards (photo, name, role, specialty) — placeholder structure for 5-10 team members

Multiple conversion options clearly presented:

Book a call button linking to Calendly: https://calendly.com/nyneincc/30min

WhatsApp button/link to: +923337833943

Contact form with fields: Name, Email, Company, Are you a Brand or Agency? (dropdown), Message

No pricing numbers anywhere on the site — pricing sections should say "Contact us for a custom quote" instead of listing figures

Conversion Actions (repeat throughout site, not just Contact page)

Every major page/section should include at least one clear CTA using a mix of:

"Book a Call" (Calendly link)

"Message us on WhatsApp" (WhatsApp link)

"Get in Touch" (contact form)

Technical/UX Notes

Fully responsive, mobile-first design

Sticky/fixed navigation header with smooth-scroll or page transitions

Footer with logo, quick links to all 4 pages, social links (Instagram), and contact shortcuts

Fast-loading, optimized for real portfolio video embeds

Structure content sections so text (headlines, stats, testimonials, portfolio captions) is easy to edit/replace later without breaking layout

Content Placeholders to Include

Use "[Client testimonial placeholder]" text blocks in the testimonial section, styled and ready for real quotes

Use " 6 team member — different roles in content production" placeholder cards in the team section

Use "[Portfolio piece caption]" placeholders in the portfolio grid

Use realistic placeholder stats (e.g. "150+ Projects Delivered," "40+ Agencies Partnered") clearly marked as editable

The NYNE brand identity is built around a bold, energetic purple palette that conveys innovation, confidence, and a premium digital feel. The primary brand color, Royal Purple (#5B3FE0), anchors the identity and should be used for core UI elements, buttons, and key brand touchpoints. Electric Indigo (#6C4DFF) serves as a vibrant accent for gradients, hover states, and highlights, adding energy and depth without straying from the core hue. Deep Violet (#3B2A9E) provides a darker, grounded tone ideal for backgrounds, shadows, and dark mode applications, reinforcing the brand's sleek, modern aesthetic. Pure White (#FFFFFF) is reserved for the wordmark and primary text, ensuring maximum contrast and legibility against the purple gradient backdrop, while Soft Lilac White (#E8E4FF) is used sparingly for glows and soft highlights that give the logo its signature luminous, three-dimensional quality. Together, these colors create a cohesive, high-contrast visual system that feels both futuristic and approachable.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8966c4ac-7b71-4a4f-9b58-eae92082c3ab).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
