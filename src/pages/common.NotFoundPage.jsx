import { Link } from "react-router-dom";
import { Button } from "../components/ui";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-[#FAFBFE] pt-24 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#E4E8F1] p-8 shadow-sm text-center">
        <p className="text-xs font-semibold tracking-wider text-[#9CA3C4] uppercase mb-2">404</p>
        <h1 className="text-3xl font-extrabold text-[#1A1F36] mb-2">Page not found</h1>
        <p className="text-sm text-[#6B7194] mb-6">The page you requested does not exist or has moved.</p>
        <Link to="/"><Button variant="primary" size="md">Return Home</Button></Link>
      </div>
    </main>
  );
}
