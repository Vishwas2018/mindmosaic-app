import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Badge, Button } from "../../components/ui";
import { useAuth } from "../../hooks/authContext";
import { DOMAINS, GRADES, MOCK_ATTEMPTS, MOCK_EXAMS, TOPICS } from "../../data/mock";
import { motionTokens } from "../../styles/motion";

export default function ExamHubPage({ setCurrentPage, setExamConfig, onStartExamConfig }) {
  const { isLoggedIn } = useAuth();
  const [examMode, setExamMode] = useState(null);
  const [filters, setFilters] = useState({ grade: null, domain: null, topic: null });
  const [showRulesFor, setShowRulesFor] = useState(null);

  const filteredExams = MOCK_EXAMS.filter((exam) => {
    if (!isLoggedIn && !exam.isFree) return false;
    if (examMode === null) return false;
    if (filters.grade && exam.grade !== filters.grade) return false;
    if (filters.domain && exam.domain !== filters.domain) return false;
    if (filters.topic && exam.topic !== filters.topic) return false;
    return true;
  });

  const availableTopics = filters.domain ? TOPICS[filters.domain] || [] : [];

  const handleConfirmStart = () => {
    const nextConfig = { exam: showRulesFor, mode: examMode };
    setExamConfig(nextConfig);
    setShowRulesFor(null);
    if (onStartExamConfig) onStartExamConfig(nextConfig);
    else setCurrentPage("exam");
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">
            Assessment Workspace
          </div>
          <div className="mt-4 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">Exam Hub</h1>
              <p className="mt-2 text-sm md:text-base text-slate-600">
                {isLoggedIn
                  ? "Choose a mode and continue focused practice or simulation sessions."
                  : "Explore free sample assessments before creating an account."}
              </p>
            </div>
            {isLoggedIn && (
              <div className="grid grid-cols-2 gap-3 sm:w-auto w-full max-w-sm">
                <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <div className="text-xs text-slate-500">Modes</div>
                  <div className="text-lg font-semibold text-slate-900">2</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <div className="text-xs text-slate-500">Library</div>
                  <div className="text-lg font-semibold text-slate-900">{MOCK_EXAMS.length}</div>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {examMode === null ? (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.05 }} className="mt-8 grid md:grid-cols-2 gap-5">
            <ModeCard
              title="Practice Mode"
              subtitle="Learning-first"
              description="Immediate feedback, explanations, and flexible pacing for targeted improvement."
              icon="??"
              features={["Instant feedback", "Review as you go", "Flag questions", "Saved progress"]}
              accent="indigo"
              onClick={() => setExamMode("practice")}
            />
            <ModeCard
              title="Simulation Mode"
              subtitle="Exam conditions"
              description="Timed, distraction-minimized sessions designed to mirror real test conditions."
              icon="??"
              features={["Countdown timer", "Fullscreen prompts", "Violation logging", "Formal flow"]}
              accent="amber"
              onClick={() => setExamMode("simulation")}
            />
          </motion.div>
        ) : (
          <>
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex items-center gap-3">
              <button
                onClick={() => {
                  setExamMode(null);
                  setFilters({ grade: null, domain: null, topic: null });
                }}
                className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors"
                aria-label="Back to mode selection"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <div className={`px-3 py-1.5 rounded-lg text-sm font-semibold border ${examMode === "practice" ? "bg-indigo-50 text-indigo-700 border-indigo-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>
                {examMode === "practice" ? "Practice Mode" : "Simulation Mode"}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mt-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="text-sm font-semibold text-slate-900">Filter Assessments</h3>
                {(filters.grade || filters.domain || filters.topic) && (
                  <button onClick={() => setFilters({ grade: null, domain: null, topic: null })} className="text-xs font-medium text-slate-500 hover:text-rose-600">
                    Clear all
                  </button>
                )}
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <FilterGroup label="Year Level">
                  {GRADES.map((g) => (
                    <Chip
                      key={g}
                      active={filters.grade === g}
                      onClick={() => setFilters((prev) => ({ ...prev, grade: prev.grade === g ? null : g }))}
                    >
                      Yr {g}
                    </Chip>
                  ))}
                </FilterGroup>

                <FilterGroup label="Domain">
                  {DOMAINS.map((d) => (
                    <Chip
                      key={d.id}
                      active={filters.domain === d.id}
                      onClick={() => setFilters((prev) => ({ ...prev, domain: prev.domain === d.id ? null : d.id, topic: null }))}
                    >
                      <span>{d.icon}</span>
                      {d.label}
                    </Chip>
                  ))}
                </FilterGroup>

                {availableTopics.length > 0 && (
                  <FilterGroup label="Topic">
                    {availableTopics.map((t) => (
                      <Chip
                        key={t}
                        active={filters.topic === t}
                        onClick={() => setFilters((prev) => ({ ...prev, topic: prev.topic === t ? null : t }))}
                      >
                        {t}
                      </Chip>
                    ))}
                  </FilterGroup>
                )}
              </div>
            </motion.div>

            <div className="mt-6">
              {filteredExams.length > 0 ? (
                <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <AnimatePresence>
                    {filteredExams.map((exam, i) => (
                      <ExamCard key={exam.id} exam={exam} index={i} mode={examMode} onStart={() => setShowRulesFor(exam)} />
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                  <div className="mx-auto w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center mb-4">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.5 5.5a7.5 7.5 0 0011.15 11.15z" /></svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">No assessments match these filters</h3>
                  <p className="mt-2 text-sm text-slate-500">Adjust your filter selections or clear them to browse the full assessment library.</p>
                  <div className="mt-4">
                    <Button variant="secondary" size="sm" onClick={() => setFilters({ grade: null, domain: null, topic: null })}>Clear Filters</Button>
                  </div>
                </motion.div>
              )}
            </div>
          </>
        )}
      </div>

      <AnimatePresence>
        {showRulesFor && (
          <RulesModal exam={showRulesFor} mode={examMode} onConfirm={handleConfirmStart} onClose={() => setShowRulesFor(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterGroup({ label, children }) {
  return (
    <div>
      <div className="text-xs font-semibold tracking-wide uppercase text-slate-500 mb-2">{label}</div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
        active ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
      }`}
    >
      {children}
    </button>
  );
}

function ModeCard({ title, subtitle, description, icon, features, accent, onClick }) {
  const theme =
    accent === "indigo"
      ? {
          iconWrap: "bg-indigo-600 text-white",
          accentText: "text-indigo-700",
          accentBorder: "hover:border-indigo-300",
          accentBg: "bg-indigo-50",
        }
      : {
          iconWrap: "bg-amber-500 text-slate-900",
          accentText: "text-amber-700",
          accentBorder: "hover:border-amber-300",
          accentBg: "bg-amber-50",
        };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.995 }}
      className={`text-left rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all ${theme.accentBorder}`}
    >
      <div className={`w-12 h-12 rounded-xl ${theme.iconWrap} flex items-center justify-center text-xl mb-4`}>{icon}</div>
      <div className="text-xs font-semibold tracking-wide uppercase text-slate-500">{subtitle}</div>
      <h3 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{description}</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {features.map((f) => (
          <div key={f} className={`rounded-lg ${theme.accentBg} px-3 py-2 text-xs font-medium ${theme.accentText}`}>
            {f}
          </div>
        ))}
      </div>
      <div className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${theme.accentText}`}>
        Continue
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </div>
    </motion.button>
  );
}

function ExamCard({ exam, index, mode, onStart }) {
  const domain = DOMAINS.find((d) => d.id === exam.domain);
  const attempt = MOCK_ATTEMPTS.find((a) => a.examId === exam.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25, delay: index * 0.03 }}
      whileHover={{ y: -2 }}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden"
    >
      <div className="h-1" style={{ backgroundColor: domain?.color }} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-base">{domain?.icon}</span>
            <Badge color={domain?.color} bgColor={domain?.bgColor}>{domain?.label}</Badge>
          </div>
          <span className="text-xs font-medium text-slate-500 whitespace-nowrap">Year {exam.grade}</span>
        </div>

        <h4 className="text-base font-semibold tracking-tight text-slate-900">{exam.title}</h4>
        <p className="text-xs text-slate-500 mt-1">{exam.topic}</p>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600">
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">{exam.duration} min</div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">{exam.questions} {exam.questions === 1 ? "prompt" : "questions"}</div>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <Badge>{exam.difficulty}</Badge>
          {exam.isFree && <span className="text-xs font-semibold text-emerald-600">Free sample</span>}
        </div>

        {attempt && (
          <div className={`mt-3 px-3 py-2 rounded-lg text-xs font-medium border ${attempt.status === "completed" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-amber-50 text-amber-700 border-amber-100"}`}>
            {attempt.status === "completed" ? `Completed: ${attempt.score}/${attempt.total}` : "Previously terminated"}
          </div>
        )}

        <Button variant={mode === "practice" ? "primary" : "accent"} size="md" className="w-full mt-4" onClick={onStart}>
          {mode === "practice" ? "Start Practice" : "Begin Simulation"}
        </Button>
      </div>
    </motion.div>
  );
}

function RulesModal({ exam, mode, onConfirm, onClose }) {
  const [agreed, setAgreed] = useState(false);
  const dialogTitleId = "rules-modal-title";
  const domain = DOMAINS.find((d) => d.id === exam.domain);

  const practiceRules = [
    "You can pause and resume at any time",
    "Immediate feedback is available after each question",
    "Wrong answers do not incur penalties in practice mode",
    "Flag questions for later review",
    "Progress is saved automatically",
  ];

  const simulationRules = [
    `This assessment has a time limit of ${exam.duration} minutes`,
    "Fullscreen mode may be required",
    "Tab switching and window changes are recorded",
    "Copy, paste, and right-click are disabled during the assessment",
    "Exiting early may mark the attempt as terminated",
    "Use a stable connection before starting",
    "Answers are auto-saved as you progress",
  ];

  const rules = mode === "practice" ? practiceRules : simulationRules;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 12 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={dialogTitleId}
        transition={{ duration: motionTokens.duration.modal, ease: motionTokens.easing.standard }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-xl border border-slate-200 overflow-hidden"
      >
        <div className={`p-5 ${mode === "simulation" ? "bg-amber-50 border-b border-amber-100" : "bg-indigo-50 border-b border-indigo-100"}`}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${mode === "simulation" ? "bg-amber-500/15" : "bg-indigo-500/15"}`}>{domain?.icon}</div>
              <div className="min-w-0">
                <h3 id={dialogTitleId} className="text-base font-semibold text-slate-900 truncate">{exam.title}</h3>
                <p className="text-xs text-slate-500">{domain?.label} • Year {exam.grade}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-white text-slate-500 hover:text-slate-900" aria-label="Close">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2 mb-5 text-xs text-slate-600">
            <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5">{exam.duration} minutes</span>
            <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5">{exam.questions} {exam.questions === 1 ? "writing prompt" : "questions"}</span>
            <span className={`rounded-lg px-3 py-1.5 border ${mode === "practice" ? "bg-indigo-50 border-indigo-100 text-indigo-700" : "bg-amber-50 border-amber-100 text-amber-700"}`}>{mode === "practice" ? "Practice" : "Simulation"}</span>
          </div>

          <h4 className="text-sm font-semibold text-slate-900 mb-3">{mode === "practice" ? "Practice Guidelines" : "Assessment Conditions"}</h4>
          <div className="space-y-2.5 mb-6">
            {rules.map((rule, i) => (
              <div key={rule} className="flex items-start gap-3 text-sm text-slate-600">
                <div className={`mt-0.5 w-5 h-5 rounded-full text-[11px] font-semibold flex items-center justify-center text-white ${mode === "practice" ? "bg-indigo-600" : "bg-amber-500"}`}>{i + 1}</div>
                <span className="leading-relaxed">{rule}</span>
              </div>
            ))}
          </div>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm text-slate-600">I understand the {mode === "practice" ? "guidelines" : "conditions"} and I am ready to begin.</span>
          </label>
        </div>

        <div className="px-6 pb-6 flex gap-3">
          <Button variant="ghost" size="md" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button variant={mode === "practice" ? "primary" : "accent"} size="md" className="flex-1" disabled={!agreed} onClick={onConfirm}>
            {mode === "practice" ? "Start Practice" : "Begin Simulation"}
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
