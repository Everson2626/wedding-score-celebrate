import { getState, setState } from "@/store/appStore";
import type { ScoreEvent, ScoreType } from "@/types";
import { saveScoreEvent } from "./cloud.functions";

let counter = 0;
function nextId() {
  counter += 1;
  return `se-live-${Date.now().toString(36)}-${counter}`;
}

export interface AddScoreInput {
  userId: string;
  activityId: string;
  activityName: string;
  points: number;
  type: ScoreType;
}

export const mockScoreService = {
  list(): ScoreEvent[] {
    return getState().scoreEvents;
  },
  history(): ScoreEvent[] {
    return [...getState().scoreEvents].sort((a, b) => b.date.localeCompare(a.date));
  },
  getUserScore(userId: string): number {
    return getState()
      .scoreEvents.filter((e) => e.userId === userId)
      .reduce((sum, e) => sum + e.points, 0);
  },
  getUserEvents(userId: string): ScoreEvent[] {
    return getState()
      .scoreEvents.filter((e) => e.userId === userId)
      .sort((a, b) => b.date.localeCompare(a.date));
  },
  totalDistributed(): number {
    return getState().scoreEvents.reduce((sum, e) => sum + e.points, 0);
  },
  addScore(input: AddScoreInput): ScoreEvent {
    const event: ScoreEvent = {
      id: nextId(),
      userId: input.userId,
      activityId: input.activityId,
      activityName: input.activityName,
      points: input.points,
      date: new Date().toISOString(),
      type: input.type,
    };
    setState((s) => ({ ...s, scoreEvents: [...s.scoreEvents, event] }));
    void saveScoreEvent({ data: event }).catch((error) => {
      console.error("Não foi possível salvar a pontuação na nuvem", error);
    });
    return event;
  },
};
