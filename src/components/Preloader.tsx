"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const WORDS = [
  "नमस्ते",
  "Hello",
  "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ",
  "નમસ્તે",
  "নমস্কার",
  "नमस्कार",
  "வணக்கம்",
  "నమస్కారం",
  "ನಮಸ್ಕಾರ",
  "നമസ്കാരം",
  "ନମସ୍କାର",
  "নমস্কাৰ",
  "آداب",
  "नमो नमः",
];

export default function Preloader() {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const hasPlayed = sessionStorage.getItem("mohit-preloader-played");
    if (hasPlayed) {
      setDone(true);
      return;
    }

    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }, []);

  useEffect(() => {
    if (done || dimensions.width === 0) return;

    if (index < WORDS.length - 1) {
      const timeout = setTimeout(
        () => {
          setIndex((prev) => prev + 1);
        },
        index === 0 ? 600 : 120
      );
      return () => clearTimeout(timeout);
    } else {
      const exitTimer = setTimeout(() => {
        const container = containerRef.current;
        const path = pathRef.current;
        if (!container || !path) {
          setDone(true);
          return;
        }

        const { width, height } = dimensions;
        const targetPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height} 0 ${height} L0 0`;

        const tl = gsap.timeline({
          onComplete: () => {
            sessionStorage.setItem("mohit-preloader-played", "1");
            setDone(true);
          },
        });

        tl.to(container, {
          yPercent: -100,
          duration: 0.85,
          ease: "power4.inOut",
        });

        tl.to(
          path,
          {
            attr: { d: targetPath },
            duration: 0.85,
            ease: "power4.inOut",
          },
          0
        );
      }, 550);

      return () => clearTimeout(exitTimer);
    }
  }, [index, done, dimensions]);

  if (done || dimensions.width === 0) return null;

  const { width, height } = dimensions;
  const initialPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${
    height + 300
  } 0 ${height} L0 0`;

  const isLast = index === WORDS.length - 1;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#141517] text-white pointer-events-none px-6 text-center"
    >
      <div
        className={`relative z-10 flex items-center gap-3 md:gap-4 tracking-tight transition-all duration-200 ${
          isLast
            ? "text-6xl sm:text-7xl md:text-9xl font-bold"
            : "text-4xl md:text-5xl font-normal"
        }`}
      >
        <span
          className={`rounded-full bg-white inline-block shrink-0 ${
            isLast ? "w-3.5 h-3.5 md:w-5 md:h-5" : "w-2.5 h-2.5"
          }`}
        />
        <span>{WORDS[index]}</span>
      </div>
      <svg className="absolute top-0 left-0 w-full h-[calc(100%+300px)] pointer-events-none">
        <path
          ref={pathRef}
          d={initialPath}
          fill="#141517"
        />
      </svg>
    </div>
  );
}
