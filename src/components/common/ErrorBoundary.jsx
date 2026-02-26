import React from "react";
import { Button } from "../ui";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Intentionally quiet in production; logger can be wired here later.
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="min-h-[40vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl border border-[#E4E8F1] p-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#1A1F36] mb-2">Something went wrong</h2>
          <p className="text-sm text-[#6B7194] mb-4">Please try again or return to the exam hub.</p>
          <div className="flex gap-3">
            <Button size="sm" variant="secondary" onClick={() => window.location.assign("/hub")}>Return to Hub</Button>
            <Button size="sm" variant="ghost" onClick={() => window.location.reload()}>Reload</Button>
          </div>
        </div>
      </div>
    );
  }
}
