import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button, Input } from "../../components/ui";
import { useAuth } from "../../hooks/authContext";
import { GRADES } from "../../data/mock";

export default function AuthPage({ setCurrentPage, onAuthSuccess }) {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState("signin");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "", grade: "5" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (mode === "signup" && !form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.password) errs.password = "Password is required";
    else if (form.password.length < 6) errs.password = "At least 6 characters";
    if (mode === "signup" && form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      if (mode === "signin") {
        login(form.email, form.password);
      } else {
        signup(form.name, form.email, form.password, parseInt(form.grade, 10));
      }
      setIsSubmitting(false);
      if (onAuthSuccess) onAuthSuccess();
      else setCurrentPage("hub");
    }, 800);
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 pt-20 pb-12">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(99,102,241,0.08),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(15,23,42,0.06),transparent_45%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="relative w-full max-w-5xl"
      >
        <div className="grid lg:grid-cols-2 rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] overflow-hidden">
          <aside className="hidden lg:flex relative bg-slate-950 text-white p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(99,102,241,0.3),transparent_48%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_78%,rgba(59,130,246,0.22),transparent_44%)]" />
            <div className="relative z-10 flex flex-col justify-between w-full">
              <div>
                <div className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80">
                  Secure Student Workspace
                </div>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight leading-tight">
                  Continue practice, simulations, and review in one place.
                </h2>
                <p className="mt-4 text-sm text-white/70 leading-relaxed max-w-sm">
                  Built for focused assessment preparation with progress tracking, results history, and a clean exam experience.
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs text-white/60">Assessments</div>
                    <div className="mt-1 text-2xl font-semibold">12</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs text-white/60">Avg Accuracy</div>
                    <div className="mt-1 text-2xl font-semibold">84%</div>
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <p className="text-sm text-white/80 leading-relaxed">
                    &quot;Clear interface, strong exam simulation, and easy progress tracking for both students and teachers.&quot;
                  </p>
                  <div className="mt-3 text-xs font-medium text-white/60">Mock Teacher Feedback</div>
                </div>
              </div>
            </div>
          </aside>

          <section className="bg-white">
            <div className="p-6 pb-0">
              <div className="relative grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-100 p-1">
                {["signin", "signup"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => {
                      setMode(tab);
                      setErrors({});
                    }}
                    className={`relative z-10 py-2.5 text-sm font-semibold transition-colors ${
                      mode === tab ? "text-slate-900" : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    {tab === "signin" ? "Sign In" : "Sign Up"}
                    {mode === tab && (
                      <motion.div
                        layoutId="authTab"
                        className="absolute inset-0 -z-10 rounded-lg border border-slate-200 bg-white shadow-sm"
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.form
                key={mode}
                initial={{ opacity: 0, x: mode === "signin" ? -12 : 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: mode === "signin" ? 12 : -12 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit}
                className="p-6 md:p-8 space-y-5"
              >
                <div className="text-center mb-1">
                  <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight">
                    {mode === "signin" ? "Welcome Back" : "Create Account"}
                  </h1>
                  <p className="text-sm text-slate-500 mt-2">
                    {mode === "signin" ? "Sign in to continue your assessment practice" : "Set up your account to start preparing"}
                  </p>
                </div>

                {mode === "signup" && (
                  <Input
                    label="Full Name"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    error={errors.name}
                  />
                )}

                <Input
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  error={errors.email}
                />

                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => updateField("password", e.target.value)}
                  error={errors.password}
                />

                {mode === "signup" && (
                  <>
                    <Input
                      label="Confirm Password"
                      type="password"
                      placeholder="••••••••"
                      value={form.confirmPassword}
                      onChange={(e) => updateField("confirmPassword", e.target.value)}
                      error={errors.confirmPassword}
                    />
                    <div>
                      <label htmlFor="signup-grade" className="block text-sm font-semibold text-slate-700 mb-2">
                        Year Level
                      </label>
                      <select
                        id="signup-grade"
                        value={form.grade}
                        onChange={(e) => updateField("grade", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all bg-white text-slate-900 text-sm"
                      >
                        {GRADES.map((g) => (
                          <option key={g} value={g}>
                            Year {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : mode === "signin" ? (
                    "Sign In"
                  ) : (
                    "Create Account"
                  )}
                </Button>

                {mode === "signin" && (
                  <button type="button" className="w-full text-center text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors">
                    Forgot your password?
                  </button>
                )}
              </motion.form>
            </AnimatePresence>
          </section>
        </div>
      </motion.div>
    </div>
  );
}

