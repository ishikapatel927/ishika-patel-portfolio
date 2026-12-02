import React from 'react';

export default function BackgroundAura() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Base Warm Silk Dot Texture */}
      <div className="bg-silk-dots absolute inset-0 opacity-75" />

      {/* Top-Right Dusty Rose Bloom */}
      <div className="animate-petal-drift absolute -top-28 -right-24 h-[460px] w-[460px] rounded-full bg-gradient-to-br from-berry-200/55 via-berry-100/40 to-transparent blur-3xl" />

      {/* Top-Left Orchid Lavender Mist */}
      <div className="absolute -top-16 -left-28 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-orchid-200/50 via-orchid-100/35 to-transparent blur-3xl" />

      {/* Mid-Page Champagne Amber Glow */}
      <div className="absolute top-[42%] left-[55%] h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-amber-100/55 blur-3xl" />

      {/* Bottom-Left Soft Berry Aura */}
      <div className="absolute -bottom-32 left-10 h-[380px] w-[380px] rounded-full bg-berry-100/60 blur-3xl" />
    </div>
  );
}
