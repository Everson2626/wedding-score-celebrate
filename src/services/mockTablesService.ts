import { getState } from "@/store/appStore";
import type { Table } from "@/types";

export const mockTablesService = {
  list(): Table[] {
    return getState().tables;
  },
  getById(id: string | null | undefined): Table | undefined {
    if (!id) return undefined;
    return getState().tables.find((t) => t.id === id);
  },
  guestCount(tableId: string): number {
    return getState().users.filter((u) => u.role === "guest" && u.tableId === tableId).length;
  },
};
