export type UserRole = "admin" | "coach" | "player" | "nutritionist" | "medical_staff";

export interface User {
  id: number;
  email: string;
  role: UserRole;
  first_name: string;
  last_name: string;
  full_name: string;
  phone?: string | null;
  active: boolean;
  player_id?: number | null;
}
