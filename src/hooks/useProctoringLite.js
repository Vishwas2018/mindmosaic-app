import { useEffect } from "react";

export function useProctoringLite({ enabled, onViolation, requireFullscreen = false, onFullscreenExit }) {
  useEffect(() => {
    if (!enabled) return undefined;

    const emit = (reason) => onViolation?.(reason);
    const onVisibility = () => {
      if (document.hidden) emit("TAB_SWITCH");
    };
    const onBlur = () => emit("WINDOW_BLUR");
    const onContextMenu = (e) => e.preventDefault();
    const onCopyPaste = (e) => e.preventDefault();

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onBlur);
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("copy", onCopyPaste);
    document.addEventListener("paste", onCopyPaste);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("copy", onCopyPaste);
      document.removeEventListener("paste", onCopyPaste);
    };
  }, [enabled, onViolation]);

  useEffect(() => {
    if (!enabled || !requireFullscreen) return undefined;
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        onViolation?.("FULLSCREEN_EXIT");
        onFullscreenExit?.();
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, [enabled, requireFullscreen, onViolation, onFullscreenExit]);

  useEffect(() => {
    if (!enabled) return undefined;
    const onPopState = () => onViolation?.("BACK_NAV_ATTEMPT");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [enabled, onViolation]);
}

export async function requestExamFullscreen() {
  if (typeof document === "undefined") return false;
  const el = document.documentElement;
  if (document.fullscreenElement || !el?.requestFullscreen) return !!document.fullscreenElement;
  try {
    await el.requestFullscreen();
    return true;
  } catch {
    return false;
  }
}
