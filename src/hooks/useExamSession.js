import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { examService } from "../services/examService";
import { scoringService } from "../services/scoringService";

function makeAttemptId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useExamSession({ examId, userId = "guest", mode = "practice", initialStatus = "in_progress" }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const [exam, setExam] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState(() => new Set());
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [violationsCount, setViolationsCount] = useState(0);
  const [writingText, setWritingText] = useState("");
  const [planningNotes, setPlanningNotes] = useState("");
  const [attemptId, setAttemptId] = useState(null);
  const attemptIdRef = useRef(null);
  const persistTimeoutRef = useRef(null);

  const durationSeconds = (exam?.duration || 0) * 60;
  const storageKeyUser = userId || "guest";

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const loadedExam = examService.getExam(examId);
      if (!loadedExam) {
        setError("Exam not found");
        setStatus("idle");
        return;
      }
      const loadedQuestions = examService.getQuestions(examId);
      setExam(loadedExam);
      setQuestions(loadedQuestions);

      const draft = examService.getDraftAttempt(storageKeyUser, examId);
      if (draft && draft.status === "in_progress") {
        attemptIdRef.current = draft.attemptId;
        setAttemptId(draft.attemptId);
        setStatus("in_progress");
        setCurrentQuestionIndex(draft.currentQuestionIndex || 0);
        setAnswers(draft.answers || {});
        setFlagged(new Set(draft.flagged || []));
        setRemainingSeconds(draft.remainingSeconds ?? (loadedExam.duration * 60));
        setViolationsCount(draft.violationsCount || 0);
        setWritingText(draft.writingText || "");
        setPlanningNotes(draft.planningNotes || "");
        return;
      }

      attemptIdRef.current = makeAttemptId();
      setAttemptId(attemptIdRef.current);
      setCurrentQuestionIndex(0);
      setAnswers({});
      setFlagged(new Set());
      setRemainingSeconds(loadedExam.duration * 60);
      setViolationsCount(0);
      setWritingText("");
      setPlanningNotes("");
      setStatus(initialStatus);
      setError(null);
    } catch {
      setError("Failed to load exam session");
    }
  }, [examId, initialStatus, storageKeyUser]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const draftAttempt = useMemo(() => {
    if (!exam) return null;
    return {
      attemptId,
      id: attemptId,
      examId: exam.id,
      userId: storageKeyUser,
      mode,
      status,
      startedAt: status === "idle" ? null : new Date().toISOString(),
      submittedAt: null,
      durationSeconds,
      violationsCount,
      answers,
      flagged: Array.from(flagged),
      currentQuestionIndex,
      remainingSeconds,
      writingText,
      planningNotes,
    };
  }, [answers, attemptId, currentQuestionIndex, durationSeconds, exam, flagged, mode, remainingSeconds, status, storageKeyUser, violationsCount, writingText, planningNotes]);

  useEffect(() => {
    if (!draftAttempt || !["in_progress", "in_rules"].includes(status)) return undefined;
    window.clearTimeout(persistTimeoutRef.current);
    persistTimeoutRef.current = window.setTimeout(() => {
      examService.saveDraftAttempt(storageKeyUser, examId, draftAttempt);
    }, 300);
    return () => window.clearTimeout(persistTimeoutRef.current);
  }, [draftAttempt, examId, status, storageKeyUser]);

  useEffect(() => {
    if (status !== "in_progress" || remainingSeconds <= 0) return undefined;
    const t = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setStatus("expired");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [remainingSeconds, status]);

  const start = useCallback(() => setStatus("in_progress"), []);
  const answerQuestion = useCallback((questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }, []);
  const toggleFlag = useCallback((questionId) => {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  }, []);
  const goToQuestion = useCallback((index) => setCurrentQuestionIndex(index), []);
  const next = useCallback(() => {
    setCurrentQuestionIndex((prev) => Math.min(prev + 1, Math.max(0, questions.length - 1)));
  }, [questions.length]);
  const prev = useCallback(() => {
    setCurrentQuestionIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  }, []);

  const incrementViolation = useCallback((_reason) => {
    setViolationsCount((prevCount) => prevCount + 1);
  }, []);

  const finalizeAttempt = useCallback((finalStatus) => {
    if (!exam) return null;
    const scoreResult = scoringService.score(exam, answers, questions);
    const attempt = {
      id: attemptIdRef.current,
      attemptId: attemptIdRef.current,
      examId: exam.id,
      userId: storageKeyUser,
      status: finalStatus,
      startedAt: null,
      submittedAt: new Date().toISOString(),
      durationSeconds,
      violationsCount,
      answers,
      flagged: Array.from(flagged),
      currentQuestionIndex,
      remainingSeconds,
      mode,
      writingText,
      planningNotes,
      score: finalStatus === "submitted" ? scoreResult.score : null,
      total: scoreResult.total,
      date: new Date().toISOString().slice(0, 10),
      payload: { exam, mode, answers, questions, writingText, violations: violationsCount },
    };
    examService.saveAttempt(attempt);
    return attempt;
  }, [answers, currentQuestionIndex, durationSeconds, exam, flagged, mode, questions, remainingSeconds, storageKeyUser, violationsCount, writingText, planningNotes]);

  const submit = useCallback(() => {
    const finalStatus = status === "expired" ? "expired" : "submitted";
    const attempt = finalizeAttempt(finalStatus);
    if (!attempt) return null;
    setStatus(finalStatus);
    return attempt.attemptId;
  }, [finalizeAttempt, status]);

  const terminate = useCallback((_reason) => {
    const attempt = finalizeAttempt("terminated");
    setStatus("terminated");
    return attempt?.attemptId || null;
  }, [finalizeAttempt]);

  const reset = useCallback(() => {
    examService.clearDraftAttempt(storageKeyUser, examId);
  }, [examId, storageKeyUser]);

  return {
    status,
    exam,
    questions,
    currentQuestionIndex,
    answers,
    flagged,
    remainingSeconds,
    violationsCount,
    error,
    writingText,
    planningNotes,
    setWritingText,
    setPlanningNotes,
    start,
    answerQuestion,
    toggleFlag,
    goToQuestion,
    next,
    prev,
    submit,
    terminate,
    incrementViolation,
    reset,
  };
}
