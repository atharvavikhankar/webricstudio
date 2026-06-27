"use client";

import { Container } from "@/components/shared/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const floatingAnimation = {
  y: [-4, 4, -4],
  transition: {
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

const floatingAnimationDelayed = {
  y: [-4, 4, -4],
  transition: {
    duration: 5,
    delay: 1,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

const services = [
  {
    gradClass: "grad-card-yellow",
    title: "Startup Landing Pages",
    description: "",
    stack: [],
    visual: (
      <div className="absolute inset-0 bottom-[70px] p-8 flex flex-col justify-center items-center">
        <motion.div 
          animate={floatingAnimation}
          className="w-full max-w-[220px] bg-white/95 backdrop-blur-sm rounded-2xl shadow-sm border border-white/80 p-3 grid grid-cols-2 gap-2"
        >
           <div className="col-span-2 h-14 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100/50 flex flex-col justify-center px-3 gap-1.5">
             <div className="h-2 w-1/2 rounded-full bg-amber-200" />
             <div className="h-1.5 w-3/4 rounded-full bg-amber-100" />
           </div>
           <div className="h-12 rounded-xl bg-slate-50 border border-slate-100 p-2 flex flex-col gap-1.5">
             <div className="h-1.5 w-full rounded-full bg-slate-200" />
             <div className="h-1.5 w-full rounded-full bg-slate-200" />
           </div>
           <div className="h-12 rounded-xl bg-slate-50 border border-slate-100 p-2 flex flex-col gap-1.5">
             <div className="h-1.5 w-full rounded-full bg-slate-200" />
             <div className="h-1.5 w-2/3 rounded-full bg-slate-200" />
           </div>
        </motion.div>
      </div>
    ),
  },
  {
    gradClass: "grad-card-mixed",
    title: "Business Websites",
    description: "",
    stack: [],
    visual: (
      <div className="absolute inset-0 bottom-[70px] p-8 flex flex-col justify-center items-center">
        <motion.div 
          animate={floatingAnimationDelayed}
          className="w-full max-w-[220px] bg-white/95 backdrop-blur-sm rounded-2xl shadow-sm border border-white/80 p-3 flex gap-2 h-[100px]"
        >
           <div className="w-10 rounded-lg bg-slate-50 border border-slate-100 flex flex-col gap-1.5 p-1.5">
             <div className="h-2 w-full rounded-full bg-slate-200 mb-1" />
             <div className="h-1.5 w-full rounded-full bg-slate-100" />
             <div className="h-1.5 w-full rounded-full bg-slate-100" />
           </div>
           <div className="flex-1 flex flex-col gap-2">
             <div className="h-10 rounded-xl bg-gradient-to-br from-purple-50 to-fuchsia-50 border border-purple-100/50" />
             <div className="flex-1 rounded-xl bg-slate-50 border border-slate-100" />
           </div>
        </motion.div>
      </div>
    ),
  },
  {
    gradClass: "grad-card-purple",
    title: "React Frontend Dev",
    description: "",
    stack: [],
    visual: (
      <div className="absolute inset-0 bottom-[70px] p-8 flex flex-col justify-center items-center">
        <motion.div 
          animate={floatingAnimation}
          className="w-full max-w-[200px] bg-white/95 backdrop-blur-sm rounded-[20px] p-5 shadow-sm border border-white/80 font-mono text-[9px] text-slate-500 leading-relaxed"
        >
           <div className="text-[#B567C2]">{"import { Button }"}</div>
           <div className="text-slate-400">{'"@/components/ui"'}</div>
           <div className="mt-2 text-[#F28482]">{"export function App() {"}</div>
           <div className="pl-3 text-slate-400">{"return <Button />"}</div>
           <div className="text-[#F28482">{"}"}</div>
        </motion.div>
      </div>
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <Container>
        <FadeIn>
          <div className="text-center mb-16">
            <span className="section-badge">Core Features</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
              Built for precision & results
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
              Everything you need to go from rough notes to hired.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <FadeIn key={service.title} delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={`grad-card ${service.gradClass} flex flex-col justify-end shadow-sm hover:shadow-lg transition-shadow duration-300`}
                style={{ height: "380px", position: "relative" }}
              >
                {service.visual}
                <div className="relative z-10 p-6 pb-8 flex flex-col items-center">
                  <h3 className="text-[17px] font-semibold text-[#1e293b]">
                    {service.title}
                  </h3>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4}>
          <div className="mt-10 text-center">
            <motion.a
              whileHover={{ x: 5 }}
              href="#contact"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748b] hover:text-[#0f172a] transition-colors"
            >
              Not sure what you need?{" "}
              <span
                className="font-semibold gradient-text"
              >
                Let&apos;s discuss your project
              </span>
              <ArrowRight size={14} strokeWidth={2} className="text-[#F28482]" />
            </motion.a>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
