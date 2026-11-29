import { describe, expect, it } from "vitest";
import { dayGradient } from "@/components/DayBand";
import { dateShort, parseSpan, untilLong, weekday, whenLabel } from "./time";

const DAY = 1440;

describe("tid", () => {
  it("beskriver, hvornår en vagt ligger, set fra nu", () => {
    const now = 18 * 60 + 49;
    expect(whenLabel(23 * 60, now)).toBe("I nat");
    expect(whenLabel(20 * 60, now)).toBe("I dag");
    expect(whenLabel(DAY + 7 * 60, now)).toBe("I morgen");
    expect(whenLabel(3 * DAY + 23 * 60, now)).toBe("Fredag");
  });

  it("kender scenariets ugedage og datoer", () => {
    expect(weekday(0)).toBe("Tirsdag");
    expect(weekday(6, true)).toBe("Man");
    expect(weekday(7)).toBe("Tirsdag");
    expect(dateShort(0)).toBe("01/12");
    expect(dateShort(27)).toBe("28/12");
  });

  it("skriver ventetid i døgn, når der er længe til", () => {
    expect(untilLong(0, 251)).toBe("4 timer og 11 minutter");
    expect(untilLong(0, 3 * DAY + 12 * 60)).toBe("3 døgn og 12 timer");
    expect(untilLong(0, 2 * DAY)).toBe("2 døgn");
  });

  it("læser et tidsrum, også hen over midnat", () => {
    expect(parseSpan("15:00–23:30")).toEqual({ start: 900, end: 1410 });
    expect(parseSpan("23:00–07:00")).toEqual({ start: 1380, end: 1860 });
  });

  it("tegner døgnbåndet rigtigt for en vagt flere dage ude", () => {
    // Lørdag fra midnat: nat til 07, dag til 15, aften til 23 og nat igen.
    const gradient = dayGradient(4 * DAY);
    expect(gradient.match(/#cdc3f4/g)?.length).toBe(2);
    expect(gradient).toContain("#f6df8e 29.17% 62.50%");
    expect(gradient).toContain("#f9c8a8 62.50% 95.83%");
  });
});
