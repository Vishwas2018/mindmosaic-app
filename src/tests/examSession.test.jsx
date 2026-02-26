import { useEffect } from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../hooks/authContext";
import { useExamSession } from "../hooks/useExamSession";
import { useProctoringLite } from "../hooks/useProctoringLite";
import ResultsPage from "../pages/Results/ResultsPage";
import { examService } from "../services/examService";

function SessionHarness({ onReady }) {
  const session = useExamSession({ examId: "r1", userId: "tester@example.com", mode: "practice" });
  useEffect(() => {
    if (session.exam) onReady(session);
  }, [onReady, session]);
  return <div>{session.status}</div>;
}

function ProctorHarness({ onViolation }) {
  useProctoringLite({ enabled: true, onViolation, requireFullscreen: false });
  return <div>proctor</div>;
}

describe("Step 4 domain hardening", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("useExamSession supports answer/flag/nav/submit and persists draft", async () => {
    let api;
    render(<SessionHarness onReady={(session) => { api = session; }} />);

    await waitFor(() => expect(api?.exam?.id).toBe("r1"));

    act(() => {
      api.answerQuestion("r1q1", 1);
      api.toggleFlag("r1q2");
      api.goToQuestion(1);
    });

    await waitFor(() => expect(api.currentQuestionIndex).toBe(1));

    await waitFor(() => {
      const draft = examService.getDraftAttempt("tester@example.com", "r1");
      expect(draft.answers.r1q1).toBe(1);
      expect(draft.flagged).toContain("r1q2");
    });

    let attemptId;
    act(() => {
      attemptId = api.submit();
    });
    expect(attemptId).toBeTruthy();
    const attempt = examService.getAttempt(attemptId, "tester@example.com");
    expect(attempt.status).toBe("submitted");
  });

  it("proctoring-lite records violation on tab visibility change", () => {
    const onViolation = vi.fn();
    render(<ProctorHarness onViolation={onViolation} />);

    Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
    fireEvent(document, new Event("visibilitychange"));

    expect(onViolation).toHaveBeenCalled();
  });

  it("results page deep-link loads persisted attempt by route param", async () => {
    const saved = examService.saveAttempt({
      attemptId: "deep-1",
      id: "deep-1",
      examId: "r1",
      userId: "deep@example.com",
      status: "submitted",
      mode: "practice",
      answers: { r1q1: 1 },
      violationsCount: 0,
      currentQuestionIndex: 0,
      remainingSeconds: 100,
      durationSeconds: 900,
      flagged: [],
      payload: {
        exam: examService.getExam("r1"),
        mode: "practice",
        answers: { r1q1: 1 },
        questions: examService.getQuestions("r1"),
        writingText: "",
        violations: 0,
      },
    });
    expect(saved.attemptId).toBe("deep-1");

    render(
      <AuthProvider initialIsLoggedIn initialUser={{ email: "deep@example.com", name: "deep" }}>
        <MemoryRouter initialEntries={["/results/deep-1"]}>
          <Routes>
            <Route path="/results/:attemptId" element={<ResultsPage />} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>,
    );

    expect(await screen.findByText(/question breakdown/i)).toBeInTheDocument();
  });
});
