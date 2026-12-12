"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Project } from "@/data/portfolio";

interface ProjectModalProps {
  modal: { active: boolean; index: number };
  projects: Project[];
}

export default function ProjectModal({ modal, projects }: ProjectModalProps) {
  const { active, index } = modal;
  const modalContainer = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const cursorLabel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const xMoveContainer = gsap.quickTo(modalContainer.current, "left", {
      duration: 0.75,
      ease: "power3",
    });
    const yMoveContainer = gsap.quickTo(modalContainer.current, "top", {
      duration: 0.75,
      ease: "power3",
    });
    const xMoveCursor = gsap.quickTo(cursor.current, "left", {
      duration: 0.45,
      ease: "power3",
    });
    const yMoveCursor = gsap.quickTo(cursor.current, "top", {
      duration: 0.45,
      ease: "power3",
    });
    const xMoveCursorLabel = gsap.quickTo(cursorLabel.current, "left", {
      duration: 0.4,
      ease: "power3",
    });
    const yMoveCursorLabel = gsap.quickTo(cursorLabel.current, "top", {
      duration: 0.4,
      ease: "power3",
    });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      xMoveContainer(clientX);
      yMoveContainer(clientY);
      xMoveCursor(clientX);
      yMoveCursor(clientY);
      xMoveCursorLabel(clientX);
      yMoveCursorLabel(clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const targets = [
      modalContainer.current,
      cursor.current,
      cursorLabel.current,
    ];
    if (active) {
      gsap.to(targets, {
        scale: 1,
        duration: 0.35,
        ease: "power3.out",
      });
    } else {
      gsap.to(targets, {
        scale: 0,
        duration: 0.3,
        ease: "power3.in",
      });
    }
  }, [active]);

  return (
    <>
      {/* Floating Preview Card */}
      <div
        ref={modalContainer}
        style={{ transform: "translate(-50%, -50%) scale(0)" }}
        className="hidden md:block fixed w-[380px] h-[300px] pointer-events-none overflow-hidden z-30 rounded-lg shadow-2xl"
      >
        <div
          style={{
            transform: `translateY(${-index * 100}%)`,
            transition: "transform 0.55s cubic-bezier(0.76, 0, 0.24, 1)",
          }}
          className="w-full h-full"
        >
          {projects.map((project) => (
            <div
              key={project.slug}
              style={{ backgroundColor: project.color }}
              className="relative w-full h-full flex flex-col justify-between p-7 text-white shrink-0 overflow-hidden"
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/45" />

              <div className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-white/75">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>

              <div className="relative z-10 mt-auto mb-3">
                <div
                  style={{ borderColor: project.accent }}
                  className="border-l-2 pl-4"
                >
                  <p className="text-2xl font-normal tracking-tight">
                    {project.title}
                  </p>
                  <p className="text-sm text-white/80 mt-1">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Blue Cursor Circle */}
      <div
        ref={cursor}
        style={{ transform: "translate(-50%, -50%) scale(0)" }}
        className="hidden md:flex fixed w-20 h-20 rounded-full bg-[#455CE9] pointer-events-none z-30 items-center justify-center"
      />
      <div
        ref={cursorLabel}
        style={{ transform: "translate(-50%, -50%) scale(0)" }}
        className="hidden md:flex fixed w-20 h-20 rounded-full pointer-events-none z-30 items-center justify-center text-white text-sm font-normal"
      >
        View
      </div>
    </>
  );
}
