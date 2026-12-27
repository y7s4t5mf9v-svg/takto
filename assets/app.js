{
  const $ = id => document.getElementById(id);
  const cfg = TAKTO, chf = n => "CHF " + n.toFixed(2);
  const neuesMenue = () => cfg.fuellungen.map(f => f.id);
  const leer = () => ({ schritt: 1, menues: [neuesMenue()], aktiv: 0, koriander: true, mehrweg: false, getraenke: 0, tag: null, min: null, name: "", fertig: false });
  let z = leer(), neuerTaco = null, meldung = "", geradeLeer = false;

  const name = id => cfg.fuellungen.find(f => f.id === id).name;
  const zahl = (n, e, m) => `${n} ${n === 1 ? e : m}`;
  const datum = (iso, o) => new Intl.DateTimeFormat("de-CH", { timeZone: "UTC", ...o }).format(new Date(iso + "T12:00:00Z"));
  const voll = () => z.menues.every(m => m.length === 3);
  const slot = () => z.min == null ? null : Slots.slots(cfg, z.tag, Slots.jetzt()).find(s => s.min === z.min);
  const slotGut = () => { const s = slot(); return !!s && s.frei >= z.menues.length; };

  function tagWaehlen() {
    const tage = Slots.tage(cfg, Slots.jetzt());
    if (!tage.includes(z.tag)) { z.tag = tage[0] || null; z.min = null; }
    return tage;
  }

  const inhalt = m => cfg.fuellungen.map(f => [m.filter(y => y === f.id).length, f.name]).filter(p => p[0]).map(p => p.join(" × ")).join(", ");
  const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  /* Jedes Menü hat seine eigene Schale mit drei Tacos. */
  function buehne() {
    const n = z.menues.length, mehrere = n > 1, waehlbar = mehrere && z.schritt === 1 && !z.fertig;
    const wer = esc(z.name.trim() || "Dein Name"), wann = z.min == null ? "Deine Zeit" : Slots.zeit(z.min);
    $("schalen").classList.toggle("mehrere", mehrere);
    $("schalen").classList.toggle("viele", n > 2);
    $("schalen").innerHTML = z.menues.map((m, i) => {
      const teller = `<span class="teller">${Taco.schale(m, {
        koriander: z.koriander, neu: i === z.aktiv ? neuerTaco : null, steigt: i === z.aktiv && geradeLeer, gast: m.gast,
        titel: m.length ? "Schale mit " + inhalt(m) : "Leere Schale, dahinter " + Taco.GAESTE[m.gast || 0].titel
      })}<span class="etikett" aria-hidden="true"><span>${wer}</span><span>${wann}</span></span></span>`;
      if (!mehrere) return teller;
      const art = waehlbar ? `button data-menue="${i}" aria-pressed="${i === z.aktiv}"` : "div";
      return `<${art} class="karte">${teller}<strong>Menü ${i + 1}<span class="${m.length < 3 ? "fehlt" : ""}">${m.length} von 3<i> Tacos</i></span></strong><small>${inhalt(m) || "Noch leer"}</small></${art.split(" ")[0]}>`;
    }).join("");
    neuerTaco = null; geradeLeer = false;
    $("summe-text").textContent = zahl(n, "Menü", "Menüs") + " mit " + zahl(z.menues.flat().length, "Taco", "Tacos") + (z.getraenke ? ", " + zahl(z.getraenke, "Getränk", "Getränke") : "");
    $("summe-preis").textContent = (z.min == null ? "ab " : "") + chf(Slots.total(cfg, n, z.getraenke, z.min));
  }

  function schritt1() {
    const m = z.menues[z.aktiv];
    $("fuellungen").innerHTML = cfg.fuellungen.map(f => {
      const n = m.filter(x => x === f.id).length;
      return `<div class="fuellung"><div><h3>${f.name}</h3><p>${f.text}</p></div><div class="zaehler">
        <button data-minus="${f.id}" aria-label="Ein Taco ${f.name} weniger" ${n ? "" : "disabled"}>−</button><output>${n}</output>
        <button data-dazu="${f.id}" aria-label="Ein Taco ${f.name} mehr" ${n < 3 ? "" : "disabled"}>+</button></div></div>`;
    }).join("");
    const fehlt = 3 - m.length;
    const n = z.menues.length;
    $("reiter").innerHTML = (n > 1 ? z.menues.map((_, i) => `<button data-menue="${i}" aria-pressed="${i === z.aktiv}">Menü ${i + 1}</button>`).join("") : "") +
      (n < cfg.maxMenues ? `<button class="dazu" data-plus>+ Weiteres Menü</button>` : "");
    $("fuer").hidden = n < 2;
    $("fuer").innerHTML = `<h3>Drei Tacos für Menü ${z.aktiv + 1}</h3><button class="aendern" data-weg>Menü ${z.aktiv + 1} entfernen</button>`;
    $("m1").lang = m.length ? "de-CH" : "es-MX";
    $("m1").textContent = !m.length ? Taco.GAESTE[m.gast || 0].text : fehlt ? `Es fehlen noch ${zahl(fehlt, "Taco", "Tacos")}.` : meldung || "Die Schale ist voll. Ein neuer Taco ersetzt einen anderen.";
    $("koriander").checked = !z.koriander;
    $("mehrweg").checked = z.mehrweg;
    $("g-zahl").textContent = z.getraenke;
    $("g-minus").disabled = !z.getraenke;
    $("g-plus").disabled = z.getraenke >= 8;
    const offen = z.menues.findIndex(x => x.length < 3);
    $("weiter1").disabled = !voll();
    $("weiter1").textContent = voll() ? "Weiter zur Abholzeit" : z.menues.length > 1 ? `Menü ${offen + 1} braucht drei Tacos` : "Wähle drei Tacos";
    $("k1").textContent = [...z.menues.map((x, i) => (n > 1 ? `Menü ${i + 1}: ` : "") + inhalt(x)),
      ...(z.koriander ? [] : ["Ohne Koriander"]), ...(z.mehrweg ? ["Mehrwegschale"] : [])].join("\n");
  }

  function schritt2() {
    const tage = tagWaehlen(), n = z.menues.length, heute = Slots.jetzt().tag;
    $("tage").innerHTML = tage.map(t => `<button data-tag="${t}" aria-pressed="${t === z.tag}"><b>${t === heute ? "Heute" : t === Slots.plusTage(heute, 1) ? "Morgen" : datum(t, { weekday: "long" })}</b>${datum(t, { day: "numeric", month: "long" })}</button>`).join("");
    const alle = z.tag ? Slots.slots(cfg, z.tag, Slots.jetzt()) : [];
    const { spitzeVon: von, spitzeBis: bis } = cfg.slots;
    $("zeiten").innerHTML = [
      ["Früher essen", s => s.min < von], ["Über Mittag", s => s.min >= von && s.min < bis], ["Später essen", s => s.min >= bis]
    ].map(([titel, passt]) => {
      const g = alle.filter(passt);
      return g.length ? `<div class="zone"><span>${titel}</span><span>${chf(g[0].preis)}</span></div><div class="slots">` + g.map(s => {
        const text = s.vorbei ? "vorbei" : s.frei ? zahl(s.frei, "Platz frei", "Plätze frei") : "ausgebucht";
        return `<button data-slot="${s.min}" aria-pressed="${s.min === z.min}" aria-label="${s.zeit} Uhr, ${text}" title="${text}" ${s.frei >= n ? "" : "disabled"}>${s.zeit}<span class="plaetze">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= s.frei ? "frei" : ""}"></i>`).join("")}</span></button>`;
      }).join("") + "</div>" : "";
    }).join("");
    const s = slot();
    $("m2").textContent = !z.tag ? "In den nächsten sieben Tagen ist geschlossen."
      : s ? `${s.zeit} Uhr: noch ${zahl(s.frei, "Platz", "Plätze")} frei.`
      : n > 1 ? `Du brauchst ${n} freie Plätze im gleichen Slot. Jeder Punkt ist ein Platz.` : "Jeder Punkt ist ein freier Platz. Früher oder später essen und zwei Franken sparen.";
    $("weiter2").disabled = !slotGut();
    $("k2").textContent = s ? `${datum(z.tag, { weekday: "long", day: "numeric", month: "long" })}, ${s.zeit} Uhr` : "";
  }

  function schritt3() {
    const art = document.querySelector("[name=zahlart]:checked").value;
    $("zahlen").textContent = `${chf(Slots.total(cfg, z.menues.length, z.getraenke, z.min))} mit ${art} bezahlen`;
  }

  function danke() {
    const u = d => Slots.zeit(z.min + d);
    $("danke-titel").textContent = `Bis um ${u(0)} Uhr${z.name.trim() ? ", " + z.name.trim() : ""}.`;
    $("danke-ablauf").innerHTML = [
      [u(-30), "Bis jetzt kannst du kostenlos verschieben."],
      [u(-5), "Wir pressen deine Tortillas."],
      [u(0), "Dein Slot beginnt. Deine Schale kommt ins Abholregal."],
      [u(15), "So lange warten deine Tacos auf dich."]
    ].map(([t, x]) => `<li><b>${t}</b><span>${x}</span></li>`).join("");
    $("danke-text").textContent = $("k2").textContent + "\n" + $("k1").textContent;
  }

  function zeichne() {
    if (z.schritt > 1 && !voll()) z.schritt = 1;
    if (z.min != null && !slotGut()) z.min = null;
    if (z.schritt === 3 && z.min == null) z.schritt = 2;
    schritt1(); schritt2(); schritt3(); buehne();
    [1, 2, 3].forEach(i => {
      const s = $("s" + i), auf = z.schritt === i, fertig = i < z.schritt;
      s.classList.toggle("zu", !auf);
      s.classList.toggle("fertig", fertig);
      s.querySelector(".inhalt").hidden = !auf;
      const a = s.querySelector(".aendern"), k = s.querySelector(".kurz");
      if (a) a.hidden = !fertig;
      if (k) k.hidden = !fertig;
    });
    /* Auf dem Handy bleibt die Schale beim Zusammenstellen oben sichtbar. */
    document.querySelector(".buehne").classList.toggle("klebt", z.schritt === 1 && !z.fertig);
    $("ablauf").hidden = z.fertig;
    $("danke").hidden = !z.fertig;
    if (z.fertig) danke();
  }

  function gehe(n) {
    z.schritt = n; zeichne();
    if (z.schritt !== n) return;
    const s = $("s" + n);
    if (n === 1 && matchMedia("(max-width: 640px)").matches) {
      s.querySelector("h2").focus({ preventScroll: true });
      return document.querySelector(".bestellen").scrollIntoView();
    }
    s.querySelector("h2").focus({ preventScroll: true });
    if (n > 1 || s.getBoundingClientRect().top < 0) s.scrollIntoView({ block: s.getBoundingClientRect().height > innerHeight ? "start" : "nearest" });
  }

  /* Jede leere Schale bekommt einen anderen Gast, der bleibt, bis sie wieder gefüllt wird. */
  /* Gemischt wie Karten: Alle fünf kommen einmal dran, bevor sich jemand wiederholt. */
  let stapel = [], zuletztDa = -1;
  function einladen(m) {
    const da = z.menues.filter(x => x !== m && !x.length).map(x => x.gast);
    const passt = g => !da.includes(g) && g !== zuletztDa;
    if (!stapel.some(passt)) {
      stapel = Taco.GAESTE.map((_, i) => i);
      for (let i = stapel.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [stapel[i], stapel[j]] = [stapel[j], stapel[i]]; }
    }
    const i = Math.max(0, stapel.findIndex(passt));
    m.gast = zuletztDa = stapel.splice(i, 1)[0];
  }

  function dazu(id) {
    const m = z.menues[z.aktiv];
    meldung = "";
    if (m.length < 3) { m.push(id); neuerTaco = m.length - 1; return; }
    const oft = x => m.filter(y => y === x).length;
    const weg = m.map((x, i) => [x, i]).filter(p => p[0] !== id).sort((a, b) => oft(b[0]) - oft(a[0]) || b[1] - a[1])[0];
    m[weg[1]] = id; neuerTaco = weg[1];
    meldung = `${name(id)} ersetzt ${name(weg[0])}.`;
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const d = b.dataset, m = z.menues[z.aktiv];
    let fokus = null;
    if (d.dazu) { dazu(d.dazu); fokus = `[data-dazu=${d.dazu}]`; }
    else if (d.minus) { m.splice(m.lastIndexOf(d.minus), 1); meldung = ""; geradeLeer = !m.length; if (geradeLeer) einladen(m); fokus = `[data-minus=${d.minus}]`; }
    else if (d.menue) { z.aktiv = +d.menue; meldung = ""; fokus = `#${b.closest("[id]").id} [data-menue="${d.menue}"]`; }
    else if ("plus" in d) { z.menues.push(neuesMenue()); z.aktiv = z.menues.length - 1; meldung = ""; fokus = `#reiter [data-menue="${z.aktiv}"]`; }
    else if ("weg" in d) { z.menues.splice(z.aktiv, 1); z.aktiv = Math.max(0, z.aktiv - 1); meldung = ""; fokus = "[data-plus]"; }
    else if (b.id === "g-plus") z.getraenke++;
    else if (b.id === "g-minus") z.getraenke--;
    else if (d.tag) { z.tag = d.tag; z.min = null; fokus = `[data-tag="${d.tag}"]`; }
    else if (d.slot) { z.min = +d.slot; fokus = `[data-slot="${d.slot}"]`; }
    else if (d.zu) return gehe(+d.zu);
    else if (b.id === "weiter1") return gehe(2);
    else if (b.id === "weiter2") return gehe(3);
    else if (b.id === "neu") { z = leer(); $("vorname").value = ""; zeichne(); scrollTo(0, 0); return; }
    else return;
    const links = $("tage").scrollLeft;
    zeichne();
    $("tage").scrollLeft = links;
    const f = fokus && document.querySelector(fokus);
    if (f && !f.disabled) f.focus({ preventScroll: true });
  });
  $("koriander").onchange = e => { z.koriander = !e.target.checked; zeichne(); };
  $("mehrweg").onchange = e => { z.mehrweg = e.target.checked; zeichne(); };
  $("vorname").oninput = e => { z.name = e.target.value; e.target.removeAttribute("aria-invalid"); $("vorname-info").textContent = "Steht auf deiner Schale im Abholregal."; buehne(); };
  document.querySelectorAll("[name=zahlart]").forEach(r => { r.onchange = schritt3; });
  $("kasse").onsubmit = e => {
    e.preventDefault();
    const feld = $("vorname"), ok = !!z.name.trim();
    feld.setAttribute("aria-invalid", !ok);
    $("vorname-info").textContent = ok ? "Steht auf deiner Schale im Abholregal." : "Trage deinen Vornamen ein, damit du deine Schale im Regal findest.";
    if (!ok) return feld.focus();
    /* Hier wird später der Zahlungsanbieter angebunden. */
    if (!slotGut()) return gehe(2);
    if (document.querySelector(".pinata")) return;
    document.activeElement.blur();
    Pinata.spiel(`Danke, ${z.name.trim()}!`, () => {
      z.fertig = true; zeichne();
      $("danke-titel").focus({ preventScroll: true });
      const oben = matchMedia("(max-width: 960px)").matches ? document.querySelector(".buehne") : $("danke");
      oben.scrollIntoView({ block: oben === $("danke") ? "nearest" : "start" });
    });
  };
  zeichne();
}
