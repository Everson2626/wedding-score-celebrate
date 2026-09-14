import { getState } from "@/store/appStore";
import { mockScoreService } from "./mockScoreService";

export interface RankedUser {
  position: number;
  userId: string;
  name: string;
  tableId: string | null;
  tableName: string;
  points: number;
}

export interface RankedTable {
  position: number;
  tableId: string;
  name: string;
  guests: number;
  total: number;
  average: number;
}

export const mockRankingService = {
  getIndividualRanking(): RankedUser[] {
    const { users, tables } = getState();
    return users
      .filter((u) => u.role === "guest")
      .map((u) => ({
        userId: u.id,
        name: u.name,
        tableId: u.tableId,
        tableName: tables.find((t) => t.id === u.tableId)?.name ?? "—",
        points: mockScoreService.getUserScore(u.id),
      }))
      .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name))
      .map((u, i) => ({ ...u, position: i + 1 }));
  },

  getUserPosition(userId: string): number {
    return this.getIndividualRanking().find((r) => r.userId === userId)?.position ?? 0;
  },

  /** Table ranking uses the AVERAGE points per guest, never the sum. */
  getTableRanking(): RankedTable[] {
    const { tables, users } = getState();
    return tables
      .map((table) => {
        const guests = users.filter((u) => u.role === "guest" && u.tableId === table.id);
        const total = guests.reduce((sum, g) => sum + mockScoreService.getUserScore(g.id), 0);
        const average = guests.length ? Math.round(total / guests.length) : 0;
        return { tableId: table.id, name: table.name, guests: guests.length, total, average };
      })
      .sort((a, b) => b.average - a.average)
      .map((t, i) => ({ ...t, position: i + 1 }));
  },
};
