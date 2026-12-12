"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownLeft } from "lucide-react";
import Magnetic from "./Magnetic";
import RoundedButton from "./RoundedButton";
import { usePageTransition } from "./TransitionContext";
import { PROFILE, assetPath } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const { navigate } = usePageTransition();
  const containerRef = useRef<HTMLElement>(null);
  const buttonWrapperRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const btnWrap = buttonWrapperRef.current;
    const arrow = arrowRef.current;
    if (!container || !btnWrap) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(
        btnWrap,
        { x: -90 },
        {
          x: 0,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    });

    const ctx = gsap.context(() => {
      if (arrow) {
        gsap.fromTo(
          arrow,
          { rotate: 20 },
          {
            rotate: 0,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "center bottom",
              scrub: true,
            },
          }
        );
      }
    }, containerRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <footer
      ref={containerRef}
      className="relative bg-[#1C1D20] text-white pt-20 sm:pt-28 md:pt-36 pb-28 md:pb-24 px-5 sm:px-8 md:px-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Headline Row */}
        <div className="relative border-b border-white/15 pb-16 md:pb-24">
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="flex items-center gap-4 md:gap-6">
                <div className="w-14 h-14 md:w-20 md:h-20 rounded-full overflow-hidden border border-white/20 shrink-0 bg-[#2a2b2f]">
                  <img
                    src={assetPath("/images/mohit-portrait.jpg")}
                    alt={PROFILE.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h2 className="text-5xl sm:text-7xl md:text-[5.5rem] font-normal tracking-tight leading-[1.02]">
                  Let&apos;s work
                </h2>
              </div>
              <h2 className="text-5xl sm:text-7xl md:text-[5.5rem] font-normal tracking-tight leading-[1.02] mt-1">
                together
              </h2>
            </div>

            <ArrowDownLeft
              ref={arrowRef}
              className="w-7 h-7 md:w-9 md:h-9 text-white/70 shrink-0 mt-4"
            />
          </div>

          {/* Floating Magnetic Get in touch Circle */}
          <div
            ref={buttonWrapperRef}
            className="mt-10 md:mt-0 md:absolute md:right-12 md:-bottom-[76px] z-10"
          >
            <RoundedButton
              onClick={() => navigate("/contact", "Contact")}
              backgroundColor="#334BD3"
              className="w-36 h-36 md:w-44 md:h-44 bg-[#455CE9] border-none text-white text-base font-normal shadow-2xl"
              strength={0.35}
            >
              Get in touch
            </RoundedButton>
          </div>
        </div>

        {/* Contact Pill & S&M Industries Motivational Quote */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mt-14 md:mt-20">
          <RoundedButton
            onClick={() => {
              window.location.href = `mailto:${PROFILE.email}`;
            }}
            backgroundColor="#455CE9"
            className="px-5 sm:px-7 py-3.5 sm:py-4 border border-white/20 text-white text-xs sm:text-sm md:text-base self-start break-all sm:break-normal"
            strength={0.2}
          >
            {PROFILE.email}
          </RoundedButton>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-4 bg-white/[0.04] border border-white/15 rounded-2xl p-3.5 pr-5 max-w-md">
              <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-white/15">
                <img
                  src={assetPath("/images/sm-industries.jpg")}
                  alt={PROFILE.venture}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#7C8FFF] mb-1">
                  {PROFILE.venture}
                </p>
                <p className="text-xs sm:text-sm text-white/85 italic leading-snug">
                  &ldquo;{PROFILE.ventureQuote}&rdquo;
                </p>
              </div>
            </div>

            <a
              href="https://my2004.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 bg-white/[0.04] border border-white/15 hover:border-red-500/60 transition-colors rounded-2xl p-2.5 pr-4"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-white p-1 shrink-0">
                <img
                  src={assetPath("/images/portfolio-qr.png")}
                  alt="Scan QR for my2004.vercel.app"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-red-400">
                  Scan &amp; Share
                </p>
                <p className="text-xs text-white/85 mt-0.5">my2004.vercel.app</p>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8 mt-20 pt-8 border-t border-white/10 text-sm">
          <div className="flex flex-wrap gap-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40 mb-2">
                Version
              </p>
              <p className="text-white/90">2026 © Edition · {PROFILE.venture}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40 mb-2">
                Local Time
              </p>
              <p className="text-white/90">{localTime || "IST"}</p>
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/40 mb-2">
              Socials
            </p>
            <div className="flex items-center gap-6">
              <Magnetic strength={0.25}>
                <a
                  href="https://github.com/2k23it2311549-droid"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Email
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <button
                  onClick={() => navigate("/about", "About")}
                  className="text-white/90 hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 text-sm whitespace-nowrap"
                >
                  S&amp;M Industries
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
