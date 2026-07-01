"use client";

import React, { useEffect, useState } from 'react';

interface WelcomeScreenProps {
  clientName: string;
  onDone: () => void;
}

export function WelcomeScreen({ clientName, onDone }: WelcomeScreenProps) {
  const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in');

  useEffect(() => {
    // fade-in (0→400ms) → hold (400→4200ms) → fade-out (4200→4900ms) → done
    const t1 = setTimeout(() => setPhase('hold'), 400);
    const t2 = setTimeout(() => setPhase('out'), 4200);
    const t3 = setTimeout(() => onDone(), 4900);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  const handleSkip = () => {
    setPhase('out');
    setTimeout(onDone, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f3f3f3]"
      style={{
        opacity: phase === 'out' ? 0 : 1,
        transition: 'opacity 0.65s cubic-bezier(0.4,0,0.2,1)',
      }}
    >
      {/* Content */}
      <div
        className="flex flex-col items-center text-center px-8"
        style={{
          opacity: phase === 'in' ? 0 : 1,
          transform: phase === 'in' ? 'translateY(16px)' : 'translateY(0)',
          transition: 'opacity 0.55s ease, transform 0.55s ease',
        }}
      >
        {/* Logo mark */}
        <div className="w-14 h-14 rounded-full bg-[#051A24] flex items-center justify-center mb-8 shadow-[0_4px_24px_rgba(5,26,36,0.12)]">
          <span className="font-mondwest text-white text-2xl pt-1">W</span>
        </div>

        {/* Studio label */}
        <span className="font-neue text-[#051A24]/40 text-xs tracking-widest uppercase mb-5 select-none">
          Webric Studio
        </span>

        {/* Main greeting */}
        <h1 className="font-mondwest text-[#051A24] text-4xl sm:text-5xl leading-tight mb-4">
          Welcome,<br />{clientName}.
        </h1>

        {/* Subtext */}
        <p className="font-neue text-[#051A24]/50 text-[15px] max-w-[280px] leading-relaxed mb-10">
          You're all set. Our team will be with you shortly.
        </p>

        {/* Skip link */}
        <button
          onClick={handleSkip}
          className="font-neue text-sm text-[#051A24]/35 hover:text-[#051A24]/70 transition-colors duration-200"
        >
          Open chat →
        </button>
      </div>

      {/* Progress bar at bottom */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full" style={{ background: 'rgba(5,26,36,0.08)' }}>
        <div
          className="h-full"
          style={{
            background: 'rgba(5,26,36,0.2)',
            width: phase === 'hold' || phase === 'out' ? '100%' : '0%',
            transition: phase === 'hold' ? 'width 3.8s linear' : 'none',
          }}
        />
      </div>
    </div>
  );
}
