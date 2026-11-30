export const SITE_TIME_ZONE = "Asia/Colombo";

/** Today's date in Sri Lanka as YYYY-MM-DD (works the same in browser and server). */
export function todayInColombo(now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: SITE_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Formats a date for display, e.g. "27 November 2026". */
export function formatDate(value: Date | string): string {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE_TIME_ZONE,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** "2026-11-27" -> "27 November 2026" without time-zone shifting. */
export function formatIsoDay(isoDay: string): string {
  const [y, m, d] = isoDay.split("-").map(Number);
  return formatDate(new Date(Date.UTC(y, m - 1, d, 6)));
}

/** Value for <input type="datetime-local"> in Colombo time. */
export function toColomboLocalInput(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SITE_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

/** Parses a datetime-local value entered in Colombo time (UTC+05:30, no DST). */
export function fromColomboLocalInput(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null;
  const date = new Date(`${value}:00+05:30`);
  return Number.isNaN(date.getTime()) ? null : date;
}
