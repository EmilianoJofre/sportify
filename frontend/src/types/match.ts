import type { PlayerSummary, TeamSummary } from "./player";

export interface Match {
  id: number;
  opponent_name: string;
  match_date: string;
  location: string;
  match_type: string;
  home_score?: number | null;
  away_score?: number | null;
  is_home: boolean;
  status: string;
  notes?: string | null;
  team_score?: number | null;
  opponent_score?: number | null;
  result?: string;
  team: TeamSummary;
}

export interface MatchPerformance {
  id: number;
  minutes_played?: number | null;
  goals?: number | null;
  assists?: number | null;
  yellow_cards?: number | null;
  red_cards?: number | null;
  rating?: number | null;
  notes?: string | null;
  match: Match;
  player: PlayerSummary;
}
