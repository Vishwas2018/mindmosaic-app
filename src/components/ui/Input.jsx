export function Input({ label, error, className = "", ...props }) {
  return (
    <div className={className}>
      {label && <label className="block text-sm font-semibold text-slate-700 mb-2">{label}</label>}
      <input
        className={`w-full px-4 py-3 rounded-xl border transition-all duration-200 bg-white text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
          error ? "border-rose-400 focus:border-rose-500 bg-rose-50/40" : "border-slate-200 focus:border-indigo-500 hover:border-slate-300"
        }`}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs font-medium text-rose-600">{"\u26A0"} {error}</p>}
    </div>
  );
}
