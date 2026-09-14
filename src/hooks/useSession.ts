import { useAppState } from "@/store/appStore";
import { mockRankingService, mockScoreService, mockTablesService } from "@/services";

export function useSession() {
  const state = useAppState();
  const user = state.users.find((u) => u.id === state.session.userId) ?? null;
  const table = mockTablesService.getById(user?.tableId ?? null) ?? null;

  return {
    state,
    user,
    table,
    mode: state.session.mode,
    isAdmin: state.session.mode === "admin",
    points: user ? mockScoreService.getUserScore(user.id) : 0,
    position: user ? mockRankingService.getUserPosition(user.id) : 0,
  };
}
