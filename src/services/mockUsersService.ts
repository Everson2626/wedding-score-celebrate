import { getState, setState } from "@/store/appStore";
import type { User } from "@/types";

export const mockUsersService = {
  list(): User[] {
    return getState().users;
  },
  listGuests(): User[] {
    return getState().users.filter((u) => u.role === "guest");
  },
  listAdmins(): User[] {
    return getState().users.filter((u) => u.role === "admin");
  },
  byTable(tableId: string): User[] {
    return getState().users.filter((u) => u.role === "guest" && u.tableId === tableId);
  },
  getById(id: string): User | undefined {
    return getState().users.find((u) => u.id === id);
  },
  getByQrCode(qrCode: string): User | undefined {
    return getState().users.find((u) => u.qrCode === qrCode.trim().toUpperCase());
  },
  /** Simulated identity check: last 4 digits of the mocked phone. */
  confirmIdentity(userId: string, last4: string): boolean {
    const user = this.getById(userId);
    if (!user) return false;
    const digits = user.phone.replace(/\D/g, "");
    return digits.slice(-4) === last4;
  },
  maskPhone(phone: string): string {
    const digits = phone.replace(/\D/g, "");
    return `•••• ${digits.slice(-4)}`;
  },
  signIn(userId: string) {
    const user = this.getById(userId);
    if (!user) return;
    setState((s) => ({ ...s, session: { userId, mode: user.role } }));
  },
  signOut() {
    setState((s) => ({ ...s, session: { userId: null, mode: null } }));
  },
  currentUser(): User | undefined {
    const { session, users } = getState();
    return users.find((u) => u.id === session.userId);
  },
};
