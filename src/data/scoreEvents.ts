import type { ScoreEvent, ScoreType } from "@/types";
import { users } from "./users";
import { tasks } from "./tasks";
import { atMinute } from "./eventClock";

// Small deterministic pseudo random so rankings differ but stay stable.
function seeded(n: number) {
  let x = Math.sin(n * 9781) * 10000;
  x = x - Math.floor(x);
  return x;
}

const activities: Array<{ type: ScoreType; name: string; id: string; points: number }> = [
  { type: "task", name: "Dance com os noivos", id: "task-01", points: 200 },
  { type: "task", name: "Tire uma foto com os noivos", id: "task-02", points: 300 },
  { type: "task", name: "Cumprimente a noiva", id: "task-05", points: 100 },
  { type: "task", name: "Brinde com outra mesa", id: "task-06", points: 150 },
  { type: "photo", name: "Foto na festa", id: "photo", points: 50 },
  { type: "quiz", name: "Quiz Noivo ou Noiva", id: "quiz-noivos", points: 100 },
  { type: "tie", name: "Gravata do Noivo", id: "tie", points: 300 },
  { type: "shoe", name: "Sapato da Noiva", id: "shoe", points: 400 },
];

function buildScoreEvents(): ScoreEvent[] {
  const list: ScoreEvent[] = [];
  const guests = users.filter((u) => u.role === "guest");
  let counter = 1;

  guests.forEach((user, userIndex) => {
    const total = 2 + Math.floor(seeded(userIndex + 1) * 5); // 2..6 events
    for (let i = 0; i < total; i += 1) {
      const pick = activities[Math.floor(seeded(userIndex * 13 + i * 7 + 3) * activities.length)]!;
      const minute = 5 + Math.floor(seeded(userIndex * 3 + i * 11 + 5) * 110);
      list.push({
        id: `se-${String(counter).padStart(3, "0")}`,
        userId: user.id,
        activityId: pick.id,
        activityName: pick.name,
        points: pick.points,
        date: atMinute(minute),
        type: pick.type,
      });
      counter += 1;
    }
  });

  // A few highlighted events so the podium looks intentional.
  const highlights: Array<[string, number, ScoreType, string, string]> = [
    ["u-13", 1000, "tie", "tie", "Gravata do Noivo"],
    ["u-01", 700, "shoe", "shoe", "Sapato da Noiva"],
    ["u-25", 500, "task", "task-03", "Encontre o objeto secreto"],
    ["u-07", 500, "tie", "tie", "Gravata do Noivo"],
    ["u-13", 300, "task", "task-02", "Tire uma foto com os noivos"],
  ];
  highlights.forEach(([userId, points, type, activityId, activityName], i) => {
    list.push({
      id: `se-h-${i}`,
      userId,
      activityId,
      activityName,
      points,
      date: atMinute(60 + i * 4),
      type,
    });
  });

  return list.sort((a, b) => a.date.localeCompare(b.date));
}

export const scoreEvents: ScoreEvent[] = buildScoreEvents();

export const taskCompletions = scoreEvents
  .filter((e) => e.type === "task" && tasks.some((t) => t.id === e.activityId))
  .map((e, i) => ({
    id: `tc-${i}`,
    userId: e.userId,
    taskId: e.activityId,
    date: e.date,
  }));
