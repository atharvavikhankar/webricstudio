"use client";

import { Container } from "@/components/shared/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Arjun M.",
    role: "Founder, ProductivePro",
    quote:
      "Working with Webric Studio was one of the best decisions we made for our launch. The site was live in under 2 weeks and looked better than anything I imagined.",
    avatar: "AM",
    gradClass: "grad-card-yellow",
  },
  {
    name: "Priya K.",
    role: "Director, Konsult Advisory",
    quote:
      "My old website was embarrassing. The new one has already brought in 3 new clients. The attention to detail and communication throughout was excellent.",
    avatar: "PK",
    gradClass: "grad-card-purple",
  },
  {
    name: "Marcus R.",
    role: "Tech Lead, Streamline Agency",
    quote:
      "Clean code, zero handholding required, shipped on time. We've added Webric Studio to our go-to list for React subcontracting.",
    avatar: "MR",
    gradClass: "grad-card-blue",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <FadeIn>
          <div className="text-center mb-16">
            <span className="section-badge">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
              What Clients Say
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
              Real feedback from real projects.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.09}>
              <div
                className={`grad-card ${t.gradClass} p-6 flex flex-col gap-4`}
                style={{ height: "280px" }}
              >
                {/* Stars */}
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      size={13}
                      strokeWidth={0}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <p className="text-sm text-[#1e293b] leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="flex items-center gap-3 pt-3 border-t border-white/40">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #F5C344, #F28482, #B567C2)" }}
                  >
                    <span className="text-white text-xs font-bold">{t.avatar}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1e293b]">{t.name}</p>
                    <p className="text-xs text-[#64748b]">{t.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
