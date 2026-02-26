import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Header } from "../components/layout/Header";

function routeKeyToPath(key) {
  if (key === "landing") return "/";
  if (key === "auth") return "/auth";
  if (key === "hub") return "/hub";
  if (key === "results") return "/my-results";
  return "/";
}

function pathToHeaderPage(pathname) {
  if (pathname.startsWith("/hub")) return "hub";
  if (pathname.startsWith("/my-results")) return "results";
  if (pathname.startsWith("/results/")) return "results";
  if (pathname.startsWith("/auth")) return "auth";
  return "landing";
}

export default function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPage = pathToHeaderPage(location.pathname);

  return (
    <div className="min-h-screen font-sans">
      <a href="#main-content" className="skip-link">Skip to content</a>
      {!location.pathname.startsWith("/exam/") && (
        <Header currentPage={currentPage} setCurrentPage={(key) => navigate(routeKeyToPath(key))} />
      )}
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
