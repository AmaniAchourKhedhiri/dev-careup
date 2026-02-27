export function formatDate(isoDate?: string): string {
  if (!isoDate) return "—";
  try {
    const d = new Date(isoDate);
    return d.toLocaleDateString("fr-TN", { day: "2-digit", month: "2-digit", year: "numeric" });
  } catch { return isoDate; }
}

/** Alias de formatDate — utilisé dans les listes de demandes */
export const formatDateShort = formatDate;

export function formatTime(isoDate?: string): string {
  if (!isoDate) return "—";
  try {
    const d = new Date(isoDate);
    return d.toLocaleTimeString("fr-TN", { hour: "2-digit", minute: "2-digit" });
  } catch { return isoDate; }
}

export function formatDateTime(isoDate?: string): string {
  if (!isoDate) return "—";
  return `${formatDate(isoDate)} ${formatTime(isoDate)}`;
}

export function initials(name: string): string {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}
