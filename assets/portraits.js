/* Comic-Porträts: Adrian zählt im Schlaf Tacos, Mario jongliert. */
{
  const T = "#1d1d24", linie = `stroke="${T}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const haut = "#f6c9a4", schatten = "#e3a67c";

  const frisuren = {
    tolle: { farbe: "#35241c", glanz: "#5d4335",
      form: "M-57-14C-68-52-66-84-44-98-34-126 34-134 56-108 76-94 66-46 57-14 55-34 51-46 45-56 18-46-14-52-34-66-46-54-53-36-57-14Z",
      strich: "M-30-76C-14-100 16-108 42-98M-8-68C10-84 30-86 48-78" },
    kurz: { farbe: "#7a5439", glanz: "#a27a57",
      form: "M-57-12C-66-58-50-98-6-101 40-104 66-66 57-12 54-30 51-40 46-49L33-43 20-53 5-45-10-54-24-45-38-52-47-46C-52-36-54-28-57-12Z",
      strich: "M-34-70C-18-86 8-88 28-80" }
  };

  function kopf({ frisur, augen, mund }) {
    const h = frisuren[frisur];
    return `<path d="M-22 48V92H22V48Z" fill="${schatten}" ${linie}/>
      <ellipse cx="-56" cy="-4" rx="11" ry="17" fill="${haut}" ${linie}/><ellipse cx="56" cy="-4" rx="11" ry="17" fill="${haut}" ${linie}/>
      <path d="M-54-30C-54-88 54-88 54-30 54 12 48 42 28 60 12 73-12 73-28 60-48 42-54 12-54-30Z" fill="${haut}" ${linie}/>
      <path d="M-52 2C-46 24-38 27-27 27-16 16-8 18 0 21 8 18 16 16 27 27 38 27 46 24 52 2 49 34 42 48 28 59 12 71-12 71-28 59-42 48-49 34-52 2Z" fill="${h.farbe}" opacity=".38"/>
      <path d="M-5-14Q-11 8-2 11H6" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-38-33Q-26-41-13-34M13-34Q26-41 38-33" fill="none" stroke="${h.farbe}" stroke-width="8" stroke-linecap="round"/>
      ${augen}${mund}
      <path d="${h.form}" fill="${h.farbe}" ${linie}/><path d="${h.strich}" fill="none" stroke="${h.glanz}" stroke-width="5" stroke-linecap="round"/>`;
  }

  /* Taco mit Beinen, der statt eines Schafs über den Zaun hüpft */
  const huepfer = `<g class="huepfer"><path class="beine" d="M-14 0V14H-7M12 0V14H19" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round"/>
    <path d="M-31-20Q-34-36-20-37-16-50-4-45 8-54 17-42 32-42 31-22Z" fill="#4fa745" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="-13" cy="-36" r="5" fill="#d6006c"/><circle cx="12" cy="-38" r="5" fill="#cf4a22"/>
    <path d="M-34 2C-34-44 34-44 34 2Z" fill="#ffd262" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="7" cy="-17" r="3.2" fill="${T}"/><circle cx="20" cy="-17" r="3.2" fill="${T}"/><path d="M8-9Q14-3 20-9" fill="none" stroke="${T}" stroke-width="3" stroke-linecap="round"/></g>`;

  const adrian = `<svg viewBox="0 0 600 420" role="img" aria-label="Comic: Adrian schläft und träumt von Tacos, die über einen Zaun hüpfen">
    <defs><clipPath id="wolke"><path d="M232 214C190 214 178 168 212 150 198 106 244 76 278 94 296 44 366 38 390 72 424 38 490 48 500 92 552 84 582 130 558 162 580 200 544 226 510 218Z"/></clipPath></defs>
    <rect width="600" height="420" fill="#2f3278"/>
    <g fill="#ffd262"><path d="M88 34A38 38 0 1 0 122 92 32 32 0 0 1 88 34Z"/><circle cx="170" cy="42" r="4"/><circle cx="34" cy="138" r="4"/><circle cx="196" cy="98" r="3"/><circle cx="560" cy="38" r="4"/><circle cx="540" cy="262" r="4"/><circle cx="26" cy="30" r="3"/></g>
    <path d="M-10 420V262Q-10 236 18 236H290Q316 236 316 262V420Z" fill="#a8683a" ${linie}/>
    <path d="M22 296C18 264 48 258 154 260 262 258 290 264 284 298 292 352 280 372 154 370 26 372 14 350 22 296Z" fill="#fff" ${linie}/>
    <g id="schlaf"><g transform="translate(124 306) rotate(-9) scale(.92)">${kopf({
      frisur: "tolle",
      augen: `<path d="M-37-13Q-26-4-14-13M14-13Q26-4 37-13" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"/>`,
      mund: `<path d="M-15 36Q2 50 18 34" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"/>`
    })}</g></g>
    <path id="decke" d="M-10 430V392C40 356 96 378 154 372 214 378 262 352 330 376 430 372 520 384 610 372V430Z" fill="#d6006c" ${linie}/>
    <path d="M-10 404C40 372 96 392 154 386 214 392 262 368 330 390 430 386 520 398 610 386" fill="none" stroke="#ff8fc4" stroke-width="7"/>
    <path d="M84 392C88 366 128 366 134 390Z" fill="${haut}" ${linie}/><path d="M100 380V390M116 379V390" ${linie}/>
    <circle cx="222" cy="244" r="8" fill="#fff" ${linie}/><circle cx="246" cy="228" r="12" fill="#fff" ${linie}/>
    <g clip-path="url(#wolke)"><rect x="170" y="30" width="420" height="200" fill="#d9f0fb"/><path d="M170 186Q380 168 600 186V240H170Z" fill="#8ccb5e"/>
      <g fill="#fff" stroke="${T}" stroke-width="4" stroke-linejoin="round"><path d="M352 158H424V168H352ZM352 176H424V186H352Z"/><path d="M360 200V148L368 139 376 148V200ZM400 200V148L408 139 416 148V200Z"/></g>
      ${huepfer.repeat(3)}</g>
    <path d="M232 214C190 214 178 168 212 150 198 106 244 76 278 94 296 44 366 38 390 72 424 38 490 48 500 92 552 84 582 130 558 162 580 200 544 226 510 218Z" fill="none" stroke="#fff" stroke-width="10"/>
    <path d="M232 214C190 214 178 168 212 150 198 106 244 76 278 94 296 44 366 38 390 72 424 38 490 48 500 92 552 84 582 130 558 162 580 200 544 226 510 218Z" fill="none" ${linie}/>
  </svg>`;

  const arm = (d, dick, farbe) => `<path d="${d}" fill="none" stroke="${T}" stroke-width="${dick + 10}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${farbe}" stroke-width="${dick}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hand = (x, s) => `<g id="hand${s < 0 ? "L" : "R"}"><g transform="translate(${x} 312) scale(${s} 1)"><path d="M-27-8C-31-22-19-26-14-14L-10-9H20C31-9 31 4 24 12 14 27-14 27-22 12Z" fill="${haut}" ${linie}/><path d="M2-8V4M13-8V3" stroke="${T}" stroke-width="4" stroke-linecap="round"/></g></g>`;
  const limette = `<circle r="33" fill="#3f8f2f" ${linie}/><circle r="26" fill="#f1f7cf"/>${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45}) scale(.46)" d="M0-6C-7-18-18-38-14-45Q0-54 14-45C18-38 7-18 0-6Z" fill="#a9d14a"/>`).join("")}`;
  const tortilla = `<circle r="46" fill="#ffe29a" ${linie}/><g fill="#c98232"><ellipse cx="-16" cy="-14" rx="9" ry="6"/><ellipse cx="14" cy="-22" rx="6" ry="4"/><ellipse cx="20" cy="8" rx="9" ry="6"/><ellipse cx="-8" cy="20" rx="7" ry="5"/><ellipse cx="-27" cy="8" rx="4" ry="3"/><circle cx="3" cy="-1" r="3"/></g>`;
  const messer = `<path d="M-84 14C-60-14-32-27 14-27V16C-20 19-52 20-84 14Z" fill="#eef0f5" ${linie}/><path d="M-62 9C-34 13-10 12 8 10" stroke="#aeb2bd" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14-24H70Q82-22 81-11 80 0 68 0H14Z" fill="#d6006c" ${linie}/><g fill="#fff"><circle cx="32" cy="-12" r="3.5"/><circle cx="49" cy="-12" r="3.5"/><circle cx="66" cy="-12" r="3.5"/></g>`;

  const mario = `<svg viewBox="0 0 600 420" role="img" aria-label="Comic: Mario jongliert mit Messer, Limette und Tortilla">
    <rect width="600" height="420" fill="#ffd262"/>
    <g fill="#ffe08f">${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30} 300 250)" d="M300 250 246-330H354Z"/>`).join("")}</g>
    <path d="M176 430C176 344 214 326 268 318H332C386 326 424 344 424 430Z" fill="#26262e" ${linie}/>
    <path d="M262 318Q300 352 338 318" fill="${schatten}" ${linie}/>
    ${arm("M202 372 130 396 116 330", 30, haut)}${arm("M398 372 470 396 484 330", 30, haut)}
    ${arm("M212 360 172 380", 44, "#26262e")}${arm("M388 360 428 380", 44, "#26262e")}
    <g transform="translate(300 246)">${kopf({
      frisur: "kurz",
      augen: `<g fill="#fff" stroke="${T}" stroke-width="4"><ellipse cx="-25" cy="-13" rx="13" ry="14"/><ellipse cx="25" cy="-13" rx="13" ry="14"/></g><g id="pupillen" fill="${T}"><circle cx="-25" cy="-13" r="6"/><circle cx="25" cy="-13" r="6"/></g>`,
      mund: `<path d="M-21 31Q0 38 23 30 18 53 0 53-16 53-21 31Z" fill="#fff" stroke="${T}" stroke-width="4.5" stroke-linejoin="round"/>`
    })}</g>
    <path d="M238 430V368Q300 384 362 368V430Z" fill="#d6006c" ${linie}/>
    ${hand(116, -1)}${hand(484, 1)}
    <g class="ball">${messer}</g><g class="ball">${limette}</g><g class="ball">${tortilla}</g></svg>`;

  const $ = id => document.getElementById(id);
  $("bild-adrian").innerHTML = adrian;
  $("bild-mario").innerHTML = mario;
  const tacos = [...document.querySelectorAll(".huepfer")], baelle = [...document.querySelectorAll(".ball")];

  /* Zeichnet beide Szenen zum Zeitpunkt t (Sekunden). */
  function bild(t) {
    tacos.forEach((el, i) => {
      const p = (t / 6 + i / 3 + .17) % 1, x = 178 + p * 420, d = Math.abs(x - 388) / 92;
      const lauf = Math.abs(Math.sin(t * 9 + i * 2)) * 5, sprung = d < 1 ? 78 * (1 - d * d) : 0;
      el.setAttribute("transform", `translate(${x.toFixed(1)} ${(196 - Math.max(sprung, lauf)).toFixed(1)}) rotate(${d < 1 ? ((x - 388) / 92 * 18).toFixed(1) : 0})`);
    });
    $("schlaf").setAttribute("transform", `translate(0 ${(Math.sin(t * 1.6) * 3).toFixed(1)})`);
    let blick = [0, 0];
    baelle.forEach((el, i) => {
      const p = (t / 2.4 + i / 3 + .18) % 1;
      let x, y;
      if (p < .7) { const u = p / .7; x = 484 - 368 * u; y = 286 - 4 * 228 * u * (1 - u); }
      else { const u = (p - .7) / .3; x = 116 + 368 * u; y = 286 + 4 * 62 * u * (1 - u); }
      const dreh = i === 0 ? (p < .7 ? -20 - p / .7 * 360 : -20) : t * 90 * (i === 1 ? -1 : .6);
      el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${dreh.toFixed(1)})`);
      if (i === 0) blick = [(x - 300) / 32, (y - 233) / 30];
    });
    $("pupillen").setAttribute("transform", `translate(${blick[0].toFixed(1)} ${blick[1].toFixed(1)})`);
    $("handL").setAttribute("transform", `translate(0 ${(Math.sin(t * 7.85) * 6).toFixed(1)})`);
    $("handR").setAttribute("transform", `translate(0 ${(Math.sin(t * 7.85 + 2) * 6).toFixed(1)})`);
  }

  const knopf = $("takt"), ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let laeuft = !ruhig, sichtbar = false, zeit = 0, zuletzt = 0, bestellt = false;
  const weiter = () => { if (!bestellt && laeuft && sichtbar) { bestellt = true; zuletzt = 0; requestAnimationFrame(schritt); } };
  function schritt(jetzt) {
    bestellt = false;
    if (!laeuft || !sichtbar) return;
    if (zuletzt) zeit += Math.min(.05, (jetzt - zuletzt) / 1000);
    bild(zeit);
    const z = jetzt;
    bestellt = true;
    requestAnimationFrame(n => { zuletzt = z; schritt(n); });
  }
  const beschriften = () => { knopf.textContent = laeuft ? "Bewegung anhalten" : "Bewegung starten"; };
  knopf.onclick = () => { laeuft = !laeuft; beschriften(); weiter(); };
  const waechter = new IntersectionObserver(e => { sichtbar = e.some(x => x.isIntersecting); weiter(); });
  waechter.observe($("leute"));
  beschriften();
  bild(0);
}
