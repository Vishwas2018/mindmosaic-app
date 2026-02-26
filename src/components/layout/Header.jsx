import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "../ui";
import { useAuth } from "../../hooks/authContext";

function NavLink({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
        active ? "text-indigo-700 bg-indigo-50 border border-indigo-100" : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
      }`}
    >
      {children}
    </button>
  );
}

function MobileNavLink({ children, onClick }) {
  return (
    <button onClick={onClick} className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors">
      {children}
    </button>
  );
}

export function Header({ currentPage, setCurrentPage }) {
  const { isLoggedIn, logout, user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-slate-200/70" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          <motion.button
            onClick={() => setCurrentPage("landing")}
            className="flex items-center gap-2.5 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-sm">
              <span className="text-white font-extrabold text-xl">M</span>
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              MindMosaic
            </span>
          </motion.button>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
            {isLoggedIn ? (
              <>
                <NavLink active={currentPage === "hub"} onClick={() => setCurrentPage("hub")}>Exam Hub</NavLink>
                <NavLink active={currentPage === "results"} onClick={() => setCurrentPage("results")}>My Results</NavLink>
                <div className="ml-4 flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200">
                    <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{user?.name?.[0]?.toUpperCase()}</span>
                    </div>
                    <span className="text-sm font-medium text-slate-900">{user?.name}</span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => { logout(); setCurrentPage("landing"); }}>
                    Sign Out
                  </Button>
                </div>
              </>
            ) : (
              <>
                <NavLink active={false} onClick={() => { const el = document.getElementById("features"); el?.scrollIntoView({ behavior: "smooth" }); }}>Features</NavLink>
                <NavLink active={false} onClick={() => { const el = document.getElementById("how-it-works"); el?.scrollIntoView({ behavior: "smooth" }); }}>How It Works</NavLink>
                <NavLink active={false} onClick={() => { const el = document.getElementById("faq"); el?.scrollIntoView({ behavior: "smooth" }); }}>FAQ</NavLink>
                <div className="ml-4 flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setCurrentPage("auth")}>Sign In</Button>
                  <Button variant="primary" size="sm" onClick={() => setCurrentPage("auth")}>Get Started</Button>
                </div>
              </>
            )}
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-[#F4F6FC] transition-colors"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <div className="w-5 h-5 flex flex-col justify-center gap-1">
              <motion.span animate={mobileMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} className="block w-5 h-0.5 bg-[#1A1F36] transition-all" />
              <motion.span animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }} className="block w-5 h-0.5 bg-[#1A1F36] transition-all" />
              <motion.span animate={mobileMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} className="block w-5 h-0.5 bg-[#1A1F36] transition-all" />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-[#E4E8F1] overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {isLoggedIn ? (
                <>
                  <MobileNavLink onClick={() => { setCurrentPage("hub"); setMobileMenuOpen(false); }}>Exam Hub</MobileNavLink>
                  <MobileNavLink onClick={() => { setCurrentPage("results"); setMobileMenuOpen(false); }}>My Results</MobileNavLink>
                  <hr className="border-[#E4E8F1]" />
                  <MobileNavLink onClick={() => { logout(); setCurrentPage("landing"); setMobileMenuOpen(false); }}>Sign Out</MobileNavLink>
                </>
              ) : (
                <>
                  <MobileNavLink onClick={() => { setCurrentPage("auth"); setMobileMenuOpen(false); }}>Sign In</MobileNavLink>
                  <Button variant="primary" size="md" className="w-full mt-2" onClick={() => { setCurrentPage("auth"); setMobileMenuOpen(false); }}>Get Started</Button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
