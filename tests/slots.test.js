const test = require("node:test"), assert = require("node:assert");
const cfg = require("../assets/config.js"), S = require("../assets/slots.js");
const frueh = { tag: "2028-01-10", min: 0 };

test("15 Slots von 11.30 bis 13.50 Uhr", () => {
  const s = S.slots(cfg, "2028-01-10", frueh);
  assert.equal(s.length, 15);
  assert.equal(s[0].zeit, "11.30");
  assert.equal(s[14].zeit, "13.50");
});
test("Spitzenpreis gilt nur von 12 bis 13 Uhr", () => {
  const p = Object.fromEntries(S.slots(cfg, "2028-01-10", frueh).map(s => [s.zeit, s.preis]));
  assert.deepEqual([p["11.50"], p["12.00"], p["12.50"], p["13.00"]], [16.5, 18.5, 18.5, 16.5]);
});
test("Buchbar bis genau 10 Minuten vor Beginn", () => {
  const um = min => S.slots(cfg, "2028-01-10", { tag: "2028-01-10", min })[3].vorbei;
  assert.equal(um(11 * 60 + 50), false);
  assert.equal(um(11 * 60 + 51), true);
});
test("Freie Plätze liegen immer zwischen 0 und 5", () => {
  for (let i = 0; i < 200; i++)
    for (const s of S.slots(cfg, S.plusTage("2028-01-10", i), frueh)) assert.ok(s.frei >= 0 && s.frei <= 5);
});
test("Wochenende und Feiertage sind geschlossen", () => {
  assert.equal(S.ostern(2028), "2028-04-16");
  for (const d of ["2028-01-08", "2028-01-01", "2028-04-14", "2028-04-17", "2028-05-25", "2028-06-05"]) assert.equal(S.offen(d), false, d);
  assert.equal(S.offen("2028-01-10"), true);
});
test("Zeit gilt für Zürich, auch im Sommer", () => {
  assert.deepEqual(S.jetzt(new Date("2028-07-03T22:30:00Z")), { tag: "2028-07-04", min: 30 });
});
test("Total mit Menüs und Getränken", () => {
  assert.equal(S.total(cfg, 2, 1, 12 * 60 + 30), 41);
  assert.equal(S.total(cfg, 2, 1, 13 * 60), 37);
});
