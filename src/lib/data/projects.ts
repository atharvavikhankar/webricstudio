export const projects = [
  {
    slug: "saas-landing-page",
    category: "SaaS Landing Page",
    title: "Productivity SaaS Launch Page",
    outcome: "Helped the founder launch their product in under 2 weeks with a conversion-optimized marketing site.",
    description:
      "Built a fully custom Next.js site with animated feature sections, pricing table, and waitlist capture. Site went live in 10 days — 400+ waitlist signups in the first week.",
    problem: "Needed a polished marketing page fast, before their Product Hunt launch.",
    solution:
      "Built a fully custom Next.js site with animated feature sections, pricing table, and waitlist capture.",
    result: "Site went live in 10 days. 400+ waitlist signups in the first week.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Resend", "Vercel"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    color: "#F0F4FF",
  },
  {
    slug: "law-firm-redesign",
    category: "Website Redesign",
    title: "Law Firm Website Redesign",
    outcome: "Modernized a 2018 WordPress site into a fast, mobile-first Next.js website with 95+ Lighthouse score.",
    description:
      "Full custom Next.js rebuild with Tailwind CSS, optimized images, contact form, and Google Maps integration. Doubled mobile traffic in 60 days.",
    problem: "Old site had <40 mobile score, no clear CTA, outdated design.",
    solution:
      "Full custom Next.js rebuild with Tailwind CSS, optimized images, contact form, and Google Maps integration.",
    result: "95+ Lighthouse score, doubled mobile traffic in 60 days.",
    stack: ["Next.js", "Tailwind CSS", "Contentlayer", "Vercel"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    color: "#F0FFF4",
  },
  {
    slug: "logistics-dashboard",
    category: "Dashboard Development",
    title: "Logistics Operations Dashboard",
    outcome: "Built a real-time internal dashboard replacing 3 separate spreadsheets for an ops team.",
    description:
      "Custom React dashboard with live data via Supabase Realtime, role-based auth, and exportable reports. Reduced data entry errors by ~70%.",
    problem: "Ops team was managing inventory and deliveries across 3 spreadsheets, causing errors and delays.",
    solution:
      "Custom React dashboard with live data via Supabase Realtime, role-based auth, and exportable reports.",
    result: "Reduced data entry errors by ~70%. Ops team adopted the tool immediately.",
    stack: ["React", "Supabase", "Recharts", "Tailwind CSS", "TypeScript"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    color: "#FFF8F0",
  },
  {
    slug: "invoice-generator",
    category: "Web Application",
    title: "Invoice Generator for Freelancers",
    outcome: "A free tool used by 200+ freelancers to generate professional invoices without design software.",
    description:
      "Clean, minimal invoice builder with real-time PDF generation, custom branding, and no design software required.",
    problem: "Freelancers needed a fast way to create professional invoices without Figma or Photoshop.",
    solution: "Built an intuitive form-based invoice builder with instant PDF export via jsPDF.",
    result: "Used by 200+ freelancers. Gained organic traction from Indie Hackers community.",
    stack: ["Next.js", "Tailwind CSS", "jsPDF", "Vercel"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    color: "#FFF0F8",
  },
];

export type Project = (typeof projects)[0];
