"use client";

import React, { useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoundedButton from "@/components/RoundedButton";
import ProjectModal from "@/components/ProjectModal";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { PROJECTS, Project } from "@/data/portfolio";

const FILTERS = ["All", "AI & ML", "Full-Stack", "Venture"] as const;

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [modal, setModal] = useState({ active: false, index: 0 });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <main className="min-h-screen bg-white text-[#1C1D20] overflow-x-hidden">
      <Header />

      <section className="max-w-6xl mx-auto px-5 sm:px-8 md:px-16 pt-12 sm:pt-16 md:pt-24 pb-20 sm:pb-24">
        <h1 className="text-4xl sm:text-6xl md:text-[5.25rem] font-normal tracking-tight leading-[1.06] max-w-4xl">
          Creating next-level AI &amp; digital products
        </h1>

        {/* Filter Pills + View Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-6 mt-14 mb-16">
          <div className="flex flex-wrap gap-3">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <RoundedButton
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  backgroundColor="#455CE9"
                  className={`px-7 py-3.5 text-sm md:text-base ${
                    isActive
                      ? "bg-[#1C1D20] text-white border-[#1C1D20]"
                      : "bg-white text-[#1C1D20] hover:text-white"
                  }`}
                  strength={0.2}
                >
                  {filter}
                </RoundedButton>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={`w-12 h-12 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                viewMode === "list"
                  ? "bg-[#1C1D20] text-white border-[#1C1D20]"
                  : "border-[rgba(28,29,32,0.2)] text-[#1C1D20]"
              }`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`w-12 h-12 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                viewMode === "grid"
                  ? "bg-[#1C1D20] text-white border-[#1C1D20]"
                  : "border-[rgba(28,29,32,0.2)] text-[#1C1D20]"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* List View */}
        {viewMode === "list" ? (
          <div className="border-t border-[rgba(28,29,32,0.14)]">
            {filtered.map((project, index) => (
              <div
                key={project.slug}
                onMouseEnter={() => setModal({ active: true, index })}
                onMouseLeave={() => setModal({ active: false, index })}
                onClick={() => setSelectedProject(project)}
                className="group flex flex-col sm:flex-row sm:items-center justify-between py-10 px-2 md:px-6 border-b border-[rgba(28,29,32,0.14)] cursor-pointer transition-opacity duration-300 hover:opacity-65"
              >
                <div className="transition-transform duration-300 group-hover:-translate-x-2">
                  <h2 className="text-3xl sm:text-5xl font-normal tracking-tight">
                    {project.title}
                  </h2>
                  <p className="text-sm text-[#6E7175] mt-1">
                    {project.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-8 mt-3 sm:mt-0 text-sm md:text-base transition-transform duration-300 group-hover:translate-x-2">
                  <span>{project.services}</span>
                  <span className="text-[#6E7175]">{project.year}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {filtered.map((project) => (
              <div
                key={project.slug}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer"
              >
                <div
                  style={{ backgroundColor: project.color }}
                  className="relative aspect-[4/3] rounded-xl p-8 md:p-10 flex flex-col justify-between text-white overflow-hidden transition-transform duration-500 group-hover:scale-[0.98]"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/45" />

                  <div className="relative z-10 flex justify-between text-xs uppercase tracking-[0.18em] text-white/75">
                    <span>{project.category}</span>
                    <span>{project.metrics}</span>
                  </div>
                  <div className="relative z-10 mt-auto mb-3">
                    <h2 className="text-3xl md:text-4xl font-normal tracking-tight">
                      {project.title}
                    </h2>
                    <p className="text-white/80 mt-2 text-sm md:text-base">
                      {project.subtitle}
                    </p>
                  </div>
                  <div className="relative z-10 flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/15"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center mt-4 px-1">
                  <span className="text-xl font-normal">{project.title}</span>
                  <span className="text-sm text-[#6E7175]">
                    {project.services} · {project.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <ProjectModal modal={modal} projects={filtered} />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <Footer />
    </main>
  );
}
