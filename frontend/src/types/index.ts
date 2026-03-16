export * from "./user";
export * from "./player";
export * from "./match";

import type { Match } from "./match";
import type { Player, PlayerSummary, TeamSummary } from "./player";
import type { User } from "./user";

export interface ApiEnvelope<T> {
  data: T;
  meta?: Record<string, unknown>;
  included?: Record<string, unknown>;
}

export interface AuthPayload {
  user: User;
  player: Player | null;
}

export interface AuthMeta {
  access_token: string;
  refresh_token: string;
  expires_at: string;
}

export interface SessionPayload {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  user: User;
  player: Player | null;
}

export interface DashboardOverview {
  active_players: number;
  active_teams: number;
  upcoming_matches: number;
  active_injuries: number;
  win_rate: number;
  goals_for: number;
  goals_against: number;
  recent_form: string[];
}

export interface TeamStats {
  team?: TeamSummary | null;
  wins: number;
  draws: number;
  losses: number;
  goals_for: number;
  goals_against: number;
  average_rating: number;
  last_10_results: string[];
}

export interface DashboardOverviewResponse {
  data: DashboardOverview;
  included?: {
    recent_matches?: Match[];
  };
}

export interface PhysicalAssessment {
  id: number;
  assessment_date: string;
  weight?: number | null;
  body_fat_percentage?: number | null;
  muscle_mass_percentage?: number | null;
  vo2_max?: number | null;
  speed_test?: number | null;
  vertical_jump?: number | null;
  flexibility_score?: number | null;
  notes?: string | null;
  player: PlayerSummary;
}

export interface NutritionPlan {
  id: number;
  start_date: string;
  end_date: string;
  daily_calories?: number | null;
  daily_protein_g?: number | null;
  daily_carbs_g?: number | null;
  daily_fats_g?: number | null;
  meal_plan?: Record<string, string[]>;
  restrictions?: string | null;
  notes?: string | null;
  active: boolean;
  player: PlayerSummary;
}

export interface InjuryRecord {
  id: number;
  injury_date: string;
  injury_type: string;
  affected_area: string;
  severity: string;
  expected_recovery_date?: string | null;
  actual_recovery_date?: string | null;
  treatment_plan?: string | null;
  status: string;
  player: PlayerSummary;
}

export interface TrainingSession {
  id: number;
  session_date: string;
  duration_minutes: number;
  session_type: string;
  intensity: string;
  description?: string | null;
  team: TeamSummary;
}

export interface TeamPlayerAssignment {
  id: number;
  joined_at: string;
  left_at?: string | null;
  is_active: boolean;
  team: TeamSummary;
  player: PlayerSummary;
}
