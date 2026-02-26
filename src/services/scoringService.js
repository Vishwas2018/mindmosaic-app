export const scoringService = {
  score(exam, answers, questions = []) {
    if (exam?.domain === "writing") {
      return { score: null, correct: null, total: questions.length };
    }
    let correct = 0;
    questions.forEach((q) => {
      if (answers?.[q.id] === q.correct) correct += 1;
    });
    return {
      correct,
      total: questions.length,
      score: questions.length ? Math.round((correct / questions.length) * 100) : 0,
    };
  },
};

