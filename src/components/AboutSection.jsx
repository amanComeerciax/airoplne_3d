"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AboutSection() {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = containerRef.current;
    if (!section) return;

    // Vision Statement Slide-Up
    gsap.fromTo(
      section.querySelector(".about-vision"),
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section.querySelector(".about-vision"),
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    // Stats Grid Staggered Scaling Entry
    gsap.fromTo(
      section.querySelectorAll(".stat-card"),
      { opacity: 0, scale: 0.92, y: 30 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.9,
        ease: "back.out(1.3)",
        stagger: 0.15,
        scrollTrigger: {
          trigger: section.querySelector(".stats-container"),
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );

    // Dynamic Numbers Counting Animation on Scroll
    const statNumbers = section.querySelectorAll(".stat-number");
    statNumbers.forEach((el) => {
      const target = parseInt(el.getAttribute("data-target"), 10);
      const suffix = el.getAttribute("data-suffix");
      const counter = { value: 0 };

      gsap.to(counter, {
        value: target,
        duration: 2.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          let formattedVal = Math.floor(counter.value);
          // Maintain leading zero formatting if target < 10 (e.g. 05+)
          if (formattedVal < 10 && target < 10) {
            formattedVal = `0${formattedVal}`;
          }
          el.textContent = `${formattedVal}${suffix}`;
        },
      });
    });

    // Slow Floating hover animation for the 3D plane
    gsap.to(section.querySelector(".about-airplane"), {
      y: -12,
      repeat: -1,
      yoyo: true,
      duration: 3,
      ease: "sine.inOut",
    });

    // Scroll interactive tilt/scale on the 3D plane
    gsap.to(section.querySelector(".about-airplane"), {
      rotation: 12,
      scale: 1.06,
      scrollTrigger: {
        trigger: section.querySelector(".about-airplane-container"),
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const stats = [
    { target: 5, suffix: "+", label: "Flight Years Logged" },
    { target: 14, suffix: "+", label: "Supersonic Milestones" },
    { target: 32, suffix: "+", label: "Successful Takeoffs" },
    { target: 99, suffix: "%", label: "Flight Success Rate" },
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full bg-black py-32 px-[15px] md-tablet:px-[18px] mobile:px-[18px] mobile:py-20 border-t border-white/5 z-10 overflow-hidden"
      aria-label="About Viktor"
    >
      <div className="mx-auto max-w-[1340px]">
        
        {/* Section Header */}
        <div className="mb-20">
          <span className="text-[10px] tracking-[4px] uppercase font-semibold text-[#F598F2] mb-6 block">
            03 / ABOUT
          </span>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-[1.2fr_1fr] gap-20 tablet:gap-10 mobile:grid-cols-1 mobile:gap-12">
          
          {/* Left Column: Bold Statement & Interactive 3D Airplane */}
          <div className="about-vision flex flex-col justify-start">
            <h2 className="text-4xl md-tablet:text-3xl mobile:text-2xl leading-[1.1] uppercase font-medium tracking-tight text-white mb-8">
              Blending aerodynamic fluidity with high-precision jet mechanics.
            </h2>
            <p className="text-base leading-7 text-white/70 max-w-[520px] tracking-[-0.14px] mb-8">
              Viktor is a multi-disciplinary designer and developer crafting elite digital systems. Inspired by supersonic aerodynamic efficiency, structural jet mechanics, and elite modern styling, we compile websites that break sound barriers.
            </p>
            
            {/* Interactive Floating 3D Airplane Render */}
            <div className="about-airplane-container relative w-full max-w-[360px] aspect-[4/3] mt-6 pointer-events-none select-none flex items-center justify-center">
              <img
                src="/images/airplane_render.png"
                alt="Interactive 3D jet rendering"
                className="about-airplane w-full h-full object-contain filter drop-shadow-[0_15px_35px_rgba(245,152,242,0.18)]"
                style={{ transform: "scaleX(-1) rotate(-8deg)" }}
              />
            </div>
          </div>

          {/* Right Column: Stats Grid & Summary */}
          <div className="flex flex-col justify-between gap-12">
            
            {/* Description Block */}
            <p className="text-sm leading-6 text-white/50 tracking-[-0.14px] max-w-[480px]">
              Every project is treated as an aeronautical prototype: strategic trajectory maps, flawless cockpit typography grids, and micro-animations calibrated for zero aerodynamic drag.
            </p>

            {/* Statistics Matrix */}
            <div className="stats-container grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="stat-card border border-white/10 p-6 flex flex-col justify-between aspect-square mobile:aspect-[4/3] group hover:border-[#F598F2]/30 transition-colors duration-400"
                >
                  <span className="text-[10px] tracking-[2px] uppercase font-mono font-medium text-white/45 group-hover:text-[#F598F2] transition-colors">
                    {stat.label}
                  </span>
                  {/* Dynamic counting text element */}
                  <span
                    className="stat-number text-5xl md-tablet:text-4xl mobile:text-3xl font-medium text-white uppercase tracking-tighter"
                    data-target={stat.target}
                    data-suffix={stat.suffix}
                  >
                    0{stat.suffix}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
