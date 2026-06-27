export const services = [
  {
    iconName: "Zap",
    title: "Startup Landing Pages",
    description:
      "Launch with confidence. High-converting marketing sites for early-stage startups — designed to capture leads, showcase your product, and hold up under scrutiny.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    price: "Starting from $800",
  },
  {
    iconName: "Globe",
    title: "Business Websites",
    description:
      "Your website is your first impression. Modern, mobile-first business sites that load fast, rank well, and convert visitors into customers.",
    stack: ["Next.js", "Tailwind CSS"],
    price: "Starting from $600",
  },
  {
    iconName: "Code2",
    title: "React Frontend Development",
    description:
      "Pixel-perfect React interfaces for web apps and products. Component-based architecture, TypeScript, accessible, and built to scale.",
    stack: ["React", "TypeScript", "shadcn/ui"],
    price: "Starting from $1,200",
  },
  {
    iconName: "LayoutDashboard",
    title: "Dashboard Development",
    description:
      "Replace your spreadsheets with a custom React dashboard. Data tables, real-time updates, charts, and role-based access — built for your team's workflow.",
    stack: ["React", "Supabase", "Recharts", "TypeScript"],
    price: "Starting from $1,500",
  },
  {
    iconName: "RefreshCw",
    title: "Website Redesigns",
    description:
      "Still running on WordPress or a 2018 template? I'll rebuild it — faster, cleaner, and mobile-first — without disrupting your business.",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    price: "Starting from $900",
  },
  {
    iconName: "Database",
    title: "Firebase / Supabase Integration",
    description:
      "Get a full backend without a backend team. Auth, database, file storage, and real-time features — implemented with Supabase or Firebase.",
    stack: ["Supabase", "Firebase", "Next.js"],
    price: "Starting from $700",
  },
];

export type Service = (typeof services)[0];
