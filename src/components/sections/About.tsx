"use client";

import { Container } from "@/components/shared/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";

const skills = [
  "React", "Next.js", "TypeScript", "Tailwind CSS",
  "Supabase", "Framer Motion", "Node.js", "PostgreSQL",
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F4F8F9]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          {/* Visual Card: Matches the theme of Services/Projects */}
          <FadeIn direction="right">
            <div
              className="grad-card grad-card-mixed relative"
              style={{ height: "420px" }}
            >
              <div className="absolute inset-0 p-8 flex flex-col justify-center items-center">
                <motion.div 
                  animate={{ y: [-4, 4, -4] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-full max-w-[240px] bg-white/95 backdrop-blur-sm rounded-2xl shadow-sm border border-white/80 p-5 flex flex-col items-center text-center relative overflow-hidden"
                >
                  {/* Banner inside card */}
                  <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-br from-[#F8ACA0]/40 to-[#E5A1F5]/40" />
                  
                  {/* Avatar */}
                  <div className="relative mt-4 w-16 h-16 rounded-full bg-white p-1 shadow-sm mb-3">
                    <div className="w-full h-full rounded-full bg-[#0f172a] flex items-center justify-center">
                      <span className="text-white font-bold text-xl">W</span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-[#0f172a] mb-1">Webric Studio</h3>
                  <p className="text-xs font-medium text-[#64748b] mb-4">React & Next.js Developer</p>
                  
                  <div className="flex flex-wrap justify-center gap-1.5 w-full">
                     <div className="h-5 w-16 rounded-full bg-slate-100" />
                     <div className="h-5 w-20 rounded-full bg-slate-100" />
                     <div className="h-5 w-14 rounded-full bg-slate-100" />
                     <div className="h-5 w-12 rounded-full bg-slate-100" />
                  </div>
                  
                  <div className="w-full h-8 mt-5 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center gap-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                     <span className="text-[10px] font-semibold text-emerald-700 uppercase tracking-wide">Available</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </FadeIn>

          {/* Text Content */}
          <FadeIn direction="left" delay={0.1}>
            <div className="flex flex-col gap-6">
              
              <div>
                <span className="section-badge">About</span>
                <h2 className="text-3xl md:text-5xl font-bold text-[#0f172a] tracking-tight mb-4 leading-tight">
                  A Developer Who Cares About Your Business
                </h2>
                
                <div className="flex flex-col gap-4 text-[15px] text-[#64748b] leading-relaxed">
                  <p>
                    I&apos;m a frontend developer specializing in React and Next.js, focused on building web products that help businesses grow. I work with founders, marketers, and business owners who need it built right — the first time.
                  </p>
                  <p>
                    My work sits at the intersection of clean code and polished design. I don&apos;t just ship features — I think about the user, the goal, and the outcome. Whether it&apos;s a product launch or an internal tool, I treat every project as if my name is on it. Because it is.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-sm text-[#94a3b8]">
                <MapPin size={14} strokeWidth={1.5} />
                Based in India · Available worldwide
              </div>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-white border border-slate-200 text-[#475569]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
