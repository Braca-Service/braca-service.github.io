import { extraClosures } from "@/lib/business";

// Days the shop is closed outside the weekly opening hours. Dates are
// "YYYY-MM-DD" strings in Swiss time.

const iso = (date: Date) => date.toISOString().slice(0, 10);

export const addDays = (date: string, days: number) => iso(new Date(Date.parse(date) + days * 86_400_000));

// Gregorian Easter Sunday (Meeus/Jones/Butcher).
const easterSunday = (year: number) => {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return iso(new Date(Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1)));
};

// Public rest days in the canton of Lucerne on which shops must stay closed
// (Ruhetags- und Ladenschlussgesetz, SRL 855, § 1a and § 5). Mariä Empfängnis
// (8 December) is left out: shops may open that day. Berchtoldstag (2 January)
// is not in the law; add it to extraClosures if the shop closes.
export const publicHolidays = (year: number): { date: string; name: string }[] => {
  const easter = easterSunday(year);
  return [
    { date: `${year}-01-01`, name: "Neujahr" },
    { date: addDays(easter, -2), name: "Karfreitag" },
    { date: addDays(easter, 39), name: "Auffahrt" },
    { date: addDays(easter, 60), name: "Fronleichnam" },
    { date: `${year}-08-01`, name: "Bundesfeiertag" },
    { date: `${year}-08-15`, name: "Mariä Himmelfahrt" },
    { date: `${year}-11-01`, name: "Allerheiligen" },
    { date: `${year}-12-25`, name: "Weihnachten" },
    { date: `${year}-12-26`, name: "Stephanstag" },
  ];
};

// Why the shop is closed on this date, or undefined on a normal day.
export const closureOn = (date: string): string | undefined =>
  extraClosures.find((c) => date >= c.from && date <= c.to)?.reason ??
  publicHolidays(Number(date.slice(0, 4))).find((h) => h.date === date)?.name;
