import { useSyncExternalStore } from "react";
import type {
  Photo,
  Quiz,
  QuizAnswer,
  ScoreEvent,
  Session,
  Table,
  Task,
  TaskCompletion,
  User,
} from "@/types";
import { users as seedUsers } from "@/data/users";
import { tables as seedTables } from "@/data/tables";
import { tasks as seedTasks } from "@/data/tasks";
import { quiz as seedQuiz } from "@/data/quiz";
import { photos as seedPhotos } from "@/data/photos";
import { scoreEvents as seedScoreEvents, taskCompletions as seedCompletions } from "@/data/scoreEvents";

export interface AppState {
  users: User[];
  tables: Table[];
  tasks: Task[];
  quiz: Quiz;
  quizAnswers: QuizAnswer[];
  photos: Photo[];
  scoreEvents: ScoreEvent[];
  taskCompletions: TaskCompletion[];
  session: Session;
}

const STORAGE_KEY = "festa-pontuacao-v1";

export function createInitialState(): AppState {
  return {
    users: seedUsers.map((u) => ({ ...u })),
    tables: seedTables.map((t) => ({ ...t })),
    tasks: seedTasks.map((t) => ({ ...t })),
    quiz: { ...seedQuiz, questions: seedQuiz.questions.map((q) => ({ ...q })) },
    quizAnswers: [],
    photos: seedPhotos.map((p) => ({ ...p })),
    scoreEvents: seedScoreEvents.map((e) => ({ ...e })),
    taskCompletions: seedCompletions.map((c) => ({ ...c })),
    session: { userId: null, mode: null },
  };
}

let state: AppState = createInitialState();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore quota errors during the demo */
  }
}

export function getState(): AppState {
  return state;
}

export function setState(updater: (current: AppState) => AppState) {
  state = updater(state);
  persist();
  emit();
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function hydrateFromStorage() {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    state = { ...createInitialState(), ...parsed };
    emit();
  } catch {
    /* corrupt payload -> keep seed */
  }
}

export function resetDemo() {
  state = createInitialState();
  persist();
  emit();
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getState, getState);
}
