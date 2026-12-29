import { DateHelper } from "../date";

// "İndi" sabitlənir ki, nəticə testin işə düşdüyü gündən asılı olmasın
const NOW = new Date("2026-12-01T12:00:00Z");

const fromNow = (ms: number) => new Date(NOW.getTime() + ms);

describe("DateHelper", () => {
  beforeEach(() => {
    jest.useFakeTimers({ now: NOW });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe("DAY_MS", () => {
    it("equals the number of milliseconds in a day", () => {
      expect(DateHelper.DAY_MS).toBe(86_400_000);
    });
  });

  describe("daysUntil", () => {
    it("returns whole days when date is in the future", () => {
      expect(DateHelper.daysUntil(fromNow(5 * DateHelper.DAY_MS))).toBe(5);
    });

    it("rounds up when part of a day is left", () => {
      expect(DateHelper.daysUntil(fromNow(1))).toBe(1);
      expect(DateHelper.daysUntil(fromNow(DateHelper.DAY_MS + 1))).toBe(2);
    });

    it("returns 0 when date is now", () => {
      expect(DateHelper.daysUntil(NOW)).toBe(0);
    });

    it("returns a negative number when date passed over a day ago", () => {
      expect(DateHelper.daysUntil(fromNow(-3 * DateHelper.DAY_MS))).toBe(-3);
    });

    it("returns the same result for string, number and Date inputs", () => {
      const date = new Date("2026-12-15T12:00:00Z");

      expect(DateHelper.daysUntil(date.toISOString())).toBe(14);
      expect(DateHelper.daysUntil(date.getTime())).toBe(14);
      expect(DateHelper.daysUntil(date)).toBe(14);
    });

    it("returns NaN when date is empty or invalid", () => {
      expect(DateHelper.daysUntil("")).toBeNaN();
      expect(DateHelper.daysUntil("not-a-date")).toBeNaN();
    });
  });

  describe("isExpired", () => {
    it("returns false when date is in the future", () => {
      expect(DateHelper.isExpired(fromNow(1))).toBe(false);
    });

    it("returns true when date is now", () => {
      expect(DateHelper.isExpired(NOW)).toBe(true);
    });

    it("returns true when date passed less than a day ago", () => {
      expect(DateHelper.isExpired(fromNow(-1))).toBe(true);
    });

    it("returns false when date is invalid", () => {
      expect(DateHelper.isExpired("not-a-date")).toBe(false);
    });
  });

  describe("isWithinDays", () => {
    it("returns true when fewer days are left than the limit", () => {
      expect(DateHelper.isWithinDays(fromNow(3 * DateHelper.DAY_MS), 7)).toBe(true);
    });

    it("returns true when exactly the limit is left", () => {
      expect(DateHelper.isWithinDays(fromNow(7 * DateHelper.DAY_MS), 7)).toBe(true);
    });

    it("returns false when more time is left than the limit", () => {
      expect(DateHelper.isWithinDays(fromNow(7 * DateHelper.DAY_MS + 1), 7)).toBe(false);
    });

    it("returns true when date has already passed", () => {
      expect(DateHelper.isWithinDays(fromNow(-DateHelper.DAY_MS), 7)).toBe(true);
    });

    it("returns false when date is invalid", () => {
      expect(DateHelper.isWithinDays("not-a-date", 7)).toBe(false);
    });
  });

  describe("format", () => {
    // Lokal vaxtla yaradılır ki, nəticə saat qurşağından asılı olmasın
    const date = new Date(2026, 11, 5);

    it("returns DD.MM.YYYY when locale is not given", () => {
      expect(DateHelper.format(date)).toBe("05.12.2026");
    });

    it("returns date in the given locale when locale is passed", () => {
      expect(DateHelper.format(date, "en-US")).toBe("12/5/2026");
    });

    it("returns 'Invalid Date' when date is invalid", () => {
      expect(DateHelper.format("not-a-date")).toBe("Invalid Date");
    });
  });
});
