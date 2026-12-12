"use client";

import React, { useState } from "react";
import { ArrowDownLeft, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoundedButton from "@/components/RoundedButton";
import { PROFILE, assetPath } from "@/data/portfolio";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    topic: "AI / Full-Stack Project",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    setSending(true);
    setError("");

    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${PROFILE.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            _replyto: form.email,
            _subject: `Portfolio Inquiry from ${form.name}${
              form.organization ? ` (${form.organization})` : ""
            }`,
            organization: form.organization || "Not specified",
            message: form.message,
            _template: "table",
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Failed to send");
      }

      setSubmitted(true);
    } catch {
      setError(
        `Could not send automatically. Please email ${PROFILE.email} directly.`
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#1C1D20] text-white overflow-x-hidden">
      <Header light />

      <section className="max-w-6xl mx-auto px-5 sm:px-8 md:px-16 pt-10 sm:pt-14 md:pt-20 pb-20 sm:pb-24">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border border-white/20 shrink-0">
              <img
                src={assetPath("/images/mohit-portrait.jpg")}
                alt={PROFILE.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-[4.5rem] font-normal tracking-tight leading-[1.05]">
              Let&apos;s build something
              <br />
              together
            </h1>
          </div>
          <ArrowDownLeft className="hidden md:block w-9 h-9 text-white/60 mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mt-16 pt-12 border-t border-white/15">
          {/* Inquiry Form */}
          <div className="lg:col-span-8">
            {submitted ? (
              <div className="p-10 rounded-2xl bg-[#24262B] border border-white/10 space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#455CE9]" />
                <h2 className="text-2xl font-normal">
                  Message received, {form.name || "friend"}.
                </h2>
                <p className="text-white/70 text-sm leading-relaxed">
                  Thanks for reaching out. You can also connect directly at{" "}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-white underline"
                  >
                    {PROFILE.email}
                  </a>
                  .
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      organization: "",
                      topic: "AI / Full-Stack Project",
                      message: "",
                    });
                  }}
                  className="text-sm text-[#7C8FFF] hover:underline cursor-pointer bg-transparent border-none p-0"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-0">
                <div className="py-8 border-b border-white/15">
                  <label className="flex items-baseline gap-6 text-lg md:text-xl">
                    <span className="text-xs text-white/40 w-6">01</span>
                    <span className="w-full">
                      <span className="block mb-3">What&apos;s your name?</span>
                      <input
                        required
                        type="text"
                        placeholder="John Doe *"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="w-full bg-transparent border-none outline-none text-white placeholder:text-white/30 text-base md:text-lg"
                      />
                    </span>
                  </label>
                </div>

                <div className="py-8 border-b border-white/15">
                  <label className="flex items-baseline gap-6 text-lg md:text-xl">
                    <span className="text-xs text-white/40 w-6">02</span>
                    <span className="w-full">
                      <span className="block mb-3">What&apos;s your email?</span>
                      <input
                        required
                        type="email"
                        placeholder="john@example.com *"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="w-full bg-transparent border-none outline-none text-white placeholder:text-white/30 text-base md:text-lg"
                      />
                    </span>
                  </label>
                </div>

                <div className="py-8 border-b border-white/15">
                  <label className="flex items-baseline gap-6 text-lg md:text-xl">
                    <span className="text-xs text-white/40 w-6">03</span>
                    <span className="w-full">
                      <span className="block mb-3">
                        What&apos;s the name of your organization or venture?
                      </span>
                      <input
                        type="text"
                        placeholder="S&M Industries, Startup, etc."
                        value={form.organization}
                        onChange={(e) =>
                          setForm({ ...form, organization: e.target.value })
                        }
                        className="w-full bg-transparent border-none outline-none text-white placeholder:text-white/30 text-base md:text-lg"
                      />
                    </span>
                  </label>
                </div>

                <div className="py-8 border-b border-white/15">
                  <label className="flex items-baseline gap-6 text-lg md:text-xl">
                    <span className="text-xs text-white/40 w-6">04</span>
                    <span className="w-full">
                      <span className="block mb-3">Your message</span>
                      <textarea
                        required
                        rows={4}
                        placeholder="Tell me about your idea, internship/role, or collaboration..."
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        className="w-full bg-transparent border-none outline-none text-white placeholder:text-white/30 text-base md:text-lg resize-none"
                      />
                    </span>
                  </label>
                </div>

                {error && (
                  <p className="pt-6 text-sm text-red-400">{error}</p>
                )}

                <div className="pt-10 flex justify-end">
                  <RoundedButton
                    type="submit"
                    backgroundColor="#334BD3"
                    className="w-36 h-36 md:w-44 md:h-44 bg-[#455CE9] border-none text-white text-base"
                  >
                    {sending ? "Sending..." : "Send it!"}
                  </RoundedButton>
                </div>
              </form>
            )}
          </div>

          {/* Sidebar Contact Details */}
          <div className="lg:col-span-4 space-y-10 text-sm">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40 mb-3">
                Contact Details
              </p>
              <div className="space-y-2 text-white/90">
                <p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:text-[#7C8FFF] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/15 bg-white/[0.04]">
              <img
                src={assetPath("/images/sm-industries.jpg")}
                alt={PROFILE.venture}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#7C8FFF] mb-1">
                  {PROFILE.venture}
                </p>
                <p className="text-xs text-white/80 italic leading-relaxed">
                  &ldquo;{PROFILE.ventureQuote}&rdquo;
                </p>
              </div>
            </div>

            <a
              href="https://my2004.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-white/15 hover:border-red-500/60 transition-colors bg-white/[0.04] p-3.5"
            >
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-white p-1.5 shrink-0">
                <img
                  src={assetPath("/images/portfolio-qr.png")}
                  alt="Scan QR for my2004.vercel.app"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-red-400 mb-1">
                  Scan Portfolio QR
                </p>
                <p className="text-xs text-white/85">my2004.vercel.app</p>
              </div>
            </a>

            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40 mb-3">
                Venture &amp; Location
              </p>
              <p className="text-white/90">{PROFILE.venture}</p>
              <p className="text-white/60 mt-1">{PROFILE.location}</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
