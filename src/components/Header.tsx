"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "./Magnetic";
import RoundedButton from "./RoundedButton";
import { usePageTransition } from "./TransitionContext";
import { PROFILE } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header({ light = false }: { light?: boolean }) {
  const pathname = usePathname();
  const { navigate } = usePageTransition();
  const [isOpen, setIsOpen] = useState(false);
  const [showFloatingBtn, setShowFloatingBtn] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const curvePathRef = useRef<SVGPathElement>(null);
  const linksRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: "top -120",
      onEnter: () => setShowFloatingBtn(true),
      onLeaveBack: () => setShowFloatingBtn(false),
    });

    return () => trigger.kill();
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    const path = curvePathRef.current;
    if (!drawer || !path) return;

    const h = window.innerHeight;
    const initialPath = `M100 0 L100 ${h} Q-100 ${h / 2} 100 0`;
    const targetPath = `M100 0 L100 ${h} Q100 ${h / 2} 100 0`;

    if (isOpen) {
      gsap.set(drawer, { display: "flex" });
      gsap.fromTo(
        drawer,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.75, ease: "power4.inOut" }
      );
      gsap.fromTo(
        path,
        { attr: { d: initialPath } },
        { attr: { d: targetPath }, duration: 0.85, ease: "power4.inOut" }
      );
      gsap.fromTo(
        linksRef.current.filter(Boolean),
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          delay: 0.2,
          ease: "power3.out",
        }
      );
    } else {
      gsap.to(drawer, {
        xPercent: 100,
        duration: 0.65,
        ease: "power4.inOut",
        onComplete: () => {
          gsap.set(drawer, { display: "none" });
        },
      });
      gsap.to(path, {
        attr: { d: initialPath },
        duration: 0.65,
        ease: "power4.inOut",
      });
    }
  }, [isOpen]);

  const textColor = light ? "text-white" : "text-[#1C1D20]";
  const dotColor = light ? "bg-white" : "bg-[#1C1D20]";

  return (
    <>
      <header
        ref={headerRef}
        className={`relative z-40 w-full flex items-center justify-between px-5 sm:px-8 md:px-12 py-5 sm:py-7 text-sm sm:text-[15px] font-normal ${textColor}`}
      >
        <Magnetic strength={0.2}>
          <button
            onClick={() => navigate("/")}
            className="group flex items-center gap-1.5 cursor-pointer bg-transparent border-none text-inherit p-0"
          >
            <span className="inline-block transition-transform duration-500 group-hover:rotate-[360deg]">
              ©
            </span>
            <span className="relative overflow-hidden inline-flex h-5 items-center">
              <span className="inline-block transition-transform duration-500 group-hover:-translate-x-full">
                Code by {PROFILE.shortName}
              </span>
              <span className="absolute left-full inline-block whitespace-nowrap transition-transform duration-500 group-hover:-translate-x-full">
                {PROFILE.venture}
              </span>
            </span>
          </button>
        </Magnetic>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-9">
          {NAV_ITEMS.slice(1).map((item) => {
            const active = pathname === item.href;
            return (
              <Magnetic key={item.href} strength={0.3}>
                <button
                  onClick={() => navigate(item.href, item.label)}
                  className="group relative flex flex-col items-center cursor-pointer bg-transparent border-none text-inherit p-1"
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute -bottom-2 w-1.5 h-1.5 rounded-full ${dotColor} transition-transform duration-300 ${
                      active ? "scale-100" : "scale-0 group-hover:scale-100"
                    }`}
                  />
                </button>
              </Magnetic>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden flex items-center gap-2 cursor-pointer bg-transparent border-none text-inherit"
        >
          <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
          <span>Menu</span>
        </button>
      </header>

      {/* Floating Scroll-Triggered Hamburger Button */}
      <div
        className={`fixed top-4 right-4 md:top-6 md:right-10 z-50 transition-all duration-500 ${
          showFloatingBtn || isOpen
            ? "scale-100 opacity-100 pointer-events-auto"
            : "scale-0 opacity-0 pointer-events-none"
        }`}
      >
        <RoundedButton
          onClick={() => setIsOpen((prev) => !prev)}
          backgroundColor={isOpen ? "#455CE9" : "#455CE9"}
          className={`w-14 h-14 md:w-20 md:h-20 border-none shadow-2xl ${
            isOpen ? "bg-[#455CE9]" : "bg-[#1C1D20]"
          }`}
          strength={0.3}
        >
          <div className="relative w-7 h-5 flex flex-col justify-center items-center">
            <span
              className={`block w-6 h-[1.5px] bg-white transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-[1px]" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`block w-6 h-[1.5px] bg-white transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-[0.5px]" : "translate-y-1.5"
              }`}
            />
          </div>
        </RoundedButton>
      </div>

      {/* Curved SVG Slide-Out Navigation Drawer */}
      <div
        ref={drawerRef}
        style={{ display: "none" }}
        className="fixed top-0 right-0 h-screen w-full sm:w-[460px] bg-[#1C1D20] text-white z-[45] flex-col justify-between p-10 md:p-16 shadow-2xl"
      >
        {/* Left Morphing SVG Curve */}
        <svg className="hidden sm:block absolute top-0 -left-[99px] w-[100px] h-full pointer-events-none fill-[#1C1D20]">
          <path ref={curvePathRef} d="M100 0 L100 1000 Q-100 500 100 0" />
        </svg>

        <div className="mt-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 border-b border-white/15 pb-4 mb-8">
            Navigation
          </p>
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item, idx) => {
              const active = pathname === item.href;
              return (
                <Magnetic key={item.href} strength={0.2}>
                  <button
                    ref={(el) => {
                      linksRef.current[idx] = el;
                    }}
                    onClick={() => {
                      setIsOpen(false);
                      navigate(item.href, item.label);
                    }}
                    className="group flex items-center gap-4 text-left text-4xl md:text-5xl font-normal tracking-tight py-2 cursor-pointer bg-transparent border-none text-white"
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full bg-white transition-transform duration-300 ${
                        active ? "scale-100" : "scale-0 group-hover:scale-100"
                      }`}
                    />
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      {item.label}
                    </span>
                  </button>
                </Magnetic>
              );
            })}
          </div>
        </div>

        <div className="border-t border-white/15 pt-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-4">
            Venture & Socials
          </p>
          <div className="flex flex-wrap gap-6 text-sm text-white/80">
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-white transition-colors"
            >
              Email
            </a>
            <a
              href="https://github.com/2k23it2311549-droid"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <span className="text-white/50">{PROFILE.venture}</span>
          </div>
        </div>
      </div>

      {/* Backdrop when drawer open */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[42] transition-opacity"
        />
      )}
    </>
  );
}
