// Domain models. These are intentionally independent from any UI code so that
// the mock services can later be replaced by real HTTP services.

export type UserRole = "guest" | "admin";

export interface User {
  id: string;
  name: string;
  phone: string; // full phone, never rendered entirely in the UI
  tableId: string | null;
  role: UserRole;
  qrCode: string; // e.g. "USER:u-12"
  points: number; // seed points (live score is computed from score events)
}

export interface Table {
  id: string;
  name: string;
  number: number;
}

export interface Task {
  id: string;
  name: string;
  description: string;
  points: number;
  accumulative: boolean;
  qrCode: string; // e.g. "TASK:t-03"
  active: boolean;
}

export type ScoreType = "quiz" | "photo" | "task" | "tie" | "shoe" | "manual";

export interface ScoreEvent {
  id: string;
  userId: string;
  activityId: string;
  activityName: string;
  points: number;
  date: string; // ISO string
  type: ScoreType;
}

export type QuizOption = "noiva" | "noivo" | "impasse";

export interface QuizQuestion {
  id: string;
  question: string;
  order: number;
  points: number;
  correctAnswer: QuizOption | null;
}

export type QuizStatus = "idle" | "running" | "finished";

export interface Quiz {
  id: string;
  title: string;
  status: QuizStatus;
  currentQuestionIndex: number;
  questions: QuizQuestion[];
}

export interface QuizAnswer {
  userId: string;
  questionId: string;
  answer: QuizOption;
}

export interface Photo {
  id: string;
  userId: string;
  userName: string;
  image: string;
  date: string; // ISO string
  scored: boolean;
  points: number;
}

export interface PaymentRule {
  id: string;
  min: number;
  max: number | null;
  points: number;
}

export interface TaskCompletion {
  id: string;
  userId: string;
  taskId: string;
  date: string;
}

export interface PhotoRules {
  photoPoints: number;
  photoIntervalMinutes: number;
}

export interface Session {
  userId: string | null;
  mode: "guest" | "admin" | null;
}
