"use client";

import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ServicesSection() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = containerRef.current;
    if (!section) return;

    // Left Heading Animation
    gsap.fromTo(
      section.querySelector(".services-heading"),
      { opacity: 0, x: -40 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section.querySelector(".services-heading"),
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );

    // Staggered list row entry
    gsap.fromTo(
      section.querySelectorAll(".service-row"),
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: section.querySelector(".services-list-container"),
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const services = [
    {
      num: "01",
      name: "Flight Mapping",
      desc: "Aviation-grade trajectory planning, market positioning, and strategic brand runways built for maximum takeoff velocity.",
      details: ["Aerospace Research", "Brand Altitude", "Naming & Transponders", "Launch Flightplans"],
    },
    {
      num: "02",
      name: "Cockpit UI/UX",
      desc: "Designing ergonomic flight decks, interactive cockpit consoles, and high-fidelity digital controls that feel natural under high G-forces.",
      details: ["Avionics Systems", "HUD Design", "Frictionless Controls", "Instrumentation Grids"],
    },
    {
      num: "03",
      name: "Thrust Engineering",
      desc: "Building lightweight, high-performance web frontends and aerodynamically optimized codebases using modern Next.js engines.",
      details: ["Next.js Turbopack", "Aero Animations", "Mach Loadtimes", "Structural Code Audit"],
    },
    {
      num: "04",
      name: "Supersonic Art",
      desc: "Directing volumetric CGI flight renders, high-thrust motion graphics, and cohesive visual guidelines for supersonic brands.",
      details: ["3D CGI Renders", "Flight Motion Art", "Visual Telemetry", "Aerospace Aesthetics"],
    },
  ];

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative w-full bg-black py-32 px-[15px] md-tablet:px-[18px] mobile:px-[18px] mobile:py-20 border-t border-white/5 z-10 overflow-hidden"
      aria-label="Services Offered"
    >
      <div className="mx-auto max-w-[1340px] flex gap-12 justify-between min-[810px]:flex-row flex-col">
        
        {/* Left Column: Heading */}
        <div className="services-heading flex-1 flex flex-col justify-between max-w-[380px] mobile:max-w-none mobile:mb-12">
          <div>
            <span className="text-[10px] tracking-[4px] uppercase font-semibold text-[#F598F2] mb-6 block">
              02 / SERVICES
            </span>
            <h2 className="text-5xl md-tablet:text-4xl mobile:text-3xl font-medium uppercase tracking-tight text-white mb-6 leading-[1.05]">
              Launching brands into digital orbit.
            </h2>
          </div>
          <p className="text-sm leading-5 tracking-[-0.14px] text-white/50 font-medium md-tablet:hidden mobile:block">
            We merge aerodynamic precision with computational thrust to launch websites into the stratosphere.
          </p>
        </div>

        {/* Right Column: Services Accordion List */}
        <div className="services-list-container flex-[1.5] flex flex-col">
          {services.map((svc, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={svc.num}
                className="service-row border-b border-white/10 py-10 transition-all duration-300 first:border-t first:border-white/10 cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                aria-expanded={isHovered}
              >
                <div className="flex justify-between items-baseline gap-4">
                  {/* Number & Name */}
                  <div className="flex items-baseline gap-6">
                    <span className="text-xs font-mono font-medium text-[#F598F2]">
                      {svc.num}
                    </span>
                    <h3
                      className={`text-3xl md-tablet:text-2xl mobile:text-xl font-medium uppercase tracking-tight transition-colors duration-300 ${
                        isHovered ? "text-[#F598F2]" : "text-white"
                      }`}
                    >
                      {svc.name}
                    </h3>
                  </div>

                  {/* Indicator Arrow */}
                  <span
                    className={`text-lg transition-transform duration-300 ${
                      isHovered ? "rotate-45 text-[#F598F2]" : "text-white/35"
                    }`}
                  >
                    →
                  </span>
                </div>

                {/* Expanding Details via Grid Template Rows */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-spring)] ${
                    isHovered
                      ? "grid-rows-[1fr] opacity-100 mt-6"
                      : "grid-rows-[0fr] opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm leading-6 tracking-[-0.14px] text-white/70 max-w-[600px] mb-6">
                      {svc.desc}
                    </p>
                    {/* Tags List */}
                    <div className="flex flex-wrap gap-2">
                      {svc.details.map((item, iIdx) => (
                        <span
                          key={iIdx}
                          className="text-[9px] uppercase tracking-[1.2px] font-semibold bg-white/5 border border-white/10 px-3 py-1.5 text-white/90 rounded-none"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
