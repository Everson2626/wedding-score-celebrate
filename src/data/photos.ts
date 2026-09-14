import type { Photo } from "@/types";
import { users } from "./users";
import { atMinute } from "./eventClock";

const picks: Array<[userId: string, minute: number, scored: boolean]> = [
  ["u-01", 8, true],
  ["u-01", 10, false],
  ["u-03", 12, true],
  ["u-07", 15, true],
  ["u-07", 21, false],
  ["u-09", 24, true],
  ["u-13", 26, true],
  ["u-13", 37, true],
  ["u-15", 30, true],
  ["u-18", 33, true],
  ["u-20", 41, true],
  ["u-22", 44, true],
  ["u-25", 48, true],
  ["u-25", 52, false],
  ["u-28", 55, true],
  ["u-30", 61, true],
  ["u-05", 66, true],
];

export const photos: Photo[] = picks.map(([userId, minute, scored], i) => {
  const user = users.find((u) => u.id === userId);
  return {
    id: `ph-${String(i + 1).padStart(2, "0")}`,
    userId,
    userName: user?.name ?? "Convidado",
    image: `https://picsum.photos/seed/casamento-${i + 1}/600/600`,
    date: atMinute(minute),
    scored,
    points: scored ? 50 : 0,
  };
});
