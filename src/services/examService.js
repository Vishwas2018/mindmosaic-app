import { MOCK_ATTEMPTS, MOCK_EXAMS, MOCK_QUESTIONS } from "../data/mock";

const runtimeAttempts = [];
const DRAFT_PREFIX = "mindmosaic:attempt:";
const HISTORY_PREFIX = "mindmosaic:attemptHistory:";
const HISTORY_CAP = 50;

function hasStorage() {
  return typeof window !== "undefined" && !!window.localStorage;
}

function readJson(key, fallback) {
  if (!hasStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota/storage errors in mock app
  }
}

function historyKey(userId) {
  return `${HISTORY_PREFIX}${userId || "guest"}`;
}

function draftKey(userId, examId) {
  return `${DRAFT_PREFIX}${userId || "guest"}:${examId}`;
}

export const examService = {
  listExams(filters = {}) {
    return MOCK_EXAMS.filter((exam) => {
      if (filters.isLoggedIn === false && !exam.isFree) return false;
      if (filters.grade && exam.grade !== filters.grade) return false;
      if (filters.domain && exam.domain !== filters.domain) return false;
      if (filters.topic && exam.topic !== filters.topic) return false;
      return true;
    });
  },

  getExam(examId) {
    return MOCK_EXAMS.find((e) => e.id === examId) || null;
  },

  getQuestions(examId) {
    return MOCK_QUESTIONS[examId] || MOCK_QUESTIONS.r1 || [];
  },

  listAttempts(userId) {
    const history = readJson(historyKey(userId), []);
    return [...runtimeAttempts, ...history, ...MOCK_ATTEMPTS].filter(
      (attempt, index, arr) => arr.findIndex((a) => a.id === attempt.id) === index,
    );
  },

  getAttempt(attemptId, userId) {
    const runtime = runtimeAttempts.find((a) => a.id === attemptId);
    if (runtime) return runtime;

    if (userId) {
      const history = readJson(historyKey(userId), []);
      const hit = history.find((a) => a.id === attemptId || a.attemptId === attemptId);
      if (hit) return hit;
    }

    if (hasStorage()) {
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (!key?.startsWith(HISTORY_PREFIX)) continue;
        const history = readJson(key, []);
        const hit = history.find((a) => a.id === attemptId || a.attemptId === attemptId);
        if (hit) return hit;
      }
    }

    return MOCK_ATTEMPTS.find((a) => a.id === attemptId || a.attemptId === attemptId) || null;
  },

  saveAttempt(attempt) {
    const normalized = { ...attempt, id: attempt.id || attempt.attemptId, attemptId: attempt.attemptId || attempt.id };
    runtimeAttempts.unshift(normalized);

    const userId = normalized.userId || "guest";
    const key = historyKey(userId);
    const history = readJson(key, []).filter((a) => (a.id || a.attemptId) !== (normalized.id || normalized.attemptId));
    const nextHistory = [normalized, ...history].slice(0, HISTORY_CAP);
    writeJson(key, nextHistory);

    if (normalized.examId) {
      this.clearDraftAttempt(userId, normalized.examId);
    }
    return normalized;
  },

  getDraftAttempt(userId, examId) {
    return readJson(draftKey(userId, examId), null);
  },

  saveDraftAttempt(userId, examId, draft) {
    writeJson(draftKey(userId, examId), draft);
    return draft;
  },

  clearDraftAttempt(userId, examId) {
    if (!hasStorage()) return;
    try {
      window.localStorage.removeItem(draftKey(userId, examId));
    } catch {
      // ignore
    }
  },
};
