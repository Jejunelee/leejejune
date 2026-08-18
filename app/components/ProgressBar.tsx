"use client";

import { useScrollEffect } from "@/app/hooks/useScrollEffect";

export function ProgressBar() {
  const { progress, progressRef } = useScrollEffect();

  return (
    <div
      className="progress"
      ref={progressRef}
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}