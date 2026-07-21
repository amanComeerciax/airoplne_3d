"use client";

import React, { useState, useEffect, useRef } from "react";

export default function Hero() {
  const originalUrls = [
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260629_030107_874273ea-684a-4e90-bb96-8fdfde48d53d.mp4",
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260629_032424_3c9c2a9d-807b-4482-80e6-dd6d9dfd4545.mp4",
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260627_094019_4214ea73-b963-46a4-8327-61489192de99.mp4",
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [videoSrcs, setVideoSrcs] = useState(originalUrls);
  const [isRevealed, setIsRevealed] = useState(false);
  
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  // Preloading Videos into memory as object URLs
  useEffect(() => {
    const objectUrls = [];

    originalUrls.forEach((url, index) => {
      fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error("Video download failed");
          return res.blob();
        })
        .then((blob) => {
          const objUrl = URL.createObjectURL(blob);
          objectUrls[index] = objUrl;
          setVideoSrcs((prev) => {
            const next = [...prev];
            next[index] = objUrl;
            return next;
          });
        })
        .catch((err) => {
          console.error("Fallback to original CloudFront source for video " + index, err);
        });
    });

    return () => {
      objectUrls.forEach((objUrl) => {
        if (objUrl) URL.revokeObjectURL(objUrl);
      });
    };
  }, []);

  // Scroll logic to switch active index based on scroll position in this section
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      
      const sectionTop = rect.top + scrollTop;
      const sectionHeight = rect.height;
      const windowHeight = window.innerHeight;

      const scrollPosition = scrollTop - sectionTop;
      const totalScrollable = sectionHeight - windowHeight;

      if (totalScrollable <= 0) return;

      const progress = Math.max(0, Math.min(1, scrollPosition / totalScrollable));

      // Switch active index based on scroll thresholds
      if (progress < 0.33) {
        setActiveIndex(0);
      } else if (progress < 0.66) {
        setActiveIndex(1);
      } else {
        setActiveIndex(2);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for Content Reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 } // Trigger earlier when section top enters
    );

    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    return () => {
      if (contentRef.current) {
        observer.unobserve(contentRef.current);
      }
    };
  }, []);

  const activeDotColor = activeIndex === 0 ? "#F598F2" : "#ffffff";
  const activeDotShadow =
    activeIndex === 0
      ? "0 0 12px #F598F2, 0 0 4px #F598F2"
      : "0 0 12px #ffffff, 0 0 4px #ffffff";

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[300vh] bg-black z-10"
      aria-label="Interactive Video Portfolio Showcase"
    >
      {/* Sticky viewport frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-end">
        
        {/* Background Videos Stack */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0" aria-hidden="true">
          {videoSrcs.map((src, index) => (
            <video
              key={index}
              src={src}
              autoPlay
              muted
              loop
              playsInline
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ease-in-out ${
                activeIndex === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          {/* Subtle Dark Overlay */}
          <div className="absolute inset-0 bg-black/15 z-[1]" />
        </div>

        {/* Hero Content Layer */}
        <div
          ref={contentRef}
          className="relative z-[2] mx-auto w-full max-w-[1340px] h-full flex flex-col justify-end items-end gap-[150px] pt-[190px] pb-[60px] px-[15px] md-tablet:px-[18px] md-tablet:pb-[52px] mobile:justify-end mobile:items-start mobile:gap-[72px] mobile:pt-[140px] mobile:px-[18px] mobile:pb-11"
        >
          
          {/* Section 1: Availability Banner (Switcher buttons removed as requested) */}
          <div className="w-full flex justify-between items-start mobile:flex-col mobile:items-start mobile:gap-7">
            {/* Empty Left column for spacing where buttons used to be */}
            <div className="flex-[4] hidden min-[810px]:block" />

            {/* Availability Status (Right Column) */}
            <div className="flex-1 flex justify-end mobile:justify-start items-center gap-2">
              <span
                className="w-[7px] h-[7px] rounded-full dot-pulse transition-all duration-[400ms]"
                style={{
                  backgroundColor: activeDotColor,
                  boxShadow: activeDotShadow,
                }}
                aria-hidden="true"
              />
              <span className="text-xs leading-4 tracking-[-0.12px] font-medium uppercase text-white">
                Available for work
              </span>
            </div>
          </div>

          {/* Section 2: Name + CTA */}
          <div className="w-full flex items-end justify-between md-tablet:gap-[28px] mobile:flex-col mobile:items-start mobile:gap-8">
            {/* Viktor Name (Left Column) */}
            <div className="flex-[2] select-none">
              <h2
                className={`reveal-up text-[200px] leading-[81%] tracking-[-6px] md-tablet:text-[129.6px] md-tablet:leading-[113.4px] md-tablet:tracking-[-7.7px] mobile:text-[clamp(68px,21vw,80px)] mobile:leading-[96px] mobile:tracking-[-4.8px] font-medium uppercase text-white ${
                  isRevealed ? "is-revealed" : ""
                }`}
              >
                Viktor
                <span
                  className="transition-colors duration-[1200ms] ease-in-out"
                  style={{ color: activeIndex === 0 ? "#F598F2" : "#ffffff" }}
                >
                  .
                </span>
              </h2>
            </div>

            {/* Paragraph and Button (Right Column) */}
            <div className="flex-1 pl-[50px] md-tablet:pl-6 mobile:pl-0 flex flex-col items-start gap-6">
              <p
                className={`reveal-right text-base leading-6 tracking-[-0.16px] font-medium text-white/95 mobile:max-w-[420px] ${
                  isRevealed ? "is-revealed" : ""
                }`}
              >
                I engineer high-performance brands and fast-loading web applications built to take flight. By merging aerodynamics, typography, and interactive development, I construct digital runway systems that elevate brands to new altitudes.
              </p>
              <button
                className={`reveal-right cta-button group relative px-7 py-3 border border-white text-white rounded-none cursor-pointer overflow-hidden ${
                  isRevealed ? "is-revealed" : ""
                }`}
                style={{ animationDelay: isRevealed ? "0.08s" : "0s" }}
              >
                <span className="relative z-10 block text-xs leading-4 tracking-[-0.12px] font-semibold lowercase transition-colors duration-400 group-hover:text-black select-none">
                  start takeoff
                </span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
