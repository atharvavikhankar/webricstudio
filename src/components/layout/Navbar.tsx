"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-50 h-16 bg-white/80 backdrop-blur-sm">
        <div className="w-full max-w-[1100px] mx-auto px-5 md:px-8 h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-extrabold text-[#0f172a] text-[22px] tracking-tight">Webric</span>
          </Link>

          {/* Desktop Nav & CTA */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-7">
              <a href="#work" className="text-[14px] text-[#475569] hover:text-[#0f172a] transition-colors font-medium">Work</a>
              <a href="#services" className="text-[14px] text-[#475569] hover:text-[#0f172a] transition-colors font-medium">Services</a>
              <a href="#process" className="text-[14px] text-[#475569] hover:text-[#0f172a] transition-colors font-medium">Process</a>
              <a href="#about" className="text-[14px] text-[#475569] hover:text-[#0f172a] transition-colors font-medium">About</a>
            </nav>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="inline-flex items-center justify-center text-[14px] font-medium px-6 py-2.5 rounded-[20px] bg-[#0a0a0a] text-white"
            >
              Let&apos;s Talk
            </motion.a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-[#64748b] hover:bg-slate-100 transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] flex">
          <div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-72 bg-white shadow-2xl flex flex-col p-6">
            <div className="flex items-center justify-between mb-8">
              <span className="font-semibold text-[#0f172a]">Webric Studio</span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
            <p className="text-sm text-slate-500 mb-6">
              Let&apos;s build your next big idea together.
            </p>
            <nav className="flex flex-col gap-1 flex-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#475569] hover:text-[#0f172a] hover:bg-slate-50 px-3 py-3 rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-auto w-full text-center py-3 px-4 rounded-full text-white text-sm font-semibold"
              style={{ background: "linear-gradient(90deg, #F5C344, #F28482, #B567C2)" }}
            >
              Let&apos;s Talk →
            </a>
          </div>
        </div>
      )}
    </>
  );
}
