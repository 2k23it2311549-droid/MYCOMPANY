"use client";

import React, { useEffect } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { Project } from "@/data/portfolio";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#1C1D20] text-white rounded-2xl p-5 sm:p-7 md:p-10 shadow-2xl border border-white/10 max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-[#455CE9] transition-colors flex items-center justify-center cursor-pointer border-none text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-full h-40 sm:h-48 md:h-56 rounded-xl overflow-hidden mb-5 sm:mb-6 border border-white/10">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-white/50 mb-4">
          <span>{project.category}</span>
          <span>•</span>
          <span>{project.year}</span>
          <span>•</span>
          <span className="text-[#7C8FFF]">{project.metrics}</span>
        </div>

        <h3 className="text-3xl md:text-4xl font-normal tracking-tight">
          {project.title}
        </h3>
        <p className="text-white/70 text-lg mt-1">{project.subtitle}</p>

        <p className="mt-6 text-white/85 leading-relaxed text-[15px]">
          {project.summary}
        </p>

        <div className="mt-7">
          <p className="text-xs uppercase tracking-[0.18em] text-white/40 mb-3">
            Key Engineering Highlights
          </p>
          <ul className="space-y-2.5 text-sm text-white/80">
            {project.highlights.map((item, i) => (
              <li key={i} className="flex gap-3 leading-relaxed">
                <span className="text-[#455CE9] mt-1">●</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-xs px-3 py-1.5 rounded-full bg-white/10 text-white/90"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-[#7C8FFF] hover:underline"
            >
              Visit <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
