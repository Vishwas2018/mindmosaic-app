import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useAuth } from "../../hooks/authContext";
import { Badge, Button } from "../../components/ui";
import { DOMAINS } from "../../data/mock";
import { examService } from "../../services/examService";
import EmptyState from "../../components/common/EmptyState";

export default function MyResultsPage() {
  const { user } = useAuth();
  const attempts = examService.listAttempts(user?.email);

  return (
    <div className="min-h-screen bg-[#FAFBFE] pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-6">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">My Results</h1>
            <p className="mt-2 text-slate-600 font-medium">Attempt history and scores</p>
          </div>

          <div className="space-y-4">
            {attempts.length === 0 && (
              <EmptyState
                title="No attempts yet"
                description="Complete an exam to see your attempt history here."
                action={<Link to="/hub"><Button size="sm" variant="primary">Go to Exam Hub</Button></Link>}
              />
            )}
            {attempts.map((attempt) => {
              const exam = examService.getExam(attempt.examId);
              const domain = DOMAINS.find((d) => d.id === exam?.domain);
              return (
                <div key={attempt.id} className="bg-white rounded-2xl border border-[#E4E8F1] p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span>{domain?.icon}</span>
                        <span className="font-semibold text-[#1A1F36]">{exam?.title || attempt.examId}</span>
                        <Badge>{attempt.mode === "practice" ? "Practice" : "Simulation"}</Badge>
                      </div>
                      <div className="text-sm text-[#6B7194]">
                        {attempt.status === "completed"
                          ? `Score: ${attempt.score}/${attempt.total}`
                          : "Terminated"}
                      </div>
                      <div className="text-xs text-[#9CA3C4] mt-1">{attempt.date}</div>
                    </div>
                    <Link to={`/results/${attempt.id}`}>
                      <Button size="sm" variant="secondary">View</Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
