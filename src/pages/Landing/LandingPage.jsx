import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ScrollReveal } from "../../components/common/ScrollReveal";
import { Badge, Button } from "../../components/ui";
import { useAuth } from "../../hooks/authContext";
import { COLORS, TESTIMONIALS, FAQ_DATA } from "../../data/mock";
import heroKidsExam from "../../assets/hero/hero-kids-exam.webp";

export default function LandingPage({ setCurrentPage }) {
  const { isLoggedIn } = useAuth();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/80 via-white to-violet-50/50">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[78vh] md:min-h-[86vh] flex items-end md:items-center overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={heroKidsExam}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-[58%_center] md:object-center animate-heroZoom"
            loading="eager"
            decoding="async"
          />
          <motion.div style={{ y: heroY, scale: heroScale, opacity: heroOpacity }} className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-[#070b18]/70 via-[#0a1023]/56 to-[#070b18]/82" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#060915]/78 via-[#0b1020]/32 to-transparent md:to-[#090d1a]/18" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(79,110,247,0.32),transparent_52%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(255,122,92,0.18),transparent_46%)]" />
            <div
              className="absolute inset-0 opacity-[0.10]"
              style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)", backgroundSize: "26px 26px" }}
            />
          </motion.div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 md:pb-20">
          <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] gap-10 lg:gap-14 items-center">
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="inline-flex"
              >
                <Badge color="#FFFFFF" bgColor="rgba(255,255,255,0.10)">
                  Assessment Platform • Years 3-9
                </Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12 }}
                className="mt-5 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.02]"
              >
                <span className="text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.35)]">
                  Assessment prep that feels
                </span>
                <br />
                <span className="bg-gradient-to-r from-white via-[#dbe7ff] to-[#ffd8c8] bg-clip-text text-transparent">
                  calm, modern, and precise.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22 }}
                className="mt-5 text-base md:text-lg text-white/85 max-w-2xl lg:max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
              >
                Practice and simulate real assessments in a premium exam environment with focused
                UX, instant feedback, and clear results across Reading, Writing, Language
                Conventions, and Numeracy.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.32 }}
                className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setCurrentPage(isLoggedIn ? "hub" : "hub")}
                  className="shadow-[0_20px_50px_rgba(79,110,247,0.38)]"
                >
                  <span>Start Free Sample</span>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setCurrentPage("auth")}
                  className="bg-white/10 text-white border-white/20 hover:bg-white/18 hover:border-white/35 backdrop-blur-md"
                >
                  Sign In
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 justify-center lg:justify-start text-sm text-white/78"
              >
                {["No credit card", "3 free exams", "Instant results"].map((item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-emerald-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {item}
                  </span>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, x: 24 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block relative"
            >
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.55 }}
                  className="absolute -top-4 left-3 bg-white/95 rounded-2xl p-4 shadow-2xl shadow-black/15 border border-white/60 z-20 backdrop-blur"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E8EDFE] flex items-center justify-center text-lg">📖</div>
                    <div>
                      <div className="text-sm font-semibold text-[#1A1F36]">Reading Accuracy</div>
                      <div className="text-xs text-[#10B981] font-medium">+12% this week</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.7 }}
                  className="absolute -bottom-3 right-2 bg-white/95 rounded-2xl p-4 shadow-2xl shadow-black/15 border border-white/60 z-20 backdrop-blur"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FFF0EC] flex items-center justify-center text-lg">📝</div>
                    <div>
                      <div className="text-sm font-semibold text-[#1A1F36]">Simulation Ready</div>
                      <div className="text-xs text-[#FF7A5C] font-medium">Exam conditions enabled</div>
                    </div>
                  </div>
                </motion.div>

                <div className="relative rounded-[28px] border border-white/25 bg-white/10 backdrop-blur-xl shadow-[0_28px_80px_rgba(0,0,0,0.28)] p-3">
                  <div className="rounded-3xl bg-white p-6 shadow-inner shadow-indigo-100/40">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-sm font-semibold text-[#1A1F36]">Year 5 Practice Session</div>
                        <div className="text-xs text-[#6B7194] mt-0.5">Reading • Informational Texts</div>
                      </div>
                      <span className="text-xs font-semibold text-[#4F6EF7] bg-[#E8EDFE] px-2.5 py-1 rounded-full">
                        12:45 left
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-4">
                      <div className="rounded-xl bg-[#F4F6FC] p-3">
                        <div className="text-xs text-[#6B7194]">Answered</div>
                        <div className="text-lg font-bold text-[#10B981]">8</div>
                      </div>
                      <div className="rounded-xl bg-[#F4F6FC] p-3">
                        <div className="text-xs text-[#6B7194]">Flagged</div>
                        <div className="text-lg font-bold text-[#F59E0B]">2</div>
                      </div>
                      <div className="rounded-xl bg-[#F4F6FC] p-3">
                        <div className="text-xs text-[#6B7194]">Progress</div>
                        <div className="text-lg font-bold text-[#4F6EF7]">65%</div>
                      </div>
                    </div>

                    <div className="h-2 bg-[#E4E8F1] rounded-full overflow-hidden mb-4">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "65%" }}
                        transition={{ duration: 2, delay: 0.9, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-[#4F6EF7] via-[#6366F1] to-[#8B5CF6] rounded-full"
                      />
                    </div>

                    <div className="rounded-2xl border border-[#E4E8F1] bg-[#FAFBFE] p-4">
                      <div className="text-xs text-[#6B7194] mb-2">Question 3 of 5</div>
                      <div className="text-sm font-semibold text-[#1A1F36] mb-3">
                        What is the main idea of paragraph 2?
                      </div>
                      <div className="space-y-2">
                        {["The effects of climate", "How animals adapt", "Ocean temperatures", "Weather patterns"].map((opt, i) => (
                          <div
                            key={i}
                            className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                              i === 1
                                ? "border-[#4F6EF7] bg-[#E8EDFE] text-[#4F6EF7]"
                                : "border-[#E4E8F1] text-[#6B7194]"
                            }`}
                          >
                            {String.fromCharCode(65 + i)}. {opt}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <div
                          key={n}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold ${
                            n < 3
                              ? "bg-[#10B981] text-white"
                              : n === 3
                                ? "bg-[#4F6EF7] text-white ring-2 ring-[#4F6EF7]/30"
                                : "bg-[#E4E8F1] text-[#6B7194]"
                          }`}
                        >
                          {n}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="relative z-10 -mt-4 md:-mt-8 pb-6 md:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/60 bg-white/80 backdrop-blur-xl shadow-[0_12px_40px_rgba(15,23,42,0.08)] px-4 sm:px-6 py-4">
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
              <div className="text-xs font-semibold tracking-[0.12em] uppercase text-slate-500">
                Trusted Workflow For
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 flex-1">
                {["Students", "Teachers", "Parents", "Schools"].map((label) => (
                  <div
                    key={label}
                    className="h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-sm font-semibold text-slate-500"
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* How It Works */}
      <section id="how-it-works" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <Badge color={COLORS.accent} bgColor={COLORS.accentLight}>Simple & Effective</Badge>
              <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">How MindMosaic Works</h2>
              <p className="mt-4 text-xl text-slate-600 font-medium">Three simple steps to NAPLAN confidence</p>
            </div>
          </ScrollReveal>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Choose Your Path", desc: "Select Practice Mode for gamified learning or Simulation Mode for real exam conditions. Filter by year level and subject.", icon: "🎯", gradient: "from-indigo-500 to-blue-500", glow: "shadow-indigo-500/30" },
              { step: "02", title: "Take the Test", desc: "Engage with beautifully designed questions across Reading, Writing, Language Conventions, and Numeracy domains.", icon: "✏️", gradient: "from-violet-500 to-purple-500", glow: "shadow-violet-500/30" },
              { step: "03", title: "Review & Improve", desc: "Get instant results, review your answers, track progress, and identify areas for improvement over time.", icon: "📊", gradient: "from-orange-500 to-amber-500", glow: "shadow-orange-500/30" },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="relative bg-white rounded-3xl p-9 border-2 border-slate-100 shadow-xl shadow-black/[0.03] group hover:border-indigo-200 transition-all duration-300"
                >
                  <div className="absolute top-6 right-6 text-6xl font-extrabold text-slate-100 group-hover:text-indigo-100 transition-colors">{item.step}</div>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-3xl mb-6 shadow-xl ${item.glow}`}>{item.icon}</div>
                  <h3 className="text-xl font-extrabold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-base text-slate-600 leading-relaxed font-medium">{item.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 sm:py-28 bg-gradient-to-b from-white to-[#FAFBFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <Badge color={COLORS.secondary} bgColor={COLORS.secondaryLight}>Packed with Features</Badge>
              <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">Everything You Need to Excel</h2>
              <p className="mt-4 text-xl text-slate-600 font-medium">Designed with students, teachers, and parents in mind</p>
            </div>
          </ScrollReveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🎮", title: "Practice Mode", desc: "Gamified learning with instant feedback, encouragement, and progress tracking", gradient: "from-indigo-500 to-blue-500", glow: "shadow-indigo-500/30", border: "hover:border-indigo-300" },
              { icon: "📋", title: "Simulation Mode", desc: "Authentic NAPLAN conditions with timer, anti-cheat, and structured exam flow", gradient: "from-orange-500 to-amber-500", glow: "shadow-orange-500/30", border: "hover:border-orange-300" },
              { icon: "📖", title: "All 4 Domains", desc: "Reading, Writing, Language Conventions, and Numeracy — fully covered", gradient: "from-violet-500 to-purple-500", glow: "shadow-violet-500/30", border: "hover:border-violet-300" },
              { icon: "✍️", title: "Writing Module", desc: "Dedicated writing environment with rubric-based scoring and planning tools", gradient: "from-emerald-500 to-teal-500", glow: "shadow-emerald-500/30", border: "hover:border-emerald-300" },
              { icon: "📱", title: "Any Device", desc: "Beautiful experience on desktop, tablet, and mobile — practise anywhere", gradient: "from-sky-500 to-cyan-500", glow: "shadow-sky-500/30", border: "hover:border-sky-300" },
              { icon: "♿", title: "Accessible", desc: "WCAG 2.1 AA compliant — designed for every student to use comfortably", gradient: "from-rose-500 to-pink-500", glow: "shadow-rose-500/30", border: "hover:border-rose-300" },
            ].map((feat, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className={`bg-white rounded-3xl p-7 border-2 border-slate-100 ${feat.border} transition-all duration-300 shadow-lg shadow-black/[0.02] hover:shadow-xl`}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feat.gradient} flex items-center justify-center text-2xl mb-5 shadow-lg ${feat.glow}`}>{feat.icon}</div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2">{feat.title}</h3>
                  <p className="text-base text-slate-600 leading-relaxed font-medium">{feat.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <Badge color={COLORS.purple} bgColor={COLORS.purpleLight}>Trusted by Families</Badge>
              <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">What People Are Saying</h2>
            </div>
          </ScrollReveal>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl p-6 border border-[#E4E8F1] shadow-sm"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-4 h-4 text-[#F59E0B]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <p className="text-sm text-[#6B7194] leading-relaxed mb-4">&quot;{t.text}&quot;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E8EDFE] to-[#F3F0FF] flex items-center justify-center text-lg">{t.avatar}</div>
                    <div>
                      <div className="text-sm font-semibold text-[#1A1F36]">{t.name}</div>
                      <div className="text-xs text-[#9CA3C4]">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 sm:py-28 bg-gradient-to-b from-[#FAFBFE] to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <Badge>Frequently Asked</Badge>
              <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">Got Questions?</h2>
            </div>
          </ScrollReveal>

          <div className="space-y-3">
            {FAQ_DATA.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <FAQItem question={faq.q} answer={faq.a} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 rounded-[2.5rem] p-14 sm:p-20 text-center">
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                backgroundSize: "28px 28px"
              }} />
              <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-400/20 to-transparent rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-emerald-400/20 to-transparent rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-5 tracking-tight">Ready to Start Practising?</h2>
                <p className="text-white/80 text-xl max-w-lg mx-auto mb-10 font-medium">Join thousands of Australian students building NAPLAN confidence with MindMosaic.</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="accent" size="lg" onClick={() => setCurrentPage("hub")}>
                    Try Free Sample
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </Button>
                  <Button
                    size="lg"
                    onClick={() => setCurrentPage("auth")}
                    className="bg-white/15 text-white border-2 border-white/25 hover:bg-white/25 focus:ring-white"
                  >
                    Create Free Account
                  </Button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-14 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle, #818CF8 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <span className="text-white font-extrabold text-lg">M</span>
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">MindMosaic</span>
            </div>
            <div className="flex gap-6 text-sm text-white/50">
              <button className="hover:text-white/80 transition-colors">Privacy</button>
              <button className="hover:text-white/80 transition-colors">Terms</button>
              <button className="hover:text-white/80 transition-colors">Contact</button>
              <button className="hover:text-white/80 transition-colors">Help</button>
            </div>
            <p className="text-sm text-white/30">&copy; 2025 MindMosaic. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      className="bg-white rounded-xl border border-[#E4E8F1] overflow-hidden"
      whileHover={{ borderColor: "#C7D0E4" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#4F6EF7]"
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-[#1A1F36] pr-4">{question}</span>
        <motion.svg
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-5 h-5 text-[#9CA3C4] flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-6 pb-4 text-sm text-[#6B7194] leading-relaxed">{answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Auth Page ───────────────────────────────────────────────
