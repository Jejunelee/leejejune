"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollEffect() {
  const [progress, setProgress] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progressValue = height ? scrollTop / height : 0;
      setProgress(progressValue);
      
      const triggerPoint = window.innerHeight * 0.25;
      setIsDark(scrollTop > triggerPoint);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return { progress, isDark, progressRef };
}