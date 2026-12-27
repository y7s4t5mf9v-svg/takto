/* Piñata nach dem Bezahlen: drei Schläge mit dem Kochlöffel, dann regnet es Tacos.
   Pinata.spiel(text, fertig) ruft fertig() am Ende oder beim Überspringen auf. */
(function (root) {
  const T = "#1d1d24", L = `stroke="${T}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const FARBEN = ["#d6006c", "#ffd262", "#2a9dd6", "#4fa745", "#ff7a2f", "#7b3fa0"];
  const ESEL = "M-112-52-62-94-70-150-46-156-36-104-24-158 0-148-8-88 26-46H118Q138-46 138-26V104H94V44H22V104H-22V-6L-46-38-88-14Q-108-14-112-52Z";
  const RISS = "M30-170 18-110 44-70 16-30 48 6 22 50 40 120";
  const SCHLAEGE = [.75, 1.3, 1.85], ENDE = 4.3;

  function fransen() {
    let g = "";
    for (let i = 0, y = -166; y < 110; i++, y += 21) {
      let d = `M-130 ${y}H150V${y + 21}`;
      for (let x = 150; x > -130; x -= 14) d += `L${x - 7} ${y + 30} ${x - 14} ${y + 21}`;
      g = `<path d="${d}Z" fill="${FARBEN[i % FARBEN.length]}" stroke="${T}" stroke-opacity=".25" stroke-width="1.5"/>` + g;
    }
    return g;
  }
  const esel = `<g clip-path="url(#p-esel)">${fransen()}</g><path d="${ESEL}" fill="none" ${L}/>
    <circle cx="-62" cy="-62" r="9" fill="#fff" stroke="${T}" stroke-width="4"/><circle cx="-64" cy="-61" r="4" fill="${T}"/><circle cx="-98" cy="-44" r="3.500" fill="${T}"/><path d="M-100-28Q-90-24-82-30" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round"/>`;
  const schweif = `<path d="M136-30Q166-34 164 4M136-26Q156-20 152 12" fill="none" stroke="#d6006c" stroke-width="7" stroke-linecap="round"/>`;
  const loeffel = `<path d="M0 0 150 0" stroke="${T}" stroke-width="22" stroke-linecap="round"/><path d="M0 0 150 0" stroke="#c58a4c" stroke-width="12" stroke-linecap="round"/><ellipse cx="-30" rx="42" ry="28" fill="#c58a4c" ${L}/><ellipse cx="-32" rx="26" ry="15" fill="#a06a34"/>`;
  const taco = `<path d="M-31-10Q-34-26-20-27-16-40-4-35 8-44 17-32 32-32 31-12Z" fill="#4fa745" stroke="${T}" stroke-width="4" stroke-linejoin="round"/><circle cx="-12" cy="-26" r="5" fill="#d6006c"/><path d="M-34 12C-34-34 34-34 34 12Z" fill="#ffd262" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>`;
  const limette = `<circle r="17" fill="#3f8f2f" stroke="${T}" stroke-width="4"/><circle r="11" fill="#d9ec9a"/><path d="M-11 0H11M0-11V11M-8-8 8 8M8-8-8 8" stroke="#8fbf3f" stroke-width="2.500"/>`;

  function spiel(text, fertig) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return fertig();
    const feld = document.createElement("div");
    feld.className = "pinata";
    feld.innerHTML = `<svg viewBox="-300 -330 600 660" aria-hidden="true"><defs>
      <clipPath id="p-esel"><path d="${ESEL}"/></clipPath>
      <clipPath id="p-l"><path d="${RISS}L-200 120V-170Z"/></clipPath><clipPath id="p-r"><path d="${RISS}L240 120V-170Z"/></clipPath></defs>
      <g data-t="hinten"></g><g data-t="esel"><path data-t="seil" d="M10-900V-44" stroke="#8a5a30" stroke-width="6"/>
      <g data-t="links"><g clip-path="url(#p-l)">${esel}</g></g><g data-t="rechts"><g clip-path="url(#p-r)">${schweif}${esel}</g></g>
      <g data-t="risse" fill="none" ${L}><path d="M32-46 16-30 48 6"/><path d="M48 6 26 42M34-10 62-16M40 20 66 30"/></g></g>
      <g data-t="knall" opacity="0"><path d="${Array.from({ length: 24 }, (_, i) => { const r = i % 2 ? 42 : 88, w = i * Math.PI / 12; return (i ? "L" : "M") + (Math.cos(w) * r).toFixed(0) + " " + (Math.sin(w) * r).toFixed(0); }).join("")}Z" fill="#fff" ${L}/></g>
      <g data-t="loeffel">${loeffel}</g><g data-t="regen"></g></svg>
      <p class="pinata-text"></p><button class="pinata-weiter">Überspringen</button>`;
    feld.querySelector(".pinata-text").textContent = text;
    document.body.append(feld);
    const t = {};
    feld.querySelectorAll("[data-t]").forEach(e => { t[e.dataset.t] = e; });
    const zu = (a, b) => a + Math.random() * (b - a);

    /* Alles, was aus der Piñata fliegt */
    const teile = [];
    for (let i = 0; i < 96; i++) {
      const art = i < 14 ? taco : i < 24 ? limette : `<rect x="-8" y="-5" width="16" height="10" rx="2" fill="${FARBEN[i % 6]}"/>`;
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.innerHTML = art; g.setAttribute("opacity", 0); t.regen.append(g);
      const w = zu(-Math.PI, 0), v = zu(180, i < 24 ? 620 : 860);
      teile.push({ g, x: zu(-60, 80), y: zu(-60, 40), vx: Math.cos(w) * v * .75, vy: Math.sin(w) * v - 120, d: zu(-300, 300), s: i < 24 ? zu(.8, 1.25) : zu(.8, 1.4) });
    }

    let vorbei = false, start = 0;
    const knopf = feld.querySelector("button");
    function ende() {
      if (vorbei) return;
      vorbei = true;
      removeEventListener("keydown", taste);
      fertig();
      feld.classList.add("weg");
      setTimeout(() => feld.remove(), 350);
    }
    const taste = e => { if (e.key === "Escape") ende(); if (e.key === "Tab") { e.preventDefault(); knopf.focus(); } };
    addEventListener("keydown", taste);
    feld.onclick = ende;
    knopf.focus({ preventScroll: true });
    /* Falls der Browser die Animation bremst, geht es trotzdem weiter. */
    setTimeout(ende, ENDE * 1000 + 1500);

    function bild(jetzt) {
      if (vorbei) return;
      if (!start) start = jetzt;
      const s = (jetzt - start) / 1000, platz = SCHLAEGE[2];
      if (s >= ENDE) return ende();
      const rein = Math.min(1, s / .5);
      let winkel = Math.sin(s * 3) * 2, stoss = 0;
      SCHLAEGE.forEach((z, i) => { const d = s - z; if (d > 0) { winkel -= Math.sin(d * 11) * (10 + i * 5) * Math.exp(-d * 3.2); stoss = Math.max(stoss, 1 - d / .13); } });
      t.esel.setAttribute("transform", `translate(0 ${(-420 * Math.pow(1 - rein, 3)).toFixed(1)}) rotate(${winkel.toFixed(2)} 10 -620)`);
      t.risse.children[0].setAttribute("opacity", s > SCHLAEGE[0] && s < platz ? 1 : 0);
      t.risse.children[1].setAttribute("opacity", s > SCHLAEGE[1] && s < platz ? 1 : 0);
      t.knall.setAttribute("opacity", stoss > 0 ? 1 : 0);
      t.knall.setAttribute("transform", `translate(125 10) scale(${(1.2 - stoss * .5).toFixed(2)})`);
      /* Löffel holt aus und schlägt genau auf den Takt */
      let lw = 48;
      for (const z of SCHLAEGE) {
        if (s > z - .16 && s <= z) lw = 48 * (z - s) / .16;
        else if (s > z && s < z + .3) lw = 48 * (s - z) / .3;
      }
      const weg = Math.max(0, s - platz - .25) * 700, her = Math.pow(1 - rein, 2) * 260;
      t.loeffel.setAttribute("transform", `translate(${(290 + weg + her).toFixed(1)} 130) rotate(${(38 + lw).toFixed(1)}) translate(-150 0)`);
      const b = s - platz;
      if (b > 0) {
        feld.classList.add("offen");
        t.links.setAttribute("transform", `translate(${(-190 * b).toFixed(1)} ${(-120 * b + 620 * b * b).toFixed(1)}) rotate(${(-70 * b).toFixed(1)})`);
        t.rechts.setAttribute("transform", `translate(${(190 * b).toFixed(1)} ${(-150 * b + 620 * b * b).toFixed(1)}) rotate(${(80 * b).toFixed(1)})`);
        for (const p of teile) {
          const luft = (1 - Math.exp(-1.3 * b)) / 1.3;
          p.g.setAttribute("opacity", 1);
          p.g.setAttribute("transform", `translate(${(p.x + p.vx * luft).toFixed(1)} ${(p.y + p.vy * luft + 150 * b * b).toFixed(1)}) rotate(${(p.d * b).toFixed(0)}) scale(${p.s.toFixed(2)})`);
        }
      }
      requestAnimationFrame(bild);
    }
    requestAnimationFrame(bild);
  }
  root.Pinata = { spiel };
})(window);
