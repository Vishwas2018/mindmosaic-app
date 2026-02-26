import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { AuthProvider } from "./hooks/authContext";
import AppLayout from "./app/AppLayout";
import RequireAuth from "./app/RequireAuth";
import RouteLoader from "./app/RouteLoader";
import RouteTransition from "./app/RouteTransition";
import LandingPage from "./pages/Landing/LandingPage";
import AuthPage from "./pages/Auth/AuthPage";
import ExamHubPage from "./pages/Hub/ExamHubPage";
import MyResultsPage from "./pages/MyResults/MyResultsPage";
import NotFoundPage from "./pages/common.NotFoundPage";
import { examService } from "./services/examService";
import ErrorBoundary from "./components/common/ErrorBoundary";

const ExamPage = lazy(() => import("./pages/Exam/ExamPage"));
const ResultsPage = lazy(() => import("./pages/Results/ResultsPage"));

function LandingRoute() {
  const navigate = useNavigate();
  return <LandingPage setCurrentPage={(page) => navigate(page === "auth" ? "/auth" : "/hub")} />;
}

function AuthRoute() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/hub";
  return (
    <AuthPage
      setCurrentPage={(page) => navigate(page === "hub" ? "/hub" : "/")}
      onAuthSuccess={() => navigate(from, { replace: true })}
    />
  );
}

function HubRoute({ setExamConfig }) {
  const navigate = useNavigate();
  return (
    <ExamHubPage
      setExamConfig={setExamConfig}
      setCurrentPage={(page) => {
        if (page === "auth") navigate("/auth");
        else if (page === "exam") navigate("/exam");
        else navigate("/hub");
      }}
      onStartExamConfig={(config) => {
        setExamConfig(config);
        navigate(`/exam/${config.exam.id}`, { state: { mode: config.mode } });
      }}
    />
  );
}

function ExamRoute({ examConfig, setExamConfig }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { examId } = useParams();

  const resolvedConfig = useMemo(() => {
    if (examConfig?.exam?.id === examId) return examConfig;
    const exam = examService.getExam(examId);
    if (!exam) return null;
    return { exam, mode: location.state?.mode || "practice" };
  }, [examConfig, examId, location.state]);

  useEffect(() => {
    if (resolvedConfig && (!examConfig || examConfig?.exam?.id !== resolvedConfig.exam.id)) {
      setExamConfig(resolvedConfig);
    }
  }, [resolvedConfig, examConfig, setExamConfig]);

  if (!resolvedConfig) return <Navigate to="/hub" replace />;

  return (
    <ExamPage
      examConfig={resolvedConfig}
      setCurrentPage={(page) => {
        if (page === "hub") navigate("/hub");
      }}
      onSubmitAttempt={(payload) => {
        if (payload.attemptId) {
          navigate(`/results/${payload.attemptId}`);
          return;
        }
        const attemptId = `live-${Date.now()}`;
        examService.saveAttempt({
          id: attemptId,
          attemptId,
          examId: payload.exam.id,
          status: payload.terminated ? "terminated" : "submitted",
          score: payload.exam.domain === "writing" ? null : Object.keys(payload.answers).length,
          total: payload.questions.length,
          date: new Date().toISOString().slice(0, 10),
          mode: payload.mode,
          payload,
        });
        navigate(`/results/${attemptId}`, { state: { resultPayload: payload } });
      }}
    />
  );
}

function ResultsRoute() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const statePayload = location.state?.resultPayload;
  const attempt = examService.getAttempt(attemptId);

  if (statePayload) {
    return (
      <ResultsPage
        exam={statePayload.exam}
        mode={statePayload.mode}
        answers={statePayload.answers}
        questions={statePayload.questions}
        writingText={statePayload.writingText}
        violations={statePayload.violations}
        setCurrentPage={(page) => navigate(page === "hub" ? "/hub" : "/my-results")}
      />
    );
  }

  const exam = attempt ? examService.getExam(attempt.examId) : null;
  const payload = attempt?.payload || {
    exam,
    mode: attempt?.mode,
    answers: {},
    questions: [],
    writingText: "",
    violations: 0,
  };

  return (
    <ResultsPage
      exam={payload.exam || exam}
      mode={payload.mode}
      answers={payload.answers}
      questions={payload.questions}
      writingText={payload.writingText}
      violations={payload.violations}
      setCurrentPage={(page) => navigate(page === "hub" ? "/hub" : "/my-results")}
    />
  );
}

function AppRoutes() {
  const [examConfig, setExamConfig] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<RouteTransition routeKey="landing"><LandingRoute /></RouteTransition>} />
          <Route path="auth" element={<RouteTransition routeKey="auth"><AuthRoute /></RouteTransition>} />

          <Route
            path="hub"
            element={<ErrorBoundary><RequireAuth><RouteTransition routeKey="hub"><HubRoute setExamConfig={setExamConfig} /></RouteTransition></RequireAuth></ErrorBoundary>}
          />
          <Route path="practice" element={<Navigate to="/hub" replace />} />
          <Route path="simulation" element={<Navigate to="/hub" replace />} />
          <Route
            path="exam/:examId"
            element={<ErrorBoundary><RequireAuth><ExamRoute examConfig={examConfig} setExamConfig={setExamConfig} /></RequireAuth></ErrorBoundary>}
          />
          <Route
            path="results/:attemptId"
            element={<ErrorBoundary><RequireAuth><ResultsRoute /></RequireAuth></ErrorBoundary>}
          />
          <Route
            path="my-results"
            element={<ErrorBoundary><RequireAuth><RouteTransition routeKey="my-results"><MyResultsPage /></RouteTransition></RequireAuth></ErrorBoundary>}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export { AppRoutes };
