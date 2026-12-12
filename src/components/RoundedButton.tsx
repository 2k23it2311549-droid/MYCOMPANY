"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import Magnetic from "./Magnetic";

interface RoundedButtonProps {
  children: React.ReactNode;
  backgroundColor?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  strength?: number;
}

export default function RoundedButton({
  children,
  backgroundColor = "#455CE9",
  className = "",
  onClick,
  type = "button",
  strength = 0.35,
}: RoundedButtonProps) {
  const circleRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const circle = circleRef.current;
    if (!circle) return;

    timelineRef.current = gsap.timeline({ paused: true });
    timelineRef.current
      .to(
        circle,
        { top: "-25%", width: "150%", duration: 0.4, ease: "power3.in" },
        "enter"
      )
      .to(
        circle,
        { top: "-150%", width: "125%", duration: 0.25 },
        "exit"
      );

    return () => {
      timelineRef.current?.kill();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timelineRef.current?.tweenFromTo("enter", "exit");
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      timelineRef.current?.play();
    }, 300);
  };

  return (
    <Magnetic strength={strength}>
      <button
        type={type}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`relative overflow-hidden cursor-pointer flex items-center justify-center rounded-full border border-[rgba(28,29,32,0.2)] transition-colors duration-300 ${className}`}
      >
        <span className="relative z-10 transition-colors duration-300">
          {children}
        </span>
        <div
          ref={circleRef}
          style={{ backgroundColor }}
          className="w-full h-[150%] absolute rounded-full top-full left-1/2 -translate-x-1/2 pointer-events-none"
        />
      </button>
    </Magnetic>
  );
}
