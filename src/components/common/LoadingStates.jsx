export function InlineSpinner({ label = "Loading..." }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-[#E4E8F1] shadow-sm" role="status" aria-live="polite">
      <div className="w-5 h-5 rounded-full border-2 border-indigo-200 border-t-indigo-500 animate-spin" aria-hidden="true" />
      <span className="text-sm font-semibold text-[#1A1F36]">{label}</span>
    </div>
  );
}

export function PageSkeleton({ title = "Loading" }) {
  return (
    <div className="min-h-[40vh] flex items-center justify-center px-4">
      <InlineSpinner label={`${title}...`} />
    </div>
  );
}
