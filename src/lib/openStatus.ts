import { openingHours } from "@/lib/business";
import { addDays, closureOn } from "@/lib/holidays";

// Live "open now" status for the shop, always in Swiss time regardless of
// where the visitor is. Public holidays and company holidays count as closed.

// "Di – Fr 08:00–12:00 und 13:00–17:00, Sa 08:00–14:00"
export const hoursSummary = openingHours
  .filter((g) => g.periods.length)
  .map((g) => `${g.short} ${g.periods.map(([o, c]) => `${o}–${c}`).join(" und ")}`)
  .join(", ");

export const weekdayNames = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

// date is "YYYY-MM-DD", day the JavaScript weekday (0 = Sunday).
export type ShopClock = { date: string; day: number; minutes: number };

export const shopClock = (date: Date = new Date()): ShopClock => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Zurich",
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const isoDate = `${get("year")}-${get("month")}-${get("day")}`;
  return { date: isoDate, day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
};

// Opening periods on a date, empty when the shop is closed.
const periodsOn = (date: string, day: number) =>
  closureOn(date) ? [] : (openingHours.find((g) => g.days.includes(day))?.periods ?? []);

export type Reopening = { inDays: number; date: string; day: number; time: string };
export type OpenStatus =
  | { open: true; until: string }
  // closure: holiday name or reason, only on days that are normally open.
  | { open: false; closure?: string; reopens: Reopening };

export const openStatus = ({ date, day, minutes }: ShopClock): OpenStatus | null => {
  const today = periodsOn(date, day);
  const current = today.find(([o, c]) => minutes >= toMinutes(o) && minutes < toMinutes(c));
  if (current) return { open: true, until: current[1] };

  const laterToday = today.find(([o]) => toMinutes(o) > minutes);
  if (laterToday) return { open: false, reopens: { inDays: 0, date, day, time: laterToday[0] } };

  const normallyOpen = openingHours.some((g) => g.days.includes(day) && g.periods.length);
  const closure = normallyOpen ? closureOn(date) : undefined;

  // Two months ahead covers any company holidays.
  for (let inDays = 1; inDays <= 60; inDays++) {
    const next = (day + inDays) % 7;
    const nextDate = addDays(date, inDays);
    const periods = periodsOn(nextDate, next);
    if (periods.length) {
      return { open: false, closure, reopens: { inDays, date: nextDate, day: next, time: periods[0][0] } };
    }
  }
  return null;
};

const monthNames = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
];

// "heute um 13:00 Uhr", "morgen um 08:00 Uhr", "am Dienstag um 08:00 Uhr",
// "am 3. August um 08:00 Uhr". Short form, after "bis": "heute 13:00", "Dienstag 08:00".
export const describeReopening = ({ inDays, date, day, time }: Reopening, short = false) => {
  const [, month, dayOfMonth] = date.split("-").map(Number);
  const when =
    inDays === 0 ? "heute" : inDays === 1 ? "morgen" : inDays < 7 ? weekdayNames[day] : `${dayOfMonth}. ${monthNames[month - 1]}`;
  if (short) return `${inDays >= 7 ? "zum " : ""}${when} ${time}`;
  return `${inDays > 1 ? "am " : ""}${when} um ${time} Uhr`;
};
