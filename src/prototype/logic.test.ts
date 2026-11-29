import { describe, expect, it } from "vitest";
import { ME, NIGHT_NEED_ID, THURSDAY_SHIFT_ID, initialState } from "./data";
import * as logic from "./logic";

const need = (state: ReturnType<typeof initialState>, id: string) => logic.findNeed(state, id)!;

describe("ledige vagter og egnethed", () => {
  it("viser kun åbne vagter i vikarens faggruppe", () => {
    const state = initialState();
    const ids = logic.openShiftsForMe(state).map((n) => n.id);
    expect(ids).toEqual([NIGHT_NEED_ID, "n3", "n6", "n7", "n8"]);
  });

  it("spærrer en dagvagt lige efter en nattevagt på grund af hviletid", () => {
    const state = initialState();
    expect(logic.blockReason(state, need(state, "n3"))).toBeNull();
    logic.acceptOffer(state);
    expect(logic.blockReason(state, need(state, "n3"))).toMatch(/11 timers hvile/);
  });

  it("spærrer en vagt, der overlapper en af vikarens egne", () => {
    const state = initialState();
    const clash = { ...need(state, "n5"), profession: ME.profession, start: need(state, THURSDAY_SHIFT_ID).start + 60, end: need(state, THURSDAY_SHIFT_ID).end + 60 };
    expect(logic.blockReason(state, clash)).toMatch(/allerede en vagt/);
  });

  it("tilbyder ét tryk på kendte steder og interesse på ukendte", () => {
    const state = initialState();
    expect(logic.shiftOptions(state, need(state, "n6")).instant).toBe(true);
    expect(logic.shiftOptions(state, need(state, "n7")).instant).toBe(false);
    expect(logic.shiftOptions(state, need(state, NIGHT_NEED_ID)).offered).toBe(true);
  });
});

describe("tag vagt og interesse", () => {
  it("flytter en taget vagt til mine vagter og spærrer nabovagten", () => {
    const state = initialState();
    logic.takeShift(state, "n6");
    expect(logic.upcomingShifts(state).map((n) => n.id)).toContain("n6");
    expect(logic.openShiftsForMe(state).map((n) => n.id)).not.toContain("n6");
    // n7 begynder, når n6 slutter – ingen hvile imellem.
    expect(logic.shiftOptions(state, need(state, "n7")).blocked).toMatch(/hvile/);
  });

  it("nægter at tage en vagt på et sted, vikaren ikke er introduceret til", () => {
    const state = initialState();
    logic.takeShift(state, "n7");
    expect(need(state, "n7").status).toBe("open");
  });

  it("gør interesse synlig for disponenten og kan fortrydes", () => {
    const state = initialState();
    logic.showInterest(state, "n7");
    expect(state.vikar.interests).toEqual(["n7"]);
    expect(state.candidates.n7.find((c) => c.id === ME.id)?.state).toBe("interesseret");
    logic.withdrawInterest(state, "n7");
    expect(state.vikar.interests).toEqual([]);
    expect(state.candidates.n7.some((c) => c.id === ME.id)).toBe(false);
  });

  it("lader disponenten tildele en vagt til en interesseret, som så får besked", () => {
    const state = initialState();
    logic.showInterest(state, "n7");
    const before = logic.unreadNotifications(state);
    expect(logic.assignInterested(state, "n7", ME.id)).toBe(true);
    expect(need(state, "n7").filledBy).toBe(ME.name);
    expect(state.vikar.interests).toEqual([]);
    expect(logic.unreadNotifications(state)).toBe(before + 1);
    expect(state.vikar.notifications[0].title).toBe("Du har fået vagten");
  });

  it("tildeler ikke en vagt, som reglerne i mellemtiden spærrer", () => {
    const state = initialState();
    logic.showInterest(state, "n7");
    logic.takeShift(state, "n6");
    expect(logic.assignInterested(state, "n7", ME.id)).toBe(false);
    expect(need(state, "n7").status).toBe("open");
  });
});

describe("akutliste og tilgængelighed", () => {
  it("regner dagen som ledig, når vikaren skriver sig på akutlisten", () => {
    const state = initialState();
    logic.toggleAkut(state, 4, "dag");
    expect(state.vikar.akut["4-dag"]).toBe(true);
    expect(state.vikar.availability[4]).toBe("ledig");
  });

  it("rydder akutlisten for en dag, der meldes optaget", () => {
    const state = initialState();
    logic.toggleAkut(state, 1, "aften");
    logic.cycleAvailability(state, 1); // ledig -> optaget
    expect(state.vikar.availability[1]).toBe("optaget");
    expect(state.vikar.akut["1-aften"]).toBeUndefined();
  });

  it("tillader ikke akutliste i et tidsrum, hvor vikaren har en vagt", () => {
    const state = initialState();
    logic.toggleAkut(state, 2, "aften"); // torsdag aften er allerede en vagt
    expect(state.vikar.akut["2-aften"]).toBeUndefined();
    expect(logic.shiftInSlot(state, 2, "aften")?.id).toBe(THURSDAY_SHIFT_ID);
  });

  it("fjerner vikaren fra akutlisten, når vagten i tidsrummet tages", () => {
    const state = initialState();
    expect(logic.onAkutFor(state, need(state, NIGHT_NEED_ID))).toBe(true);
    expect(logic.akutCount(state, need(state, NIGHT_NEED_ID))).toBe(3);
    logic.acceptOffer(state);
    expect(state.vikar.akut["0-nat"]).toBeUndefined();
  });
});

describe("sygemelding", () => {
  it("frigiver vagten, starter erstatning og oplyser ikke årsagen til partneren", () => {
    const state = initialState();
    logic.acceptOffer(state);
    logic.reportSick(state, NIGHT_NEED_ID);
    const night = need(state, NIGHT_NEED_ID);
    expect(night.status).toBe("open");
    expect(night.reopened).toBe(true);
    expect(state.candidates[NIGHT_NEED_ID].find((c) => c.id === ME.id)?.state).toBe("syg");
    expect(state.candidates[NIGHT_NEED_ID].some((c) => c.state === "sendt")).toBe(true);
    expect(logic.upcomingShifts(state).map((n) => n.id)).not.toContain(NIGHT_NEED_ID);
    expect(logic.openShiftsForMe(state).map((n) => n.id)).not.toContain(NIGHT_NEED_ID);
    const toPartner = state.thread[state.thread.length - 1].text;
    expect(toPartner).toMatch(/forhindret/);
    expect(toPartner).not.toMatch(/syg/i);
  });

  it("finder afløsere, også når vagten ikke havde andre kandidater", () => {
    const state = initialState();
    logic.reportSick(state, THURSDAY_SHIFT_ID);
    expect(need(state, THURSDAY_SHIFT_ID).status).toBe("open");
    const offered = state.candidates[THURSDAY_SHIFT_ID].filter((c) => c.state === "sendt");
    expect(offered.length).toBeGreaterThan(0);
    logic.otherAccepts(state, THURSDAY_SHIFT_ID, offered[0].id);
    expect(need(state, THURSDAY_SHIFT_ID).filledBy).toBe(offered[0].name);
  });
});

describe("timer, beskeder og notifikationer", () => {
  it("sender bekræftede timer til partneren og giver vikaren besked ved godkendelse", () => {
    const state = initialState();
    logic.acceptOffer(state);
    logic.confirmHours(state); // vagten er ikke slut endnu
    expect(state.vikar.hoursConfirmed).toBe(false);
    logic.finishShift(state);
    logic.confirmHours(state);
    expect(state.timesheets.some((row) => row.id === "t-night" && row.status === "afventer")).toBe(true);
    logic.approveHours(state, "uden-afvigelse");
    expect(state.timesheets.find((row) => row.id === "t-night")?.status).toBe("godkendt");
    expect(state.timesheets.find((row) => row.deviation)?.status).toBe("afventer");
    expect(state.vikar.notifications[0].title).toBe("Dine timer er godkendt");
  });

  it("holder styr på ulæste beskeder i begge retninger", () => {
    const state = initialState();
    expect(logic.unreadChat(state, "vikar")).toBe(2);
    logic.sendChat(state, "vikar", "Jeg uploader beviset i morgen.");
    expect(logic.unreadChat(state, "vikar")).toBe(0);
    expect(logic.unreadChat(state, "tilkaldt")).toBe(1);
    logic.sendChat(state, "tilkaldt", "Tak, Anna.");
    expect(logic.unreadChat(state, "tilkaldt")).toBe(0);
    expect(logic.unreadChat(state, "vikar")).toBe(1);
    expect(state.vikar.notifications[0].title).toBe("Ny besked fra Tilkaldt");
  });

  it("fortæller vikaren, når en anden tager en vagt, vikaren var tilbudt", () => {
    const state = initialState();
    logic.otherAccepts(state, NIGHT_NEED_ID, "jp");
    expect(state.vikar.notifications[0].title).toBe("Vagten er taget");
    expect(logic.shiftOptions(state, need(state, NIGHT_NEED_ID)).offered).toBe(false);
    logic.acceptOffer(state);
    expect(need(state, NIGHT_NEED_ID).filledBy).toBe("Jonas Pedersen");
  });
});
