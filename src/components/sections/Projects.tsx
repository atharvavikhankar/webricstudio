"use client";

import React from "react";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";

const ProjectItem = ({ project }: { project: { title: string; desc: string; img: string; delay: string } }) => {
  const { ref, isInView } = useInViewAnimation();

  return (
    <div 
      ref={ref} 
      className={`w-full flex flex-col gap-6 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}
      style={{ animationDelay: project.delay }}
    >
      <div className="ml-20 md:ml-28">
        <h3 className="font-mondwest text-2xl md:text-3xl font-semibold text-dark-primary mb-2">
          {project.title}
        </h3>
        <p className="text-sm md:text-base text-dark-primary/70">
          {project.desc}
        </p>
      </div>
    </div>
  );
};

export function Projects() {
  const projects = [
    {
      title: "evr",
      desc: "From idea to millions raised for a web3 AI product",
      img: "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
      delay: "0.1s"
    },
    {
      title: "Automation Machines",
      desc: "Streamlining industrial automation processes",
      img: "https://motionsites.ai/assets/hero-automation-machines-preview-DlTveRIN.gif",
      delay: "0.2s"
    },
    {
      title: "xPortfolio",
      desc: "Modern portfolio management platform",
      img: "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
      delay: "0.3s"
    }
  ];

  return (
    <section id="work" className="max-w-[1200px] mx-auto px-6 py-12 bg-white">
      <div className="flex flex-col gap-16 md:gap-20">
        {projects.map((proj, idx) => (
          <ProjectItem key={idx} project={proj} />
        ))}
      </div>
    </section>
  );
}
