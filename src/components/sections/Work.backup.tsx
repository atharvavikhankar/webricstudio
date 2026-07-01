"use client";

import React from "react";

const works = [
  {
    label: "Product Design",
    description:
      "We craft interfaces that are intuitive the first time, every time. Figma to production — no translation lost.",
    gradient:
      "radial-gradient(circle at 50% 0%, #D4C4B0 0%, #EDE4D8 40%, #F8F6F2 100%)",
    accent: "#A89070",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <rect x="4" y="8" width="32" height="22" rx="3" stroke="#1e293b" strokeWidth="1.5" fill="none" />
        <rect x="14" y="30" width="12" height="3" rx="1" fill="#1e293b" opacity="0.3" />
        <path d="M13 18h5M13 22h9" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="21" y="14" width="9" height="9" rx="2" fill="#1e293b" opacity="0.12" stroke="#1e293b" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    label: "Web Engineering",
    description:
      "Scalable, performant code built for the long run. We write systems that won't crumble when you grow.",
    gradient:
      "radial-gradient(circle at 50% 0%, #B8C8D8 0%, #D4E0EA 40%, #F2F5F8 100%)",
    accent: "#6080A0",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M14 16L8 20L14 24" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 16L32 20L26 24" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 12L18 28" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Brand Identity",
    description:
      "From logo marks to full visual systems. We build brands people recognise instantly and remember.",
    gradient:
      "radial-gradient(circle at 50% 0%, #C4D4B8 0%, #DAE8D0 40%, #F4F8F2 100%)",
    accent: "#607850",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="12" stroke="#1e293b" strokeWidth="1.5" fill="none" />
        <path d="M20 10V20L27 25" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="20" r="2" fill="#1e293b" />
      </svg>
    ),
  },
];

export function Work() {
  return (
    <section className="w-full bg-white py-24 px-6">
      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-mono tracking-[0.18em] uppercase text-dark-primary/40 mb-3">
            Our Work
          </p>
          <h2 className="text-[2.5rem] md:text-[3rem] font-mondwest leading-tight text-dark-primary tracking-tight mb-4">
            What we build
          </h2>
          <p className="text-base text-dark-primary/50 max-w-[360px] mx-auto leading-relaxed">
            Three disciplines. One team. Every project gets the full picture.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {works.map((work, i) => (
            <div
              key={i}
              className="relative rounded-[20px] overflow-hidden h-[320px] flex flex-col justify-end text-left"
              style={{
                background: work.gradient,
                boxShadow: "0 10px 30px -10px rgba(0,0,0,0.08)",
              }}
            >
              {/* Icon */}
              <div className="absolute top-7 left-7 opacity-70">
                {work.icon}
              </div>

              {/* Bottom text */}
              <div className="p-6 z-10">
                <h3 className="text-[1.05rem] font-semibold text-[#1e293b] mb-1">
                  {work.label}
                </h3>
                <p className="text-sm text-dark-primary/55 leading-relaxed">
                  {work.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
