import { useEffect, useState } from "react";
import { useAppState } from "@/store/appStore";
import { mockRankingService, mockScoreService, mockTablesService } from "@/services";

export function useSession() {
  const state = useAppState();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const user = state.users.find((u) => u.id === state.session.userId) ?? null;
  const table = mockTablesService.getById(user?.tableId ?? null) ?? null;

  return {
    state,
    user: hydrated ? user : null,
    table,
    mode: state.session.mode,
    isAdmin: hydrated && state.session.mode === "admin",
    points: hydrated && user ? mockScoreService.getUserScore(user.id) : 0,
    position: hydrated && user ? mockRankingService.getUserPosition(user.id) : 0,
  };
}
