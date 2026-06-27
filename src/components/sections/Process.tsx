"use client";

import { Container } from "@/components/shared/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { MessageCircle, FileText, Code2, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Discovery",
    description:
      "We start with a conversation. I'll learn about your goals and what needs building. No lengthy forms — just clarity.",
    gradClass: "grad-card-yellow",
  },
  {
    number: "02",
    icon: FileText,
    title: "Proposal & Plan",
    description:
      "You'll receive a scope document with timelines, deliverables, and a fixed price. No surprises, no scope creep.",
    gradClass: "grad-card-purple",
  },
  {
    number: "03",
    icon: Code2,
    title: "Design & Build",
    description:
      "I build in sprints, with regular check-ins. You'll see progress as it happens, not just at the end.",
    gradClass: "grad-card-blue",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch & Handoff",
    description:
      "Your site goes live, fully tested and deployed. I'll walk you through everything so you're confident managing it.",
    gradClass: "grad-card-green",
  },
];

export function Process() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-white">
      <Container>
        <FadeIn>
          <div className="text-center mb-16">
            <span className="section-badge">Process</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
              How We Work Together
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
              I handle the heavy lifting, but you always know what&apos;s happening. Here&apos;s how we get from idea to launch.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <FadeIn key={step.number} delay={i * 0.08}>
                <div
                  className={`grad-card ${step.gradClass} p-6 flex flex-col`}
                  style={{ height: "260px" }}
                >
                  {/* Big number */}
                  <span
                    className="text-5xl font-bold leading-none mb-4"
                    style={{
                      fontWeight: 700,
                      letterSpacing: "-0.04em",
                      background: "rgba(255,255,255,0.5)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {step.number}
                  </span>

                  {/* Icon */}
                  <div className="w-9 h-9 rounded-xl bg-white/60 backdrop-blur-sm flex items-center justify-center mb-3 border border-white/40">
                    <Icon size={17} strokeWidth={1.5} className="text-[#1e293b]" />
                  </div>

                  <h3 className="text-base font-semibold text-[#1e293b] mb-2">{step.title}</h3>
                  <p className="text-xs text-[#64748b] leading-relaxed">{step.description}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
