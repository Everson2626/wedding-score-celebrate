// Single entry point for the data layer. Swapping the mocks for real HTTP
// services later only requires changing these exports.
export { mockUsersService } from "./mockUsersService";
export { mockTablesService } from "./mockTablesService";
export { mockTasksService } from "./mockTasksService";
export { mockQuizService } from "./mockQuizService";
export { mockPhotosService } from "./mockPhotosService";
export { mockRankingService } from "./mockRankingService";
export { mockScoreService } from "./mockScoreService";
export { mockPaymentService, formatBRL } from "./mockPaymentService";
