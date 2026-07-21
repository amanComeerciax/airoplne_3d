"use client";

import React, { useState, useEffect, useRef } from "react";

export default function TakeoffSection() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      
      // Calculate section's top offset relative to document
      const sectionTop = rect.top + scrollTop;
      const sectionHeight = rect.height;
      const windowHeight = window.innerHeight;

      // How far down the section we have scrolled
      const scrollPosition = scrollTop - sectionTop;
      const totalScrollable = sectionHeight - windowHeight;

      if (totalScrollable <= 0) return;

      const rawProgress = scrollPosition / totalScrollable;
      setProgress(Math.max(0, Math.min(1, rawProgress)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Map progress to plane motion (Start visible at absolute bottom-left corner, fly to top-right corner)
  // Because the parent sticky div is centered, (0, 0) is the center of the screen.
  const translateX = -40 + progress * 110; // -40vw (bottom-left edge) to 70vw (offscreen top-right)
  const translateY = 35 - progress * 105; // 35vh (bottom edge) to -70vh (offscreen top-right)
  const scale = 0.35 + progress * 1.25; // scale 0.35 to 1.6
  const rotation = -15 + progress * 10; // angled pointing up-right along the flight path

  // Background sky opacity (starts fully visible, fades out at the very end to black for section transition)
  const bgOpacity = progress > 0.85 ? Math.max(0, 1 - (progress - 0.85) / 0.15) : 1;

  // Text opacity (fully visible on load, fades out as the airplane begins taking off)
  const textOpacity = progress < 0.25 ? 1 : Math.max(0, 1 - (progress - 0.25) / 0.35);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[220vh] bg-black z-10"
      aria-label="Scroll Interactive Takeoff"
    >
      {/* Sticky viewport container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Sky Background breakthrough */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity pointer-events-none duration-100"
          style={{
            backgroundImage: "url('/images/sky_background.png')",
            opacity: bgOpacity,
          }}
        />

        {/* Text Overlay */}
        <div
          className="absolute z-10 text-center max-w-xl px-6 pointer-events-none transition-all duration-100 ease-out"
          style={{
            opacity: textOpacity,
            transform: `translateY(${progress * -30}px)`,
          }}
        >
          <span className="text-[10px] tracking-[4px] uppercase font-semibold text-[#F598F2] mb-3 block animate-pulse">
            ascend to new heights
          </span>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight uppercase text-white">
            Taking projects to new altitudes.
          </h2>
        </div>

        {/* Airplane Container (Natively transparent PNG flipped to point up-right) */}
        <div
          className="absolute w-[350px] h-[350px] mobile:w-[220px] mobile:h-[220px] transition-transform duration-100 ease-out pointer-events-none z-20"
          style={{
            transform: `translate3d(${translateX}vw, ${translateY}vh, 0) scale(${scale}) rotate(${rotation}deg)`,
          }}
        >
          {/* Contrail / Smoke trails extending backwards from engines (bottom-left direction) */}
          <div
            className="absolute bg-gradient-to-tr from-transparent via-white/30 to-white/70 rounded-full"
            style={{
              left: "10%",
              top: "60%",
              width: "4px",
              height: `${progress * 500}px`,
              transform: "rotate(45deg)", // angle pointing back and down-left
              transformOrigin: "top right",
              filter: "blur(2px)",
            }}
          />

          <div
            className="absolute bg-gradient-to-tr from-transparent via-white/30 to-white/70 rounded-full"
            style={{
              left: "25%",
              top: "70%",
              width: "4px",
              height: `${progress * 500}px`,
              transform: "rotate(45deg)", // angle pointing back and down-left
              transformOrigin: "top right",
              filter: "blur(2.5px)",
            }}
          />

          {/* Horizontally flipped image container to face the flight direction (up-right) */}
          <div className="w-full h-full" style={{ transform: "scaleX(-1)" }}>
            <img
              src="/images/airplane_render.png"
              alt="Takeoff airplane rendering"
              className="w-full h-full object-contain filter drop-shadow-[0_20px_45px_rgba(0,0,0,0.35)]"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Subtle Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none z-30 opacity-40" />
      </div>
    </section>
  );
}
