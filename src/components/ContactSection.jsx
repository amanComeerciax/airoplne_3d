"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ContactSection() {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const footer = containerRef.current;
    if (!footer) return;

    // Massive "LET'S FLY" scaling and slide-up entrance
    gsap.fromTo(
      footer.querySelector(".contact-fly"),
      { opacity: 0, y: 60, scale: 0.93 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.4,
        ease: "power4.out",
        scrollTrigger: {
          trigger: footer.querySelector(".contact-fly"),
          start: "top 90%",
          toggleActions: "play none none none",
        },
      }
    );

    // Staggered Social Links Reveal
    gsap.fromTo(
      footer.querySelectorAll(".social-link"),
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footer.querySelector(".footer-bottom"),
          start: "top 95%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const socialLinks = [
    { label: "LinkedIn", href: "#" },
    { label: "Twitter", href: "#" },
    { label: "Dribbble", href: "#" },
    { label: "Instagram", href: "#" },
  ];

  return (
    <footer
      id="contact"
      ref={containerRef}
      className="relative w-full bg-black/75 backdrop-blur-[1px] pt-32 pb-16 px-[15px] md-tablet:px-[18px] mobile:px-[18px] mobile:pt-20 border-t border-white/5 z-10 overflow-hidden"
      aria-label="Contact and Footer"
    >
      <div className="mx-auto max-w-[1340px] flex flex-col justify-between min-h-[50vh]">
        
        {/* Section Header */}
        <div>
          <span className="text-[10px] tracking-[4px] uppercase font-semibold text-[#F598F2] mb-12 block">
            04 / CONTACT
          </span>
        </div>

        {/* Massive Call To Action */}
        <div className="my-auto">
          <div className="contact-fly origin-left inline-block mb-8">
            <a
              href="mailto:amanmemon0014@gmail.com"
              className="group inline-block text-[120px] md-tablet:text-8xl mobile:text-5xl font-medium uppercase tracking-tight text-white hover:text-[#F598F2] transition-colors duration-500 leading-none"
            >
              LET'S FLY
              <span className="text-[#F598F2] group-hover:text-white transition-colors duration-500">
                .
              </span>
            </a>
          </div>
          <br />
          <a
            href="mailto:amanmemon0014@gmail.com"
            className="nav-link-underline text-3xl md-tablet:text-2xl mobile:text-lg font-medium text-white/70 hover:text-white transition-colors"
          >
            amanmemon0014@gmail.com
          </a>
        </div>

        {/* Footer Sub-Links & Copyright */}
        <div className="footer-bottom flex justify-between items-end border-t border-white/10 pt-16 mt-20 min-[810px]:flex-row flex-col gap-8">
          {/* Social Channels */}
          <div className="flex gap-8 mobile:flex-wrap mobile:gap-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="social-link nav-link-underline text-xs uppercase font-medium tracking-[-0.12px] text-white/50 hover:text-white transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Credits & Timezone */}
          <div className="text-right min-[810px]:text-right text-left w-full min-[810px]:w-auto">
            <span className="text-[10px] uppercase tracking-[1px] font-mono text-white/35 block mb-1">
              ENGINEERED FOR FLIGHT BY VIKTOR // PILOT IN COMMAND
            </span>
            <span className="text-[10px] uppercase tracking-[1px] font-mono text-white/35 block">
              © 2026 VIKTOR. ALL RIGHTS RESERVED
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
