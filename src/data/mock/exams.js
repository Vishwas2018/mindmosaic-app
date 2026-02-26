import { COLORS } from "./content";

export const GRADES = [3, 4, 5, 6, 7, 8, 9];

export const DOMAINS = [
  { id: "reading", label: "Reading", icon: "ðŸ“–", color: COLORS.primary, bgColor: COLORS.primaryLight },
  { id: "writing", label: "Writing", icon: "âœï¸", color: COLORS.secondary, bgColor: COLORS.secondaryLight },
  { id: "language", label: "Language Conventions", icon: "ðŸ”¤", color: COLORS.purple, bgColor: COLORS.purpleLight },
  { id: "numeracy", label: "Numeracy", icon: "ðŸ”¢", color: COLORS.accent, bgColor: COLORS.accentLight },
];

export const TOPICS = {
  reading: ["Narrative Comprehension", "Informational Texts", "Poetry Analysis", "Visual Texts"],
  writing: ["Narrative Writing", "Persuasive Writing"],
  language: ["Spelling", "Grammar", "Punctuation"],
  numeracy: ["Number & Algebra", "Measurement & Geometry", "Statistics & Probability"],
};

export const MOCK_EXAMS = [
  { id: "r1", domain: "reading", grade: 3, topic: "Narrative Comprehension", title: "The Lost Koala", questions: 5, duration: 15, difficulty: "Foundation", isFree: true },
  { id: "r2", domain: "reading", grade: 5, topic: "Informational Texts", title: "Australia's Ecosystems", questions: 5, duration: 15, difficulty: "Standard", isFree: true },
  { id: "r3", domain: "reading", grade: 7, topic: "Poetry Analysis", title: "Voices of the Land", questions: 5, duration: 20, difficulty: "Advanced", isFree: false },
  { id: "r4", domain: "reading", grade: 4, topic: "Visual Texts", title: "Reading Maps & Charts", questions: 5, duration: 15, difficulty: "Foundation", isFree: false },
  { id: "w1", domain: "writing", grade: 5, topic: "Narrative Writing", title: "The Unexpected Journey", questions: 1, duration: 40, difficulty: "Standard", isFree: true },
  { id: "w2", domain: "writing", grade: 7, topic: "Persuasive Writing", title: "Should Schools Ban Phones?", questions: 1, duration: 40, difficulty: "Advanced", isFree: false },
  { id: "l1", domain: "language", grade: 3, topic: "Spelling", title: "Spelling Patterns", questions: 5, duration: 10, difficulty: "Foundation", isFree: false },
  { id: "l2", domain: "language", grade: 5, topic: "Grammar", title: "Sentence Structure", questions: 5, duration: 12, difficulty: "Standard", isFree: false },
  { id: "l3", domain: "language", grade: 6, topic: "Punctuation", title: "Punctuation Power", questions: 5, duration: 10, difficulty: "Standard", isFree: false },
  { id: "n1", domain: "numeracy", grade: 3, topic: "Number & Algebra", title: "Number Fun", questions: 5, duration: 15, difficulty: "Foundation", isFree: false },
  { id: "n2", domain: "numeracy", grade: 5, topic: "Measurement & Geometry", title: "Shapes & Space", questions: 5, duration: 18, difficulty: "Standard", isFree: false },
  { id: "n3", domain: "numeracy", grade: 7, topic: "Statistics & Probability", title: "Data Detective", questions: 5, duration: 20, difficulty: "Advanced", isFree: false },
];

export const MOCK_ATTEMPTS = [
  { id: "a1", examId: "r1", status: "completed", score: 4, total: 5, date: "2025-02-20", mode: "practice" },
  { id: "a2", examId: "r2", status: "terminated", score: null, total: 5, date: "2025-02-18", mode: "simulation" },
];

