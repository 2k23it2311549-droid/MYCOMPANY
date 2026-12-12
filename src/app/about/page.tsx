"use client";

import React from "react";
import { ArrowDownRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoundedButton from "@/components/RoundedButton";
import { usePageTransition } from "@/components/TransitionContext";
import { PROFILE, assetPath } from "@/data/portfolio";

export default function AboutPage() {
  const { navigate } = usePageTransition();

  return (
    <main className="min-h-screen bg-white text-[#1C1D20] overflow-x-hidden">
      <Header />

      {/* Top Editorial Statement */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 md:px-16 pt-12 sm:pt-16 md:pt-24 pb-16 sm:pb-20">
        <h1 className="text-4xl sm:text-6xl md:text-[4.75rem] font-normal tracking-tight leading-[1.06] max-w-4xl">
          Engineering AI systems today, building{" "}
          <span className="text-[#455CE9]">{PROFILE.venture}</span> for
          tomorrow.
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mt-16 pt-12 border-t border-[rgba(28,29,32,0.14)] items-start">
          <div className="md:col-span-5 space-y-6">
            <ArrowDownRight className="w-7 h-7 text-[#1C1D20]/60" />
            <p className="text-base md:text-lg leading-relaxed text-[#4E5156]">
              I&apos;m <strong className="text-[#1C1D20] font-medium">Mohit Yadav</strong>, a B.Tech Information Technology student at Pranveer Singh Institute of Technology, Kanpur (2023–2027). I specialize in Python, Machine Learning, Generative AI, and full-stack engineering with React.js, Node.js, Express.js, and MongoDB.
            </p>
            <p className="text-base md:text-lg leading-relaxed text-[#4E5156]">
              Beyond writing code, I&apos;m deeply driven by entrepreneurship. My long-term vision is{" "}
              <strong className="text-[#1C1D20] font-medium">
                {PROFILE.venture}
              </strong>{" "}
              — a technology venture dedicated to turning applied AI and clean software architecture into real-world products.
            </p>

            <div className="pt-4">
              <RoundedButton
                onClick={() => navigate("/contact", "Contact")}
                backgroundColor="#455CE9"
                className="px-8 py-4 bg-[#1C1D20] text-white border-none text-sm"
              >
                Start a conversation
              </RoundedButton>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="aspect-[4/4.2] max-w-md ml-auto rounded-2xl overflow-hidden bg-[#F3F4F6] border border-[rgba(28,29,32,0.08)]">
              <img
                src={assetPath("/images/mohit-portrait.jpg")}
                alt={PROFILE.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 md:px-16 py-12 sm:py-16 border-t border-[rgba(28,29,32,0.14)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Experience */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E7175] mb-6">
              Experience
            </p>
            {PROFILE.experience.map((exp, i) => (
              <div key={i} className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <h2 className="text-2xl font-normal">{exp.role}</h2>
                  <span className="text-sm text-[#6E7175]">{exp.period}</span>
                </div>
                <p className="text-[#455CE9] font-medium">{exp.company}</p>
                <ul className="space-y-2.5 text-sm text-[#4E5156] leading-relaxed">
                  {exp.points.map((pt, j) => (
                    <li key={j} className="flex gap-2.5">
                      <span className="text-[#455CE9]">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E7175] mb-6">
              Education
            </p>
            <div className="space-y-6">
              {PROFILE.education.map((edu, i) => (
                <div
                  key={i}
                  className="pb-5 border-b border-[rgba(28,29,32,0.1)] last:border-none"
                >
                  <div className="flex justify-between items-baseline gap-4">
                    <h3 className="text-lg font-medium">{edu.degree}</h3>
                    <span className="text-xs text-[#6E7175] shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-[#4E5156] mt-1">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-[#455CE9] mt-1 font-medium">
                    {edu.score}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Achievements */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 md:px-16 py-12 sm:py-16 pb-20 sm:pb-28 border-t border-[rgba(28,29,32,0.14)]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E7175] mb-8">
          Technical Capabilities
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {PROFILE.skillGroups.map((group) => (
            <div key={group.title} className="space-y-4">
              <h3 className="text-xl font-normal">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1.5 rounded-full border border-[rgba(28,29,32,0.14)] text-[#1C1D20]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-12 border-t border-[rgba(28,29,32,0.14)]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E7175] mb-6">
            Certifications &amp; Milestones
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROFILE.achievements.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[#F6F7F8] text-sm leading-relaxed text-[#1C1D20]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
