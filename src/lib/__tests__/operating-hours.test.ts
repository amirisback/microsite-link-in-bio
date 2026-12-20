import { describe, it, expect } from "vitest";
import { getStoreStatus } from "../operating-hours";
import { buildWhatsAppUrl } from "../whatsapp";
import type { OperatingHourSlot } from "@/data/cafe-data";

const schedule: OperatingHourSlot[] = [
  { day: "mon", open: "08:00", close: "21:00" },
  { day: "tue", open: "08:00", close: "21:00" },
  { day: "wed", open: "08:00", close: "21:00" },
  { day: "thu", open: "08:00", close: "21:00" },
  { day: "fri", open: "13:00", close: "22:00" },
  { day: "sat", open: "07:30", close: "22:00" },
  { day: "sun", open: "07:30", close: "22:00" },
];

describe("Operating Hours Status Helper (WIB / Asia/Jakarta)", () => {
  it("reports open during regular weekday operating hours", () => {
    // 2026-12-21 is Monday; 03:00 UTC = 10:00 WIB
    const status = getStoreStatus(schedule, new Date("2026-12-21T03:00:00Z"));
    expect(status.currentDayKey).toBe("mon");
    expect(status.isOpen).toBe(true);
    expect(status.closingSoon).toBe(false);
    expect(status.minutesUntilClose).toBe(11 * 60);
  });

  it("flags closingSoon when 45 minutes or fewer remain", () => {
    // Monday 20:30 WIB = 13:30 UTC
    const status = getStoreStatus(schedule, new Date("2026-12-21T13:30:00Z"));
    expect(status.isOpen).toBe(true);
    expect(status.closingSoon).toBe(true);
    expect(status.minutesUntilClose).toBe(30);
  });

  it("reports closed before opening time and points to today's opening", () => {
    // Friday 10:00 WIB = 03:00 UTC (opens 13:00 WIB)
    const status = getStoreStatus(schedule, new Date("2026-12-25T03:00:00Z"));
    expect(status.currentDayKey).toBe("fri");
    expect(status.isOpen).toBe(false);
    expect(status.nextOpenDayKey).toBe("fri");
    expect(status.nextOpenTime).toBe("13:00");
  });

  it("reports closed after closing time and points to next day opening", () => {
    // Friday 22:15 WIB = 15:15 UTC -> next open is Saturday 07:30 WIB
    const status = getStoreStatus(schedule, new Date("2026-12-25T15:15:00Z"));
    expect(status.currentDayKey).toBe("fri");
    expect(status.isOpen).toBe(false);
    expect(status.nextOpenDayKey).toBe("sat");
    expect(status.nextOpenTime).toBe("07:30");
  });

  it("handles UTC-to-WIB midnight rollover correctly", () => {
    // Saturday 17:30 UTC = Sunday 00:30 WIB
    const status = getStoreStatus(schedule, new Date("2026-12-26T17:30:00Z"));
    expect(status.currentDayKey).toBe("sun");
    expect(status.isOpen).toBe(false);
    expect(status.nextOpenDayKey).toBe("sun");
    expect(status.nextOpenTime).toBe("07:30");
  });

  it("handles exact closing boundary as closed", () => {
    // Monday 21:00 WIB = 14:00 UTC
    const status = getStoreStatus(schedule, new Date("2026-12-21T14:00:00Z"));
    expect(status.isOpen).toBe(false);
    expect(status.nextOpenDayKey).toBe("tue");
    expect(status.nextOpenTime).toBe("08:00");
  });

  it("handles weekend early opening correctly", () => {
    // Saturday 07:45 WIB = 00:45 UTC
    const status = getStoreStatus(schedule, new Date("2026-12-26T00:45:00Z"));
    expect(status.currentDayKey).toBe("sat");
    expect(status.isOpen).toBe(true);
    expect(status.closingSoon).toBe(false);
  });

  it("skips days missing from schedule when finding next opening", () => {
    const partialSchedule: OperatingHourSlot[] = [
      { day: "mon", open: "09:00", close: "17:00" },
      { day: "wed", open: "10:00", close: "18:00" },
    ];
    // Tuesday 12:00 WIB = 05:00 UTC
    const status = getStoreStatus(
      partialSchedule,
      new Date("2026-12-22T05:00:00Z")
    );
    expect(status.isOpen).toBe(false);
    expect(status.nextOpenDayKey).toBe("wed");
    expect(status.nextOpenTime).toBe("10:00");
  });
});

describe("WhatsApp URL Builder", () => {
  it("strips non-digits and encodes message safely", () => {
    const url = buildWhatsAppUrl(
      "+62 812-3456-7890",
      "Halo Kedai, pesan 2x Es Kopi Susu!"
    );
    expect(url).toBe(
      "https://wa.me/6281234567890?text=Halo%20Kedai%2C%20pesan%202x%20Es%20Kopi%20Susu!"
    );
  });
});
