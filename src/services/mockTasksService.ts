import { getState, setState } from "@/store/appStore";
import type { Task, TaskCompletion } from "@/types";
import { mockScoreService } from "./mockScoreService";

export interface CompleteTaskResult {
  ok: boolean;
  reason?: "already-done" | "inactive" | "not-found";
  points: number;
  task?: Task;
}

export const mockTasksService = {
  list(): Task[] {
    return getState().tasks;
  },
  listActive(): Task[] {
    return getState().tasks.filter((t) => t.active);
  },
  getById(id: string): Task | undefined {
    return getState().tasks.find((t) => t.id === id);
  },
  getByQrCode(code: string): Task | undefined {
    const normalized = code.trim().toUpperCase();
    return getState().tasks.find((t) => t.qrCode.toUpperCase() === normalized);
  },
  completionsOf(userId: string): TaskCompletion[] {
    return getState().taskCompletions.filter((c) => c.userId === userId);
  },
  totalCompletions(): number {
    return getState().taskCompletions.length;
  },
  hasCompleted(userId: string, taskId: string): boolean {
    const state = getState();
    return state.taskCompletions.some((c) => c.userId === userId && c.taskId === taskId)
      || state.scoreEvents.some((event) => event.userId === userId && event.activityId === taskId && event.type === "task");
  },
  completeTask(userId: string, taskId: string): CompleteTaskResult {
    const task = this.getById(taskId);
    if (!task) return { ok: false, reason: "not-found", points: 0 };
    if (!task.active) return { ok: false, reason: "inactive", points: 0, task };
    if (!task.accumulative && this.hasCompleted(userId, taskId)) {
      return { ok: false, reason: "already-done", points: 0, task };
    }
    const completion: TaskCompletion = {
      id: `tc-live-${Date.now().toString(36)}`,
      userId,
      taskId,
      date: new Date().toISOString(),
    };
    setState((s) => ({ ...s, taskCompletions: [...s.taskCompletions, completion] }));
    mockScoreService.addScore({
      userId,
      activityId: task.id,
      activityName: task.name,
      points: task.points,
      type: "task",
    });
    return { ok: true, points: task.points, task };
  },
  toggleActive(taskId: string) {
    setState((s) => ({
      ...s,
      tasks: s.tasks.map((t) => (t.id === taskId ? { ...t, active: !t.active } : t)),
    }));
  },
};
