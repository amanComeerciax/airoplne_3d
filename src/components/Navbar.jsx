"use client";

import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatter = new Intl.DateTimeFormat("en-GB", {
          timeZone: "America/Havana",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
        setTime(formatter.format(new Date()));
      } catch (e) {
        const formatter = new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
        setTime(formatter.format(new Date()));
      }
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { num: "01", label: "Works" },
    { num: "02", label: "Services" },
    { num: "03", label: "About" },
    { num: "04", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/15 backdrop-blur-md border-b border-white/5">
      <div className="mx-auto max-w-[1340px] py-4 px-[15px] md-tablet:py-4 md-tablet:px-[18px] mobile:py-3.5 mobile:px-[18px]">
        <div className="flex justify-between items-center">
          {/* Left Side: Desktop navigation / Mobile Toggle */}
          <nav className="flex items-center" aria-label="Main Navigation">
            {/* Desktop / Tablet Links */}
            <div className="hidden min-[810px]:flex items-center gap-9 md-tablet:gap-4">
              {navItems.map((item) => (
                <a
                  key={item.num}
                  href={`#${item.label.toLowerCase()}`}
                  className="nav-link-underline flex items-baseline gap-1 text-white hover:text-white/80 transition-colors py-1"
                >
                  <span className="text-[8px] leading-3 tracking-[-0.08px] font-medium uppercase opacity-55">
                    {item.num} /
                  </span>
                  <span className="text-xs leading-4 tracking-[-0.12px] font-medium uppercase">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="hidden max-[809.98px]:block text-xs leading-4 tracking-[-0.12px] font-medium uppercase text-white hover:text-[#F598F2] transition-colors focus:outline-none py-1"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-panel"
            >
              {isOpen ? "Close" : "Menu"}
            </button>
          </nav>

          {/* Right Side: Contact info & Live clock */}
          <div className="flex items-center gap-8 mobile:gap-4 text-right">
            <a
              href="mailto:amanmemon0014@gmail.com"
              className="text-xs leading-4 tracking-[-0.12px] font-medium uppercase text-white hover:text-[#F598F2] transition-colors"
            >
              amanmemon0014@gmail.com
            </a>
            <span
              className="text-xs leading-4 tracking-[-0.12px] font-medium uppercase opacity-65 min-w-[90px] text-right font-mono"
              aria-live="polite"
              aria-label="Current Havana Time"
            >
              CUP {time || "00:00:00"}
            </span>
          </div>
        </div>

        {/* Mobile Navigation Drawer Panel */}
        <div
          id="mobile-nav-panel"
          className={`hidden max-[809.98px]:grid transition-[grid-template-rows,opacity] duration-[420ms] ease-[var(--ease-spring)] ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden">
            <nav className="flex flex-col gap-6 pt-8 pb-4">
              {navItems.map((item) => (
                <a
                  key={item.num}
                  href={`#${item.label.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-baseline gap-2 text-white hover:text-[#F598F2] transition-colors py-1 group"
                >
                  <span className="text-[10px] leading-4 tracking-[-0.1px] font-medium uppercase opacity-45 group-hover:opacity-100 transition-opacity">
                    {item.num} /
                  </span>
                  <span className="text-[28px] leading-8 tracking-[-0.84px] font-medium uppercase">
                    {item.label}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
