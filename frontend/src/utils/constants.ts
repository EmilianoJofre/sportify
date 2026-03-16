export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api/v1";
export const AUTH_STORAGE_KEY = "metric-auth-session";
export const THEME_STORAGE_KEY = "metric-ui-theme";

export const roleLabels: Record<string, string> = {
  admin: "Administrador",
  coach: "Entrenador",
  player: "Jugador",
  nutritionist: "Nutricionista",
  medical_staff: "Staff Medico"
};
