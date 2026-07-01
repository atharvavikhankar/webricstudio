"use client";

import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const services = [
  {
    label: "Web Development",
    description:
      "I build custom, responsive websites from the ground up using React, Next.js, and modern CSS. Fast, accessible, and ready for production.",
    detail: "Core Focus",
    detailLabel: "Service",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M12 12L6 18L12 24" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 12L30 18L24 24" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 8L16 28" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Frontend Architecture",
    description:
      "Turning complex logic into seamless user interfaces. I focus on writing clean, maintainable code that scales as your project grows.",
    detail: "React / Next.js",
    detailLabel: "Tech",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M18 10L6 16L18 22L30 16L18 10Z" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 22L18 28L30 22" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Performance & SEO",
    description:
      "Speed matters. I optimize existing web apps to load faster, score higher on Lighthouse, and provide a better experience for your users.",
    detail: "Optimization",
    detailLabel: "Service",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M20 6L10 20H18L16 30L26 16H18L20 6Z" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="w-full bg-white py-24 px-6">
      <motion.div 
        className="max-w-[1100px] mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={stagger}
      >
        {/* Header */}
        <motion.div variants={fadeUp} className="text-center mb-14">
          <p className="text-xs font-mono tracking-[0.18em] uppercase text-dark-primary/40 mb-3">
            Services
          </p>
          <h2 className="text-[2.5rem] md:text-[3rem] font-mondwest leading-tight text-dark-primary tracking-tight mb-4">
            How I can help
          </h2>
          <p className="text-base text-dark-primary/50 max-w-[380px] mx-auto leading-relaxed">
            Focused on delivering clean code, fast websites, and seamless user experiences.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              variants={fadeUp}
              key={i}
              className="bg-white rounded-[24px] border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-500"
            >
              {/* Top: Graphic Area */}
              <div className="bg-[#FAFAFA] border-b border-slate-100 pt-8 px-6 md:px-8 flex items-end justify-center h-[200px] overflow-hidden">
                <div className="w-full bg-white rounded-t-xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex flex-col h-full translate-y-3 overflow-hidden">
                  <div className="flex-1 bg-white flex items-center justify-center p-4">
                    <div className="w-20 h-20 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-700">
                      {service.icon}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom: Content Area */}
              <div className="p-6 md:p-8 flex flex-col flex-grow bg-white">
                <p className="text-[10px] font-mono tracking-[0.1em] uppercase text-slate-400 mb-3">
                  {service.detailLabel}
                </p>
                <h3 className="text-[1.05rem] font-semibold text-slate-900 mb-2">
                  {service.label}
                </h3>
                <p className="text-[13px] md:text-sm text-slate-500 leading-relaxed mb-8 flex-grow">
                  {service.description}
                </p>
                
                {/* Detail Badge */}
                <div className="flex flex-wrap gap-x-4 gap-y-2 mt-auto">
                  <span className="text-[10px] font-medium text-slate-600 font-sans">
                    {service.detail}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
