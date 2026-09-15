import { getState, setState } from "@/store/appStore";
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
  numberExists(number: number, exceptId?: string): boolean {
    return getState().tables.some((table) => table.number === number && table.id !== exceptId);
  },
  create(input: { name: string; number: number }): Table {
    const table: Table = {
      id: `mesa-${Date.now().toString(36)}`,
      name: input.name.trim(),
      number: input.number,
    };
    setState((state) => ({ ...state, tables: [...state.tables, table] }));
    return table;
  },
  update(id: string, input: { name: string; number: number }): boolean {
    if (!this.getById(id)) return false;
    setState((state) => ({
      ...state,
      tables: state.tables.map((table) =>
        table.id === id ? { ...table, name: input.name.trim(), number: input.number } : table,
      ),
    }));
    return true;
  },
};
