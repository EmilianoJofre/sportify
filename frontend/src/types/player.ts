import type { User } from "./user";

export interface TeamSummary {
  id: number;
  name: string;
  category: string;
  season: string;
  active: boolean;
}

export interface DocumentAsset {
  id: number;
  filename: string;
  url: string;
}

export interface PlayerSummary {
  id: number;
  user_id: number;
  full_name: string;
  jersey_number?: number | null;
  position?: string | null;
  photo_url?: string | null;
}

export interface Player extends PlayerSummary {
  email?: string | null;
  phone?: string | null;
  date_of_birth?: string | null;
  age?: number | null;
  height?: number | null;
  weight?: number | null;
  blood_type?: string | null;
  emergency_contact_name?: string | null;
  emergency_contact_phone?: string | null;
  contract_start_date?: string | null;
  contract_end_date?: string | null;
  active_team?: TeamSummary | null;
  user?: User;
  documents?: DocumentAsset[];
}
