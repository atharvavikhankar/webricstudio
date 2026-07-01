"use client";

import React from "react";

const images = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-portfolio-cosmic-preview-BpvWJ3Nc.gif",
  "https://motionsites.ai/assets/hero-velorah-preview-CJNTtbpd.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
];

const duplicatedImages = [...images, ...images];

export function Marquee() {
  return (
    <section className="w-full mt-16 md:mt-20 mb-16 overflow-hidden flex bg-white">
      <div className="flex w-max animate-marquee" style={{ willChange: "transform" }}>
        {duplicatedImages.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Webric Studio Work ${index + 1}`}
            className="h-[280px] md:h-[500px] w-auto object-cover mx-3 rounded-2xl shadow-lg flex-shrink-0"
            style={{ aspectRatio: "16/10" }}
          />
        ))}
      </div>
    </section>
  );
}

