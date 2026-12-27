/* Slot- und Preislogik ohne Bezug zur Oberfläche, damit sie testbar bleibt. */
(function (root) {
  const pad = n => String(n).padStart(2, "0");
  const zeit = min => Math.floor(min / 60) + "." + pad(min % 60);
  const plusTage = (iso, n) => {
    const d = new Date(iso + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  };

  /* Aktuelles Datum und Uhrzeit in Zürich, unabhängig vom Gerät. */
  function jetzt(date) {
    const p = {};
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Zurich", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(date || new Date()).forEach(x => { p[x.type] = x.value; });
    return { tag: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
  }

  function ostern(j) {
    const a = j % 19, b = Math.floor(j / 100), c = j % 100, d = Math.floor(b / 4), e = b % 4;
    const g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 19 * l) / 433);
    const mo = Math.floor((h + l - 7 * m + 90) / 25), t = (h + l - 7 * m + 33 * mo + 19) % 32;
    return `${j}-${pad(mo)}-${pad(t)}`;
  }

  function offen(iso) {
    const wt = new Date(iso + "T12:00:00Z").getUTCDay();
    if (wt === 0 || wt === 6) return false;
    if (["01-01", "01-02", "05-01", "08-01", "12-25", "12-26"].includes(iso.slice(5))) return false;
    const o = ostern(+iso.slice(0, 4));
    return ![-2, 1, 39, 50].some(n => plusTage(o, n) === iso);
  }

  /* Platzhalter für das spätere Bestellsystem: immer gleiche, erfundene Belegung pro Tag. */
  function belegt(iso, i, spitze, max) {
    let h = 2166136261;
    for (const c of iso + "#" + i) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13;
    const z = (h >>> 0) / 4294967296;
    return Math.min(max, Math.floor(z * 4) + (spitze ? 2 : 0));
  }

  const istSpitze = (cfg, min) => min >= cfg.slots.spitzeVon && min < cfg.slots.spitzeBis;

  function slots(cfg, iso, now) {
    const s = cfg.slots;
    return Array.from({ length: s.anzahl }, (_, i) => {
      const min = s.start + i * s.dauer, spitze = istSpitze(cfg, min);
      const vorbei = iso < now.tag || (iso === now.tag && now.min > min - s.vorlauf);
      return {
        min, zeit: zeit(min), spitze, vorbei,
        frei: vorbei ? 0 : s.online - belegt(iso, i, spitze, s.online),
        preis: spitze ? cfg.preise.spitze : cfg.preise.rand
      };
    });
  }

  function tage(cfg, now) {
    const r = [];
    for (let n = 0; n <= cfg.slots.tageVoraus; n++) {
      const iso = plusTage(now.tag, n);
      if (offen(iso) && slots(cfg, iso, now).some(s => !s.vorbei)) r.push(iso);
    }
    return r;
  }

  const total = (cfg, menues, getraenke, min) =>
    menues * (min != null && istSpitze(cfg, min) ? cfg.preise.spitze : cfg.preise.rand) +
    getraenke * cfg.preise.getraenk;

  const api = { zeit, plusTage, jetzt, ostern, offen, slots, tage, total };
  if (typeof module !== "undefined") module.exports = api;
  else root.Slots = api;
})(this);
