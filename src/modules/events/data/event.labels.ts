import type { EventEntry } from "@app-types/event";

type EventType = NonNullable<EventEntry["type"]>;

export const eventTypeLabels: Record<EventType, string> = {
  conference: "Congreso",
  workshop: "Taller",
  meetup: "Encuentro",
  webinar: "Webinar",
};

const LOCALE = "es-PE";

/** Splits a date into the parts used by the date badge (day / month / year). */
export const getDateParts = (date: Date) => ({
  day: new Intl.DateTimeFormat(LOCALE, { day: "2-digit", timeZone: "UTC" }).format(date),
  month: new Intl.DateTimeFormat(LOCALE, { month: "short", timeZone: "UTC" })
    .format(date)
    .replace(".", ""),
  year: new Intl.DateTimeFormat(LOCALE, { year: "numeric", timeZone: "UTC" }).format(date),
});
