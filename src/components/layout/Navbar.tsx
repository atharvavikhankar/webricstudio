import { Button } from "@/components/Button";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 h-24 flex items-center justify-between px-6 md:px-12 w-full max-w-[1400px] mx-auto">
      {/* Left: Logo */}
      <div className="flex-1">
        <a href="/" className="font-mondwest text-2xl md:text-3xl font-semibold text-dark-primary">
          W
        </a>
      </div>

      {/* Center: Links */}
      <nav className="hidden md:flex items-center gap-8 lg:gap-12">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm font-medium text-dark-primary hover:opacity-70 transition-opacity"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Right: CTA */}
      <div className="flex-1 flex justify-end">
        <Button variant="primary" href="/chat">
          Start a chat
        </Button>
      </div>
    </header>
  );
}
