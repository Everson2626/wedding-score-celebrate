import { getState, setState } from "@/store/appStore";
import type { QuizOption, QuizQuestion } from "@/types";
import { mockScoreService } from "./mockScoreService";

export interface ConfirmAnswerResult {
  winners: Array<{ userId: string; name: string; points: number }>;
  totalAnswers: number;
  question: QuizQuestion;
}

export const mockQuizService = {
  get() {
    return getState().quiz;
  },
  questions(): QuizQuestion[] {
    return [...getState().quiz.questions].sort((a, b) => a.order - b.order);
  },
  currentQuestion(): QuizQuestion | undefined {
    const q = getState().quiz;
    return this.questions()[q.currentQuestionIndex];
  },
  isLocked(): boolean {
    return getState().quiz.status !== "idle";
  },
  answersOf(userId: string) {
    return getState().quizAnswers.filter((a) => a.userId === userId);
  },
  answerOf(userId: string, questionId: string): QuizOption | undefined {
    return getState().quizAnswers.find((a) => a.userId === userId && a.questionId === questionId)?.answer;
  },
  answersForQuestion(questionId: string) {
    return getState().quizAnswers.filter((a) => a.questionId === questionId);
  },
  setAnswer(userId: string, questionId: string, answer: QuizOption): boolean {
    if (this.isLocked()) return false;
    setState((s) => {
      const rest = s.quizAnswers.filter((a) => !(a.userId === userId && a.questionId === questionId));
      return { ...s, quizAnswers: [...rest, { userId, questionId, answer }] };
    });
    return true;
  },
  start() {
    setState((s) => ({ ...s, quiz: { ...s.quiz, status: "running", currentQuestionIndex: 0 } }));
  },
  reset() {
    setState((s) => ({
      ...s,
      quizAnswers: [],
      quiz: {
        ...s.quiz,
        status: "idle",
        currentQuestionIndex: 0,
        questions: s.quiz.questions.map((q) => ({ ...q, correctAnswer: null })),
      },
    }));
  },
  confirmAnswer(questionId: string, correct: QuizOption): ConfirmAnswerResult | null {
    const question = getState().quiz.questions.find((q) => q.id === questionId);
    if (!question) return null;

    setState((s) => ({
      ...s,
      quiz: {
        ...s.quiz,
        questions: s.quiz.questions.map((q) => (q.id === questionId ? { ...q, correctAnswer: correct } : q)),
      },
    }));

    const answers = this.answersForQuestion(questionId);
    const winners = answers
      .filter((a) => a.answer === correct)
      .map((a) => {
        const user = getState().users.find((u) => u.id === a.userId);
        mockScoreService.addScore({
          userId: a.userId,
          activityId: question.id,
          activityName: `Quiz — ${question.question}`,
          points: question.points,
          type: "quiz",
        });
        return { userId: a.userId, name: user?.name ?? "Convidado", points: question.points };
      });

    setState((s) => {
      const isLast = s.quiz.currentQuestionIndex >= s.quiz.questions.length - 1;
      return {
        ...s,
        quiz: {
          ...s.quiz,
          currentQuestionIndex: isLast ? s.quiz.currentQuestionIndex : s.quiz.currentQuestionIndex + 1,
          status: isLast ? "finished" : s.quiz.status,
        },
      };
    });

    return { winners, totalAnswers: answers.length, question };
  },
};
