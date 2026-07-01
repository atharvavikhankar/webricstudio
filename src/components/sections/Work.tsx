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

const works = [
  {
    category: "SERVICE",
    title: "Landing Pages",
    description:
      "High-converting, responsive landing pages designed to load fast and turn visitors into users.",
    slug: "landing-pages",
    stack: ["React", "Next.js", "Tailwind CSS"],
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
    category: "SERVICE",
    title: "Frontend Engineering",
    description:
      "Clean, accessible, and interactive user interfaces built with React, Next.js, and Tailwind CSS.",
    slug: "frontend-engineering",
    stack: ["React", "TypeScript", "Framer Motion"],
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M14 16L8 20L14 24" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 16L32 20L26 24" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 12L18 28" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    category: "SERVICE",
    title: "Full-Stack Apps",
    description:
      "Complete web applications with robust databases, secure authentication, and scalable architecture.",
    slug: "full-stack-apps",
    stack: ["Next.js", "Node.js", "PostgreSQL"],
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M8 14C8 11.7909 13.3726 10 20 10C26.6274 10 32 11.7909 32 14M8 14C8 16.2091 13.3726 18 20 18C26.6274 18 32 16.2091 32 14M8 14V26C8 28.2091 13.3726 30 20 30C26.6274 30 32 28.2091 32 26V14" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 20C32 22.2091 26.6274 24 20 24C13.3726 24 8 22.2091 8 20" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function Work() {
  return (
    <section className="w-full bg-white py-24 px-6" id="work">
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
            Our Work
          </p>
          <h2 className="text-[2.5rem] md:text-[3rem] font-mondwest leading-tight text-dark-primary tracking-tight mb-4">
            What I build
          </h2>
          <p className="text-base text-dark-primary/50 max-w-[360px] mx-auto leading-relaxed">
            Everything you need to launch on the web. Built with care and clean code.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {works.map((work, i) => (
            <motion.div
              variants={fadeUp}
              key={i}
              className="bg-white rounded-[24px] border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-500"
            >
              {/* Top: Browser Mockup Area */}
              <div className="bg-[#FAFAFA] border-b border-slate-100 pt-8 px-6 md:px-8 flex items-end justify-center h-[200px] overflow-hidden">
                <div className="w-full bg-white rounded-t-xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex flex-col h-full translate-y-3 overflow-hidden">
                  
                  {/* Graphic Body (Clean Icon) */}
                  <div className="flex-1 bg-white flex items-center justify-center p-4">
                    <div className="w-20 h-20 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-700">
                      {work.icon}
                    </div>
                  </div>
                  
                </div>
              </div>

              {/* Bottom: Content Area */}
              <div className="p-6 md:p-8 flex flex-col flex-grow bg-white">
                <p className="text-[10px] font-mono tracking-[0.1em] uppercase text-slate-400 mb-3">
                  {work.category}
                </p>
                <h3 className="text-[1.05rem] font-semibold text-slate-900 mb-2">
                  {work.title}
                </h3>
                <p className="text-[13px] md:text-sm text-slate-500 leading-relaxed mb-8 flex-grow">
                  {work.description}
                </p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-x-4 gap-y-2 mt-auto">
                  {work.stack.map((tech, j) => (
                    <span key={j} className="text-[10px] font-medium text-slate-600 font-sans">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
