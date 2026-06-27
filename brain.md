# Webric Studio - Project Brain

## 1. Project Overview
- **Name**: Webric Studio
- **Type**: Freelance Developer Portfolio
- **Goal**: Convert professional visitors (Startup Founders, Local Business Owners) into paying clients.
- **Vibe/Tone**: Calm competence, clean, modern, trustworthy, high-end SaaS feel.

## 2. Tech Stack
- Framework: Next.js 14 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Components: shadcn/ui
- Animation: Framer Motion (subtle scroll reveals only)
- Icons: Lucide React
- Deployment: Vercel

## 3. Design System
- **Spacing**: 8px base grid (`sm: 8px, md: 16px, lg: 24px, 5xl: 128px`).
- **Typography**: Inter (Primary/Headings/Body), Geist Mono (Tech Badges/Code).
- **Colors**:
  - Background: Off-white `#FAFAFA`
  - Surface/Cards: White `#FFFFFF`
  - Primary Text: Near black `#111827`
  - Secondary Text: Medium gray `#6B7280`
  - Border: Light gray `#E5E7EB`
  - Accent: Near black `#18181B` (Zinc neutral palette)
- **UI Elements**: Light-first mode. Minimalistic. 12px border radius for cards, 8px for buttons. Barely-there shadows `box-shadow: 0 1px 3px rgba(0,0,0,0.06)`. No heavy gradients or glassmorphism.
- **Animations**: Subtle fade-in/up on scroll (400-600ms ease-out). Card hover lift (-2px y-axis).

## 4. Single-Page Architecture (Scroll Order)
1. **Navbar**: Sticky, transparent to frosted white, Logo left, links center, 'Let's Talk' CTA right.
2. **Hero**: Left-aligned, Badge -> H1 -> Subheadline -> 2 CTAs -> Trust microcopy.
3. **Trust Indicators**: Gray band with stats (e.g., "5+ Projects Delivered", "< 48hr Response").
4. **Services**: 3-column grid, Outcome-focused (e.g., "Startup Landing Pages", "Business Websites").
5. **Work (Projects)**: 3-4 curated projects, Browser-frame mockups, Outcome-first description.
6. **Process**: 4-step horizontal flow (Discovery -> Plan -> Build -> Launch).
7. **About**: Business-focused bio + skills tags. No "student/beginner" language.
8. **Testimonials**: Social proof or placeholder outline.
9. **Contact CTA**: Ready to build something? Minimal form (Name, Email, Message) + direct email link.
10. **Footer**: Minimal, Name + tagline + copyright.

## 5. Implementation Roadmap Status
- [x] **Phase 1: Foundation** (Next.js, Tailwind, shadcn/ui, base config).
- [x] **Phase 2: Core Sections** (Hero, TrustIndicators, Services, Projects, Process, About, Testimonials, ContactCTA, Footer).
- [ ] **Phase 3: Polish & Case Studies** (Framer Motion animations, separate project pages /work/[slug], mobile nav, real photos).
- [ ] **Phase 4: Performance & SEO** (Lighthouse 95+, Metadata, OG image, sitemap).
- [ ] **Phase 5: Launch**.

## 6. Current Context & Active Task
- **Current State**: Phase 2 COMPLETE. All 10 sections built and rendering at localhost:3000. 
- **Known issues to polish**: Large scroll gaps between sections (scroll-triggered animations are expected to appear once in browser), service icons all verified present.
- **Files Created**:
  - src/app/layout.tsx — root layout + SEO metadata
  - src/app/page.tsx — homepage (all sections assembled)
  - src/app/globals.css — design tokens, Inter font
  - src/lib/data/projects.ts — 4 project data entries
  - src/lib/data/services.ts — 6 service data entries  
  - src/components/layout/Navbar.tsx — sticky nav + mobile drawer
  - src/components/layout/Footer.tsx — dark footer
  - src/components/shared/ — FadeIn, Container, SectionLabel, SectionHeading, TechBadge
  - src/components/sections/ — Hero, TrustIndicators, Services, Projects, Process, About, Testimonials, ContactCTA
- **Next Up**: Phase 3 — Add /work/[slug] project case study pages, refine animations.
