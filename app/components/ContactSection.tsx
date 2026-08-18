"use client";

import { useEffect, useRef } from "react";

export function ContactSection() {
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

  const contactButtons = [
    {
      label: "Email",
      value: "leejejune@gmail.com",
      href: "mailto:leejejune@gmail.com",
    },
    {
      label: "Phone",
      value: "+63 917 1497 101",
      href: "tel:+639171497101",
    },
    {
      label: "Telegram",
      value: "@leejejune",
      href: "https://t.me/leejejune",
      target: "_blank",
    },
    {
      label: "Viber",
      value: "+63 917 1497 101",
      href: "viber://contact?number=639171497101",
    },
  ];

  return (
    <section id="contact">
      <div ref={ref} className="container">
        <div className="contact reveal">
          <div
            className="section-kicker"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            03 / Contact
          </div>
          <h2>
            Ready,<br />when you are :)
          </h2>

          {/* Contact Buttons - Text Based */}
          <div className="contact-buttons">
            {contactButtons.map((button, index) => (
              <a
                key={index}
                href={button.href}
                target={button.target || undefined}
                rel={button.target === "_blank" ? "noopener noreferrer" : undefined}
                className="contact-text-button"
              >
                <span className="contact-button-label">{button.label}</span>
                <span className="contact-button-value">{button.value}</span>
                <span className="contact-button-arrow">→</span>
              </a>
            ))}
          </div>
        </div>

        <footer>
          <span>© 2026 Jay Lee. All rights reserved.</span>
          <span>Designer · Developer · Builder</span>
        </footer>
      </div>
    </section>
  );
}