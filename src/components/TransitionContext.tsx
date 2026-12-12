"use client";

import React, { createContext, useContext, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";

interface TransitionContextValue {
  navigate: (href: string, label?: string) => void;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigate: () => {},
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

const ROUTE_LABELS: Record<string, string> = {
  "/": "Home",
  "/work": "Work",
  "/about": "About",
  "/contact": "Contact",
};

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const isAnimating = useRef(false);

  const navigate = (href: string, customLabel?: string) => {
    if (isAnimating.current) return;
    if (window.location.pathname === href) return;

    const overlay = overlayRef.current;
    const textEl = labelRef.current;
    if (!overlay || !textEl) {
      router.push(href);
      return;
    }

    isAnimating.current = true;
    setLabel(customLabel || ROUTE_LABELS[href] || "Mohit Yadav");

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating.current = false;
      },
    });

    tl.set(overlay, { yPercent: 100, display: "flex" })
      .set(textEl, { opacity: 0, y: 20 })
      .to(overlay, {
        yPercent: 0,
        duration: 0.55,
        ease: "power4.inOut",
      })
      .to(
        textEl,
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "power3.out",
        },
        "-=0.2"
      )
      .call(() => {
        router.push(href);
        window.scrollTo(0, 0);
      })
      .to(textEl, {
        opacity: 0,
        y: -20,
        duration: 0.25,
        delay: 0.15,
        ease: "power3.in",
      })
      .to(overlay, {
        yPercent: -100,
        duration: 0.65,
        ease: "power4.inOut",
      })
      .set(overlay, { display: "none" });
  };

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div
        ref={overlayRef}
        style={{ display: "none" }}
        className="fixed inset-0 z-[990] bg-[#141517] text-white items-center justify-center pointer-events-none"
      >
        <div
          ref={labelRef}
          className="flex items-center gap-3 text-4xl md:text-5xl font-normal tracking-tight"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-white inline-block" />
          <span>{label}</span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
