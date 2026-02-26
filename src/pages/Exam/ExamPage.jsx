import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../../components/ui";
import { DOMAINS } from "../../data/mock";
import { useAuth } from "../../hooks/authContext";
import { useExamSession } from "../../hooks/useExamSession";
import { requestExamFullscreen, useProctoringLite } from "../../hooks/useProctoringLite";

export default function ExamPage({ examConfig, setCurrentPage: _setCurrentPage, onSubmitAttempt }) {
  const navigate = useNavigate();
  const params = useParams();
  const { user } = useAuth();
  const examId = examConfig?.exam?.id || params.examId;
  const mode = examConfig?.mode || "practice";

  const {
    exam,
    questions,
    status,
    currentQuestionIndex,
    answers,
    flagged,
    remainingSeconds,
    violationsCount,
    writingText,
    planningNotes,
    setWritingText,
    setPlanningNotes,
    answerQuestion,
    toggleFlag,
    goToQuestion,
    next,
    prev,
    submit,
    terminate,
    incrementViolation,
  } = useExamSession({ examId, userId: user?.email || "guest", mode, initialStatus: "in_progress" });

  const [showViolation, setShowViolation] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [showFullscreenBlocker, setShowFullscreenBlocker] = useState(false);
  const reviewModalRef = useRef(null);
  const lastActiveRef = useRef(null);
  const reviewTitleId = useId();

  const domain = DOMAINS.find((d) => d.id === exam?.domain);
  const isWriting = exam?.domain === "writing";
  const q = questions[currentQuestionIndex];

  useProctoringLite({
    enabled: status === "in_progress" && mode === "simulation",
    requireFullscreen: mode === "simulation",
    onViolation: () => {
      incrementViolation("VIOLATION");
      setShowViolation(true);
      window.setTimeout(() => setShowViolation(false), 3000);
    },
    onFullscreenExit: () => setShowFullscreenBlocker(true),
  });

  const reviewDialogOpen = showReview || status === "expired";

  useEffect(() => {
    if (!reviewDialogOpen) return undefined;
    lastActiveRef.current = document.activeElement;
    const node = reviewModalRef.current;
    const focusable = node?.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])');
    focusable?.[0]?.focus();

    const onKeyDown = (e) => {
      if (e.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      lastActiveRef.current?.focus?.();
    };
  }, [reviewDialogOpen]);

  if (!exam) return null;

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const handleSubmit = () => {
    const attemptId = submit();
    if (!attemptId) return;
    if (onSubmitAttempt) {
      onSubmitAttempt({ exam, mode, answers, questions, writingText, violations: violationsCount, attemptId });
      return;
    }
    navigate(`/results/${attemptId}`);
  };

  const handleTerminate = () => {
    const attemptId = terminate("manual");
    if (!attemptId) return;
    setShowFullscreenBlocker(false);
    if (onSubmitAttempt) {
      onSubmitAttempt({ exam, mode, answers, questions, writingText, violations: violationsCount, attemptId, terminated: true });
      return;
    }
    navigate(`/results/${attemptId}`);
  };

  const isLowTime = remainingSeconds < 120;
  const answeredCount = Object.keys(answers).length + (writingText.length > 0 ? 1 : 0);

  return (
    <div className={`min-h-screen ${mode === "simulation" ? "bg-[#F8F9FC]" : "bg-[#FAFBFE]"}`}>
      <AnimatePresence>
        {showViolation && (
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            className="fixed top-0 left-0 right-0 z-50 bg-[#EF4444] text-white text-center py-3 text-sm font-semibold shadow-lg"
          >
            Tab switch detected! Violation #{violationsCount} recorded. Please stay on the exam page.
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`fixed top-0 left-0 right-0 z-40 ${mode === "simulation" ? "bg-white border-b border-[#E4E8F1]" : "bg-white/90 backdrop-blur-xl border-b border-[#E4E8F1]"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <span className="text-lg">{domain?.icon}</span>
              <div>
                <span className="text-sm font-semibold text-[#1A1F36]">{exam.title}</span>
                <span className="text-xs text-[#9CA3C4] ml-2">Year {exam.grade}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-mono font-bold ${isLowTime ? "bg-[#FEF2F2] text-[#EF4444] animate-pulse" : "bg-[#F4F6FC] text-[#1A1F36]"}`}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {formatTime(remainingSeconds)}
              </div>

              {violationsCount > 0 && (
                <div className="px-2 py-1 rounded-lg bg-[#FEF2F2] text-[#EF4444] text-xs font-semibold">
                  {violationsCount} violation{violationsCount > 1 ? "s" : ""}
                </div>
              )}

              <Button variant="secondary" size="sm" onClick={() => setShowReview(true)}>
                Review & Submit
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-20 pb-8 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {isWriting ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E4E8F1] p-6 shadow-sm">
              <h3 className="text-sm font-semibold text-[#FF7A5C] mb-2">Writing Prompt</h3>
              <p className="text-base text-[#1A1F36] leading-relaxed">{q?.prompt || q?.text}</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl border border-[#E4E8F1] p-5 shadow-sm">
                  <h4 className="text-sm font-semibold text-[#1A1F36] mb-2">Planning Notes</h4>
                  <p className="text-xs text-[#9CA3C4] mb-3">Optional - jot down your ideas</p>
                  <textarea
                    value={planningNotes}
                    onChange={(e) => setPlanningNotes(e.target.value)}
                    className="w-full h-48 p-3 rounded-xl border-2 border-[#E4E8F1] focus:border-[#4F6EF7] focus:outline-none text-sm text-[#1A1F36] resize-none"
                    placeholder="Plan your structure here..."
                  />
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl border border-[#E4E8F1] p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-semibold text-[#1A1F36]">Your Response</h4>
                    <span className="text-xs font-medium text-[#6B7194]">
                      {writingText.split(/\s+/).filter(Boolean).length} words
                    </span>
                  </div>
                  <textarea
                    value={writingText}
                    onChange={(e) => {
                      setWritingText(e.target.value);
                      answerQuestion(q?.id || "writing", e.target.value);
                    }}
                    className="w-full h-96 p-4 rounded-xl border-2 border-[#E4E8F1] focus:border-[#4F6EF7] focus:outline-none text-sm text-[#1A1F36] resize-none leading-relaxed"
                    placeholder="Begin writing your response here..."
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1 order-2 lg:order-1">
              <div className="bg-white rounded-2xl border border-[#E4E8F1] p-4 shadow-sm sticky top-20">
                <h4 className="text-xs font-semibold text-[#9CA3C4] uppercase tracking-wider mb-3">Questions</h4>
                <div className="grid grid-cols-5 lg:grid-cols-3 gap-2">
                  {questions.map((qq, i) => (
                    <button
                      key={qq.id}
                      onClick={() => goToQuestion(i)}
                      aria-label={`Question ${i + 1}${flagged.has(qq.id) ? ", flagged" : ""}`}
                      aria-current={i === currentQuestionIndex ? "true" : undefined}
                      className={`w-full aspect-square rounded-lg flex items-center justify-center text-sm font-semibold transition-all ${
                        i === currentQuestionIndex
                          ? "bg-[#4F6EF7] text-white ring-2 ring-[#4F6EF7]/30"
                          : answers[qq.id] !== undefined
                            ? "bg-[#10B981] text-white"
                            : flagged.has(qq.id)
                              ? "bg-[#FEF3C7] text-[#F59E0B] border border-[#F59E0B]"
                              : "bg-[#F4F6FC] text-[#6B7194] hover:bg-[#E8EDFE]"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <div className="mt-4 space-y-1.5 text-xs text-[#9CA3C4]">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-[#10B981]" /> Answered</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-[#4F6EF7]" /> Current</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-[#FEF3C7] border border-[#F59E0B]" /> Flagged</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-[#F4F6FC]" /> Unanswered</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 order-1 lg:order-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestionIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-2xl border border-[#E4E8F1] p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-[#9CA3C4]">Question {currentQuestionIndex + 1} of {questions.length}</span>
                    <button
                      onClick={() => toggleFlag(q.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        flagged.has(q.id) ? "bg-[#FEF3C7] text-[#F59E0B]" : "bg-[#F4F6FC] text-[#6B7194] hover:bg-[#FEF3C7] hover:text-[#F59E0B]"
                      }`}
                    >
                      <svg className="w-3.5 h-3.5" fill={flagged.has(q.id) ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" /></svg>
                      {flagged.has(q.id) ? "Flagged" : "Flag"}
                    </button>
                  </div>

                  {q.passage && (
                    <div className="mb-5 p-4 rounded-xl bg-[#FAFBFE] border border-[#E4E8F1]">
                      <div className="text-xs font-semibold text-[#9CA3C4] mb-2">Reading Passage</div>
                      <p className="text-sm text-[#6B7194] leading-relaxed">{q.passage}</p>
                    </div>
                  )}

                  <h3 className="text-base font-semibold text-[#1A1F36] mb-5">{q.text}</h3>

                  <div className="space-y-3">
                    {q.options?.map((opt, i) => (
                      <motion.button
                        key={i}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => answerQuestion(q.id, i)}
                        className={`w-full text-left px-4 py-3.5 rounded-xl border-2 transition-all flex items-center gap-3 ${
                          answers[q.id] === i
                            ? "border-[#4F6EF7] bg-[#E8EDFE] text-[#4F6EF7]"
                            : "border-[#E4E8F1] hover:border-[#C7D0E4] text-[#6B7194]"
                        }`}
                      >
                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                          answers[q.id] === i ? "bg-[#4F6EF7] text-white" : "bg-[#F4F6FC] text-[#6B7194]"
                        }`}>
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="text-sm font-medium">{opt}</span>
                      </motion.button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#E4E8F1]">
                    <Button variant="ghost" size="sm" disabled={currentQuestionIndex === 0} onClick={prev}>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                      Previous
                    </Button>

                    {currentQuestionIndex < questions.length - 1 ? (
                      <Button variant="primary" size="sm" onClick={next}>
                        Next
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      </Button>
                    ) : (
                      <Button variant="accent" size="sm" onClick={() => setShowReview(true)}>
                        Review & Submit
                      </Button>
                    )}
                  </div>

                  {mode === "practice" && answers[q.id] !== undefined && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-4 p-4 rounded-xl text-sm ${
                        answers[q.id] === q.correct
                          ? "bg-[#E6FAF4] text-[#10B981] border border-[#10B981]/20"
                          : "bg-[#FEF2F2] text-[#EF4444] border border-[#EF4444]/20"
                      }`}
                    >
                      {answers[q.id] === q.correct
                        ? "Correct! Well done!"
                        : `Not quite - the correct answer is ${String.fromCharCode(65 + q.correct)}. ${q.options[q.correct]}`}
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {reviewDialogOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              ref={reviewModalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={reviewTitleId}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8"
            >
              <h3 id={reviewTitleId} className="text-xl font-bold text-[#1A1F36] mb-2">Review Submission</h3>
              <p className="text-sm text-[#6B7194] mb-6">Check your progress before submitting.</p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 rounded-xl bg-[#E6FAF4]"><div className="text-2xl font-bold text-[#10B981]">{answeredCount}</div><div className="text-xs text-[#10B981] font-medium">Answered</div></div>
                <div className="text-center p-3 rounded-xl bg-[#F4F6FC]"><div className="text-2xl font-bold text-[#6B7194]">{questions.length - answeredCount}</div><div className="text-xs text-[#6B7194] font-medium">Unanswered</div></div>
                <div className="text-center p-3 rounded-xl bg-[#FEF3C7]"><div className="text-2xl font-bold text-[#F59E0B]">{flagged.size}</div><div className="text-xs text-[#F59E0B] font-medium">Flagged</div></div>
              </div>

              {remainingSeconds > 0 && answeredCount < questions.length && !isWriting && (
                <div className="mb-4 p-3 rounded-xl bg-[#FEF3C7] text-sm text-[#92400E]">
                  You still have unanswered questions and {formatTime(remainingSeconds)} remaining.
                </div>
              )}

              <div className="flex gap-3">
                <Button variant="ghost" size="md" className="flex-1" onClick={() => setShowReview(false)}>Go Back</Button>
                <Button variant="primary" size="md" className="flex-1" onClick={handleSubmit}>Submit Exam</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFullscreenBlocker && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} className="bg-white rounded-2xl p-6 w-full max-w-md">
              <h3 className="text-lg font-bold text-[#1A1F36] mb-2">Return to Fullscreen</h3>
              <p className="text-sm text-[#6B7194] mb-4">Simulation mode requires fullscreen. Return to fullscreen to continue or terminate this attempt.</p>
              <div className="flex gap-3">
                <Button variant="ghost" size="md" className="flex-1" onClick={handleTerminate}>Terminate</Button>
                <Button variant="primary" size="md" className="flex-1" onClick={async () => {
                  const ok = await requestExamFullscreen();
                  if (ok) setShowFullscreenBlocker(false);
                }}>Return</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
