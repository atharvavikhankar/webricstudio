"use client";

import { projects } from "@/lib/data/projects";
import { Container } from "@/components/shared/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { ArrowRight, Code2 } from "lucide-react";
import { motion } from "framer-motion";

const gradClasses = ["grad-card-yellow", "grad-card-purple", "grad-card-blue"];

const floatingAnimation = {
  y: [-4, 4, -4],
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <FadeIn delay={index * 0.1}>
      <motion.div 
        whileHover={{ y: -6, scale: 1.015 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={`grad-card ${gradClasses[index % 3]} relative overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300`} 
        style={{ minHeight: "380px" }}
      >
        {/* Top visual area */}
        <div
          className="absolute top-0 left-0 right-0"
          style={{ height: "220px", padding: "20px 20px 0" }}
        >
          {/* Browser frame mockup */}
          <motion.div 
            animate={floatingAnimation}
            className="w-full h-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-white/60 flex flex-col overflow-hidden"
          >
            <div className="bg-slate-100/80 px-3 py-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-300" />
              <span className="w-2 h-2 rounded-full bg-yellow-300" />
              <span className="w-2 h-2 rounded-full bg-green-300" />
              <div className="flex-1 bg-white/60 rounded-full h-4 mx-2 flex items-center px-2">
                <span className="text-[9px] text-slate-400 font-mono truncate">
                  {project.title.toLowerCase().replace(/\s/g, "-")}.app
                </span>
              </div>
            </div>
            
            {/* Dynamic Content based on Index for variety */}
            {index % 3 === 0 && (
              <div className="p-3 flex-1 grid grid-cols-2 gap-2 pb-6">
                <div className="rounded-lg bg-slate-50 border border-slate-100 p-2 space-y-1.5 flex flex-col justify-center">
                  <div className="h-1.5 w-1/2 rounded-full bg-slate-300" />
                  <div className="h-1 w-3/4 rounded-full bg-slate-200" />
                  <div className="h-1 w-full rounded-full bg-slate-200" />
                </div>
                <div className="rounded-lg bg-blue-50 border border-blue-100/50 p-2 flex flex-col justify-center gap-1.5">
                  <div className="h-1.5 w-full rounded-full bg-blue-200/60" />
                  <div className="h-1.5 w-4/5 rounded-full bg-blue-200/60" />
                  <div className="h-1.5 w-2/3 rounded-full bg-blue-200/60" />
                </div>
                <div className="col-span-2 h-10 rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100/50" />
              </div>
            )}
            
            {index % 3 === 1 && (
              <div className="p-3 flex-1 flex gap-2 pb-6">
                <div className="w-10 rounded-lg bg-slate-50 border border-slate-100 flex flex-col gap-1.5 p-1.5">
                  <div className="h-1.5 w-full rounded-sm bg-slate-300 mb-1" />
                  <div className="h-1 w-full rounded-sm bg-slate-200" />
                  <div className="h-1 w-full rounded-sm bg-slate-200" />
                  <div className="h-1 w-4/5 rounded-sm bg-slate-200" />
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <div className="h-3 w-1/3 rounded-full bg-slate-200" />
                  <div className="flex-1 rounded-lg bg-gradient-to-br from-purple-50 to-fuchsia-50 border border-purple-100/50" />
                </div>
              </div>
            )}
            
            {index % 3 === 2 && (
              <div className="p-3 flex-1 flex flex-col gap-2 pb-6">
                <div className="flex justify-between items-center">
                  <div className="h-2 w-1/4 rounded-full bg-slate-300" />
                  <div className="h-1.5 w-8 rounded-full bg-slate-200" />
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-6 rounded-md bg-amber-50 border border-amber-100/50" />
                  ))}
                </div>
                <div className="flex-1 rounded-lg bg-slate-50 border border-slate-100" />
              </div>
            )}
          </motion.div>
        </div>

        {/* Content bottom area */}
        <div className="absolute bottom-0 left-0 right-0 p-6" style={{ top: "220px" }}>
          <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-[#64748b] mb-2">
            {project.category}
          </span>
          <h3 className="text-base font-600 text-[#1e293b] mb-1.5 leading-snug" style={{ fontWeight: 600 }}>
            {project.title}
          </h3>
          <p className="text-xs text-[#64748b] leading-relaxed mb-3">{project.outcome}</p>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="inline-block px-2 py-0.5 text-[10px] font-medium rounded-full bg-white/70 border border-white/60 text-[#475569]"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <motion.a
              whileHover={{ x: 5 }}
              href={project.liveUrl}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f172a]"
            >
              View Project <ArrowRight size={12} strokeWidth={2} />
            </motion.a>
            <motion.a
              whileHover={{ x: 5 }}
              href={project.githubUrl}
              className="inline-flex items-center gap-1 text-xs text-[#64748b]"
            >
              <Code2 size={12} strokeWidth={1.5} /> Code
            </motion.a>
          </div>
        </div>
      </motion.div>
    </FadeIn>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="work" className="py-20 lg:py-28 bg-[#F4F8F9]">
      <Container>
        <FadeIn>
          <div className="text-center mb-16">
            <span className="section-badge">Work</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
              Selected Projects
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
              A handful of recent builds — from startup launches to internal tools.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="mt-10 text-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-200 bg-white text-sm font-medium text-[#1e293b] hover:border-slate-300 hover:bg-slate-50 transition-all shadow-sm"
            >
              Start a similar project <ArrowRight size={14} strokeWidth={2} />
            </a>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
