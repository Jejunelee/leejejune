"use client";

import { useEffect, useRef } from "react";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/app/data/projects";

export function WorkSection() {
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
    <section id="work">
      <div ref={ref} className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">01 / Selected Work</div>
            <h2>Things I've built.</h2>
          </div>
          <div className="section-note">
            A selection of websites and digital products spanning
            hospitality, education, culinary culture, communications, and
            SaaS.
          </div>
        </div>

        <div className="work-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}