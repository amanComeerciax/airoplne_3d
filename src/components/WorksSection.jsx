"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function WorksSection() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    const section = containerRef.current;
    if (!section) return;

    // Title reveal animation
    gsap.fromTo(
      section.querySelector(".works-title"),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section.querySelector(".works-title"),
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    // Animating Project Cards on scroll
    const cards = section.querySelectorAll(".project-card");
    cards.forEach((card, index) => {
      const isEven = index % 2 === 0;
      const xDirection = isEven ? -80 : 80;

      // 1. Fade & Slide in the card and its details
      gsap.fromTo(
        card,
        { opacity: 0, x: xDirection },
        {
          opacity: 1,
          x: 0,
          duration: 1.4,
          ease: "power4.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // 2. Parallax effect on the image inside the container
      const img = card.querySelector(".project-img");
      if (img) {
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }
    });

    // Cleanup ScrollTriggers on unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const projects = [
    {
      num: "01",
      title: "Stealth Brand Identity",
      tags: ["Radar Evasion", "Flight Dynamics", "Stealth Aesthetics"],
      img: "/images/project_stealth.png?v=3",
      link: "#",
    },
    {
      num: "02",
      title: "Supersonic Chrome Waves",
      tags: ["Supersonic Interaction", "Turbulence WebGL", "Fluid Aerodynamics"],
      img: "/images/project_chrome.png?v=3",
      link: "#",
    },
    {
      num: "03",
      title: "Jetstream Cockpit UI",
      tags: ["Cockpit UI/UX", "Avionics Systems", "HUD Interfaces"],
      img: "/images/project_cockpit.png?v=3",
      link: "#",
    },
  ];

  return (
    <section
      id="works"
      ref={containerRef}
      className="relative w-full bg-black py-32 px-[15px] md-tablet:px-[18px] mobile:px-[18px] mobile:py-20 z-10 overflow-hidden"
      aria-label="Selected Works"
    >
      <div className="mx-auto max-w-[1340px]">
        
        {/* Section Header */}
        <div className="works-title flex justify-between items-baseline mb-24 mobile:flex-col mobile:gap-2 mobile:mb-16">
          <span className="text-[10px] tracking-[4px] uppercase font-semibold text-[#F598F2]">
            01 / SELECTED WORKS
          </span>
          <h2 className="text-sm tracking-[-0.14px] uppercase text-white/50 font-medium">
            (Engineering digital flight)
          </h2>
        </div>

        {/* Projects Alternating Layout */}
        <div className="flex flex-col gap-36 mobile:gap-24">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={project.num}
                className={`project-card flex w-full items-center justify-between gap-16 mobile:flex-col ${
                  isEven ? "flex-row" : "flex-row-reverse"
                }`}
              >
                {/* Image Card Container */}
                <div className="flex-1 w-full overflow-hidden group border border-white/5 relative aspect-[16/10] bg-zinc-950">
                  <a href={project.link} className="block w-full h-full relative overflow-hidden">
                    {/* Dark overlay that fades on hover */}
                    <div className="absolute inset-0 bg-black/25 z-[1] group-hover:bg-black/0 transition-colors duration-500" />
                    
                    {/* Zooming & Parallax Image */}
                    <img
                      src={project.img}
                      alt={project.title}
                      className="project-img w-full h-full object-cover scale-110 transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.15]"
                      loading="lazy"
                    />
                  </a>
                </div>

                {/* Details Column */}
                <div className="w-[400px] md-tablet:w-[320px] mobile:w-full flex flex-col items-start">
                  {/* Project Number */}
                  <span className="text-[9px] font-mono font-medium text-[#F598F2] mb-3 block">
                    {project.num} // PROJECT
                  </span>

                  {/* Title */}
                  <h3 className="text-3xl mobile:text-2xl font-medium uppercase tracking-tight text-white mb-4">
                    {project.title}
                  </h3>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[9px] uppercase tracking-[1px] font-semibold border border-white/15 px-2 py-1 text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Link Button */}
                  <a
                    href={project.link}
                    className="nav-link-underline text-xs uppercase font-medium tracking-[-0.12px] text-white hover:text-[#F598F2] transition-colors py-1"
                  >
                    track flight
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
