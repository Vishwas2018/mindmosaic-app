/**
 * @typedef {"idle"|"in_rules"|"in_progress"|"submitted"|"terminated"|"expired"} SessionStatus
 *
 * @typedef {{
 *   id: string,
 *   domain: string,
 *   grade: number,
 *   topic: string,
 *   title: string,
 *   questions: number,
 *   duration: number,
 *   difficulty: string,
 *   isFree: boolean
 * }} Exam
 *
 * @typedef {{ id: string, type: string, text?: string, prompt?: string, options?: string[], correct?: number, passage?: string|null }} Question
 *
 * @typedef {string|number|boolean|null} Answer
 *
 * @typedef {{
 *   attemptId: string,
 *   examId: string,
 *   userId: string,
 *   status: SessionStatus,
 *   startedAt: string|null,
 *   submittedAt: string|null,
 *   durationSeconds: number,
 *   violationsCount: number,
 *   answers: Record<string, Answer>,
 *   flagged: string[],
 *   currentQuestionIndex: number,
 *   remainingSeconds: number,
 *   mode?: string,
 *   payload?: any,
 *   score?: number|null,
 *   total?: number|null,
 *   date?: string
 * }} Attempt
 */

export {};
