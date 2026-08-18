"use client";

import { useEffect } from "react";
import { useScrollEffect } from "@/app/hooks/useScrollEffect";
import { ProgressBar } from "@/app/components/ProgressBar";
import { Navigation } from "@/app/components/Navigation";
import { Hero } from "@/app/components/Hero";
import { Marquee } from "@/app/components/Marquee";
import { WorkSection } from "@/app/components/WorkSection";
import { AboutSection } from "@/app/components/AboutSection";
import { ContactSection } from "@/app/components/ContactSection";

export default function Home() {
  const { isDark } = useScrollEffect();

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <>
      <ProgressBar />
      <Navigation />
      <Hero />
      <Marquee />
      <WorkSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}