"use client";

import { useEffect, useRef } from "react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = ref.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="hero">
      <div ref={ref} className="container hero-grid">
        <div className="reveal">
          <h1>
            I build <span className="outline">digital</span>
            <br />
            experiences.
          </h1>
        </div>

        <div className="hero-copy reveal">
          <p>
            Hey! I'm Jay, a designer and developer creating thoughtful
            websites, digital products, and brand experiences for small businesses and people. <b>Scroll down for more</b>
          </p>
          <div className="hero-links">
          </div>
        </div>
      </div>
    </header>
  );
}