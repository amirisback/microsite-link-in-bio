import type { DayKey, OperatingHourSlot } from "@/data/cafe-data";

export interface StoreStatus {
  isOpen: boolean;
  closingSoon: boolean;
  currentDayKey: DayKey;
  todaySlot: OperatingHourSlot | null;
  minutesUntilClose: number | null;
  nextOpenDayKey: DayKey;
  nextOpenTime: string;
}

const ORDERED_DAYS: DayKey[] = [
  "sun",
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
];

const WEEKDAY_MAP: Record<string, DayKey> = {
  Sun: "sun",
  Mon: "mon",
  Tue: "tue",
  Wed: "wed",
  Thu: "thu",
  Fri: "fri",
  Sat: "sat",
};

const CLOSING_SOON_THRESHOLD_MINUTES = 45;
const WIB_TIMEZONE = "Asia/Jakarta";

function parseTimeToMinutes(time: string): number {
  const [hoursStr, minutesStr] = time.split(":");
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  if (
    !Number.isFinite(hours) ||
    !Number.isFinite(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    throw new Error(`Invalid time format: "${time}". Expected HH:MM.`);
  }
  return hours * 60 + minutes;
}

function getWibClock(date: Date): {
  dayKey: DayKey;
  dayIndex: number;
  currentMinutes: number;
} {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: WIB_TIMEZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hourRaw = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");

  // Intl may emit 24 at midnight in some runtimes
  const hour = hourRaw === 24 ? 0 : hourRaw;
  const dayKey = WEEKDAY_MAP[weekday] ?? "mon";
  const dayIndex = ORDERED_DAYS.indexOf(dayKey);

  return {
    dayKey,
    dayIndex,
    currentMinutes: hour * 60 + minute,
  };
}

/**
 * Calculates real-time open/closed store status based on Asia/Jakarta (WIB) timezone.
 */
export function getStoreStatus(
  schedule: OperatingHourSlot[],
  now: Date = new Date()
): StoreStatus {
  const { dayKey, dayIndex, currentMinutes } = getWibClock(now);
  const slotMap = new Map<DayKey, OperatingHourSlot>();
  for (const slot of schedule) {
    slotMap.set(slot.day, slot);
  }

  const todaySlot = slotMap.get(dayKey) ?? null;

  if (todaySlot) {
    const openMinutes = parseTimeToMinutes(todaySlot.open);
    const closeMinutes = parseTimeToMinutes(todaySlot.close);

    if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
      const minutesUntilClose = closeMinutes - currentMinutes;
      return {
        isOpen: true,
        closingSoon: minutesUntilClose <= CLOSING_SOON_THRESHOLD_MINUTES,
        currentDayKey: dayKey,
        todaySlot,
        minutesUntilClose,
        nextOpenDayKey: dayKey,
        nextOpenTime: todaySlot.open,
      };
    }

    // Before today's opening time
    if (currentMinutes < openMinutes) {
      return {
        isOpen: false,
        closingSoon: false,
        currentDayKey: dayKey,
        todaySlot,
        minutesUntilClose: null,
        nextOpenDayKey: dayKey,
        nextOpenTime: todaySlot.open,
      };
    }
  }

  // Look ahead for the next day with an operating slot
  for (let offset = 1; offset <= 7; offset += 1) {
    const candidateDay = ORDERED_DAYS[(dayIndex + offset) % 7] as DayKey;
    const candidateSlot = slotMap.get(candidateDay);
    if (candidateSlot) {
      return {
        isOpen: false,
        closingSoon: false,
        currentDayKey: dayKey,
        todaySlot,
        minutesUntilClose: null,
        nextOpenDayKey: candidateDay,
        nextOpenTime: candidateSlot.open,
      };
    }
  }

  return {
    isOpen: false,
    closingSoon: false,
    currentDayKey: dayKey,
    todaySlot,
    minutesUntilClose: null,
    nextOpenDayKey: dayKey,
    nextOpenTime: "08:00",
  };
}
