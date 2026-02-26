import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { Badge, Button } from "../../components/ui";
import { DOMAINS } from "../../data/mock";
import { examService } from "../../services/examService";
import { useAuth } from "../../hooks/authContext";

export default function ResultsPage(props) {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const routeAttempt = useMemo(() => {
    if (!attemptId) return null;
    return examService.getAttempt(attemptId, user?.email);
  }, [attemptId, user?.email]);

  const exam = props.exam || (routeAttempt ? examService.getExam(routeAttempt.examId) : null);
  const mode = props.mode || routeAttempt?.mode || "practice";
  const payload = routeAttempt?.payload || null;
  const answers = props.answers || payload?.answers || routeAttempt?.answers || {};
  const questions = props.questions || payload?.questions || examService.getQuestions(exam?.id) || [];
  const writingText = props.writingText || payload?.writingText || routeAttempt?.writingText || "";
  const violations = props.violations ?? payload?.violations ?? routeAttempt?.violationsCount ?? 0;
  const setCurrentPage = props.setCurrentPage || ((page) => navigate(page === "hub" ? "/hub" : "/my-results"));

  if (!exam) {
    return (
      <div className="min-h-screen bg-[#FAFBFE] pt-24 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#E4E8F1] p-6">
          <h2 className="text-lg font-bold text-[#1A1F36] mb-2">Result not found</h2>
          <Button variant="secondary" size="md" onClick={() => navigate("/my-results")}>Back to My Results</Button>
        </div>
      </div>
    );
  }

  const domain = DOMAINS.find((d) => d.id === exam.domain);
  const isWriting = exam.domain === "writing";

  let correct = 0;
  if (!isWriting) {
    questions.forEach((q) => {
      if (answers[q.id] === q.correct) correct += 1;
    });
  }
  const score = isWriting ? null : Math.round((correct / (questions.length || 1)) * 100);
  const wordCount = writingText?.split(/\s+/).filter(Boolean).length || 0;

  const rubricCategories = [
    { name: "Audience", description: "Orientation to the reader and purpose", maxScore: 6 },
    { name: "Text Structure", description: "Organisation and paragraphing", maxScore: 4 },
    { name: "Ideas", description: "Development of ideas and detail", maxScore: 5 },
    { name: "Character & Setting", description: "Creation and description", maxScore: 4 },
    { name: "Vocabulary", description: "Word choices and language features", maxScore: 5 },
    { name: "Cohesion", description: "Linking and connective devices", maxScore: 4 },
    { name: "Paragraphing", description: "Paragraph structure and segmentation", maxScore: 2 },
    { name: "Sentence Structure", description: "Variety and control of sentences", maxScore: 6 },
    { name: "Punctuation", description: "Accurate use of punctuation", maxScore: 5 },
    { name: "Spelling", description: "Accurate spelling", maxScore: 6 },
  ];

  return (
    <div className="min-h-screen bg-[#FAFBFE] pt-20 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="bg-white rounded-3xl border border-[#E4E8F1] shadow-lg shadow-black/5 overflow-hidden">
            <div className={`p-8 text-center ${
              isWriting
                ? "bg-gradient-to-br from-[#FF7A5C] to-[#F59E0B]"
                : score >= 80
                  ? "bg-gradient-to-br from-[#10B981] to-[#22D3A7]"
                  : score >= 50
                    ? "bg-gradient-to-br from-[#4F6EF7] to-[#6366F1]"
                    : "bg-gradient-to-br from-[#F59E0B] to-[#FF7A5C]"
            }`}>
              {mode === "practice" && !isWriting && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5, delay: 0.2, type: "spring" }} className="text-6xl mb-3">
                  {score >= 80 ? "??" : score >= 50 ? "??" : "??"}
                </motion.div>
              )}
              {isWriting ? (
                <>
                  <h2 className="text-2xl font-bold text-white mb-2">Writing Submitted</h2>
                  <p className="text-white/80">Your response has been submitted for rubric-based scoring</p>
                  <div className="mt-4 inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2">
                    <span className="text-white text-sm font-semibold">{wordCount} words written</span>
                  </div>
                </>
              ) : (
                <>
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5, delay: 0.3, type: "spring" }} className="text-5xl font-extrabold text-white mb-1">{score}%</motion.div>
                  <p className="text-white/80 text-lg font-medium">{correct} of {questions.length} correct</p>
                </>
              )}
            </div>

            <div className="p-6">
              <div className="flex items-center gap-4 text-sm text-[#6B7194] mb-4">
                <span className="flex items-center gap-1.5">{domain?.icon} {domain?.label}</span>
                <span>Year {exam.grade}</span>
                <Badge>{mode === "practice" ? "Practice" : "Simulation"}</Badge>
              </div>

              {violations > 0 && (
                <div className="mb-4 p-3 rounded-xl bg-[#FEF2F2] text-sm text-[#EF4444] font-medium">
                  {violations} tab-switch violation{violations > 1 ? "s" : ""} recorded during this attempt
                </div>
              )}

              {!isWriting && (
                <div className="space-y-3 mb-6">
                  <h4 className="text-sm font-semibold text-[#1A1F36]">Question Breakdown</h4>
                  {questions.map((q, i) => (
                    <div key={q.id} className={`flex items-center gap-3 p-3 rounded-xl ${answers[q.id] === q.correct ? "bg-[#E6FAF4]" : "bg-[#FEF2F2]"}`}>
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white ${answers[q.id] === q.correct ? "bg-[#10B981]" : "bg-[#EF4444]"}`}>{i + 1}</div>
                      <span className="text-sm text-[#1A1F36] flex-1">{q.text}</span>
                      <span className="text-xs font-semibold">{answers[q.id] === q.correct ? "Correct" : `(${String.fromCharCode(65 + q.correct)})`}</span>
                    </div>
                  ))}
                </div>
              )}

              {isWriting && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-[#1A1F36] mb-3">Scoring Rubric</h4>
                  <p className="text-xs text-[#9CA3C4] mb-4">Rubric-based scoring will be applied by a qualified marker. Below is the assessment framework.</p>
                  <div className="border border-[#E4E8F1] rounded-xl overflow-hidden">
                    <table className="w-full">
                      <thead><tr className="bg-[#F4F6FC]"><th className="text-left px-4 py-2.5 text-xs font-semibold text-[#6B7194]">Criterion</th><th className="text-center px-4 py-2.5 text-xs font-semibold text-[#6B7194] w-20">Max</th><th className="text-center px-4 py-2.5 text-xs font-semibold text-[#6B7194] w-20">Score</th></tr></thead>
                      <tbody>
                        {rubricCategories.map((cat) => (
                          <tr key={cat.name} className="border-t border-[#E4E8F1]"><td className="px-4 py-3"><div className="text-sm font-medium text-[#1A1F36]">{cat.name}</div><div className="text-xs text-[#9CA3C4]">{cat.description}</div></td><td className="text-center text-sm font-semibold text-[#6B7194]">{cat.maxScore}</td><td className="text-center"><span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F4F6FC] text-xs text-[#9CA3C4]">-</span></td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button variant="secondary" size="md" className="flex-1" onClick={() => setCurrentPage("hub")}>Back to Hub</Button>
                <Button variant="primary" size="md" className="flex-1" onClick={() => setCurrentPage("hub")}>Try Another Exam</Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
