import { describe, expect, it } from "vitest";
import { calcPay, totalPay } from "./pay";

const h = (hours: number, minutes = 0) => hours * 60 + minutes;

describe("calcPay", () => {
  it("giver grundløn og nattillæg for en vågen nattevagt 23:00–07:00", () => {
    const lines = calcPay(h(23), h(31));
    expect(lines).toEqual([
      { code: "GRUNDLOEN", label: "Grundløn", hours: 8, rate: 205, amount: 1640, from: "23:00", to: "07:00" },
      { code: "NATTILLAEG", label: "Nattillæg", hours: 7, rate: 48, amount: 336, from: "23:00", to: "06:00" },
    ]);
    expect(totalPay(lines)).toBe(1976);
  });

  it("giver kun grundløn for en dagvagt 07:00–15:00", () => {
    const lines = calcPay(h(7), h(15));
    expect(lines.map((l) => l.code)).toEqual(["GRUNDLOEN"]);
    expect(totalPay(lines)).toBe(1640);
  });

  it("giver nattillæg for den del af en aftenvagt, der ligger efter kl. 23", () => {
    const lines = calcPay(h(15), h(23, 30));
    const night = lines.find((l) => l.code === "NATTILLAEG");
    expect(night?.hours).toBe(0.5);
    expect(night?.amount).toBe(24);
    expect(night?.from).toBe("23:00");
    expect(night?.to).toBe("23:30");
  });

  it("tæller aldrig mere nattillæg end vagtens længde", () => {
    for (let start = 0; start < 24 * 60; start += 45) {
      const lines = calcPay(start, start + 8 * 60);
      const base = lines.find((l) => l.code === "GRUNDLOEN");
      const night = lines.find((l) => l.code === "NATTILLAEG");
      expect(base?.hours).toBe(8);
      expect(night?.hours ?? 0).toBeLessThanOrEqual(7);
    }
  });

  it("er deterministisk", () => {
    expect(calcPay(h(23), h(31))).toEqual(calcPay(h(23), h(31)));
  });

  it("afviser en vagt, der slutter før den starter", () => {
    expect(() => calcPay(h(8), h(7))).toThrow();
  });
});
