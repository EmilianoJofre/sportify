import { roleLabels } from "./constants";

export function formatDate(value?: string | null, options?: Intl.DateTimeFormatOptions) {
  if (!value) return "-";

  return new Intl.DateTimeFormat("es-CL", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...options
  }).format(new Date(value));
}

export function formatDateTime(value?: string | null) {
  return formatDate(value, {
    hour: "2-digit",
    minute: "2-digit"
  });
}

export function formatRole(role?: string | null) {
  if (!role) return "-";
  return roleLabels[role] ?? role;
}

export function formatResult(result?: string | null) {
  switch (result) {
    case "win":
      return "Victoria";
    case "loss":
      return "Derrota";
    case "draw":
      return "Empate";
    default:
      return "Pendiente";
  }
}

export function formatMetric(value?: number | null, suffix = "") {
  if (value === null || value === undefined || Number.isNaN(value)) return "-";
  return `${value}${suffix}`;
}
