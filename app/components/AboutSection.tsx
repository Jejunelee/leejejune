"use client";

import { useEffect, useRef } from "react";

export function AboutSection() {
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

  const skills = [
    { name: "TypeScript", years: "4 years" },
    { name: "JavaScript", years: "3 years" },
    { name: "HTML/CSS", years: "5 years" },
    { name: "WordPress", years: "8 years" },
    { name: "Shopify", years: "3 years" },
    { name: "Next.js", years: "2 years" },
    { name: "Figma", years: "5 years" },
    { name: "Photoshop", years: "8 years" },
    { name: "AWS", years: "2 years" },
    { name: "Supabase", years: "2 years" },
    { name: "OpenAI", years: "2 years" },
    { name: "GA/GTM", years: "3 years" },
  ];

  return (
    <section id="about">
      <div ref={ref} className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">02 / About</div>
            <h2>
              Design meets<br />development.
            </h2>
          </div>
        </div>

        <div className="about reveal">
          <p className="about-big">
            I like taking an idea from a blank canvas to something people can
            actually use.
          </p>

          <div>
            <div className="about-copy">
              My work sits between visual design, product thinking, and
              development. I care about making websites feel intentional —
              not just functional. From hospitality brands and culinary
              personalities to education platforms and software products, I
              build digital experiences around the character of the thing
              behind them.
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-card">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-years">{skill.years}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}