/* Zeichnet die Tacos und die Kartonschale als SVG. Keine Bilddateien nötig. */
(function (root) {
  const RX = 132, RY = 150;
  function zufall(seed) {
    let s = seed * 7919 + 17;
    return (a, b) => { s = (s * 16807) % 2147483647; return a + (s / 2147483647) * (b - a); };
  }
  const f = n => n.toFixed(1);
  const punkt = (w, k) => [RX * k * Math.cos(w), -RY * k * Math.sin(w)];

  const farben = {
    cochinita: ["#8f2d14", "#b5411c", "#cf5a26", "#e07a3a"],
    tinga: ["#c4622a", "#dd8a45", "#eeb173", "#f3c790"],
    pilze: ["#5a4030", "#7a5a42", "#a07c5c", "#c2a07c"]
  };

  const faser = (x, y, r, farbe) => {
    const a = r(0, 6.28), l = r(13, 25), b = r(-9, 9);
    return `<path d="M${f(x - Math.cos(a) * l)} ${f(y - Math.sin(a) * l * .6)}q${f(Math.cos(a) * l + b)} ${f(Math.sin(a) * l * .6 - 7)} ${f(Math.cos(a) * l * 2)} ${f(Math.sin(a) * l * 1.2)}" stroke="${farbe}" stroke-width="${f(r(6, 11))}" stroke-linecap="round" fill="none"/>`;
  };
  const pilz = (x, y, r) => {
    const s = r(.8, 1.15);
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r(-60, 60))}) scale(${f(s)})"><path d="M-19 3C-19-17 19-17 19 3 19 8 9 7 6 5L5 17C3 21-3 21-5 17L-6 5C-9 7-19 8-19 3Z" fill="#d9bf9c" stroke="#7a5638" stroke-width="3"/><path d="M-11 2Q0-6 11 2" stroke="#8c6848" stroke-width="2.4" fill="none"/></g>`;
  };
  const bohne = (x, y, r) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r(-70, 70))})"><ellipse rx="12" ry="7.5" fill="#2c1a1c"/><ellipse cx="-3" cy="-3" rx="5" ry="1.8" fill="#fff" opacity=".35"/></g>`;
  const zwiebel = (x, y, r, rosa) => `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(r(-50, 50))})" d="M-17 6Q0-17 17 6" stroke="${rosa ? "#e2347f" : "#fff"}" stroke-width="4.6" stroke-linecap="round" fill="none"/>`;
  const blatt = (x, y, r) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r(-70, 70))}) scale(${f(r(.8, 1.15))})"><path d="M0 9C-3 3-14 5-13-2-19-7-9-13-6-9-6-19 6-19 6-9 9-13 19-7 13-2 14 5 3 3 0 9Z" fill="#3f9a3a"/><path d="M0 8V-10M0 1-8-4M0 1 8-4" stroke="#246b2a" stroke-width="1.4" fill="none"/></g>`;

  function taco(art, seed, koriander) {
    const r = zufall(seed + art.length * 13);
    const schale = k => `M${-RX * k} 6C${-RX * k} ${-RY * 1.32 * k} ${RX * k} ${-RY * 1.32 * k} ${RX * k} 6Q${RX * k} 14 ${RX * k - 12} 14H${-RX * k + 12}Q${-RX * k} 14 ${-RX * k} 6Z`;
    let innen = "", oben = "", flecken = "";
    const n = 46;
    for (let i = 0; i < n; i++) {
      const w = .32 + (Math.PI - .64) * ((i * 17 % n) + r(0, 1)) / n;
      const [x, y] = punkt(w, r(.9, 1.07));
      innen += faser(x, y, r, farben[art][Math.min(3, Math.floor(i / n * 4))]);
    }
    for (let i = 0; i < 9; i++) {
      const w = .42 + (Math.PI - .84) * (i + r(.2, .8)) / 9, [x, y] = punkt(w, r(1, 1.09));
      if (art === "pilze") oben += i % 2 ? bohne(x, y, r) : pilz(x, y, r);
      else if (i % 2) oben += zwiebel(x, y, r, art === "cochinita");
      if (koriander && i % 2 === 0) { const [a, b] = punkt(w + .12, r(1.02, 1.1)); oben += blatt(a, b, r); }
    }
    for (let i = 0; i < 13; i++) {
      const w = r(.25, 2.9), [x, y] = punkt(w, r(.3, .84));
      flecken += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r(5, 15))}" ry="${f(r(3, 9))}" transform="rotate(${f(r(-40, 40))} ${f(x)} ${f(y)})" fill="#a9661c" opacity="${f(r(.25, .6))}"/>`;
    }
    return `<path d="${schale(1.04)}" transform="translate(5 -9)" fill="url(#hinten)"/>${innen}${oben}` +
      `<path d="${schale(.97)}" fill="#7a3d0c" opacity=".28" transform="translate(0 -5)" filter="url(#weich)"/>` +
      `<path d="${schale(.95)}" fill="url(#vorne)"/><g filter="url(#toast)">${flecken}</g>` +
      `<path d="M${-RX * .9} -6C${-RX * .88} ${-RY * 1.2} ${RX * .88} ${-RY * 1.2} ${RX * .9} -6" fill="none" stroke="#fff3c9" stroke-width="5" opacity=".6" filter="url(#toast)"/>`;
  }

  const defs = `<defs>
    <radialGradient id="vorne" cx=".45" cy=".25" r=".95"><stop offset="0" stop-color="#ffe28f"/><stop offset=".55" stop-color="#f8c95c"/><stop offset="1" stop-color="#dc9a2f"/></radialGradient>
    <linearGradient id="hinten" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c257"/><stop offset="1" stop-color="#b87a22"/></linearGradient>
    <linearGradient id="karton" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e9e9ee"/></linearGradient>
    <filter id="weich" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="toast" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.8"/></filter>
    <filter id="boden" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="16"/></filter>
  </defs>`;

  const MITTE = [205, 400, 595], KIPP = [-4, 1, 5];

  /* El Hambre: erscheint, wenn eine Schale ganz leer ist. Eigene Figur. */
  const L = `stroke="#1d1d24" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`, H = "#c9875a";
  const ringer = `
    <path d="M160 384C130 270 170 206 270 190L330 160H470L530 190C630 206 670 270 640 384Z" fill="${H}" ${L}/>
    <path d="M400 236V300M276 244Q336 286 398 244M524 244Q464 286 402 244M214 262Q206 310 222 340M586 262Q594 310 578 340" fill="none" stroke="#8d5530" stroke-width="7" stroke-linecap="round"/>
    <path d="M322 176Q400 224 478 176L466 134H334Z" fill="#d6006c" ${L}/>
    <path d="M304 60C300-52 500-52 496 60 500 118 470 178 400 180 330 178 300 118 304 60Z" fill="#d6006c" ${L}/>
    <path d="M362-6C362-52 438-52 438-6Z" fill="#ffd262" stroke="#1d1d24" stroke-width="5"/><path d="M364-20 350-32M382-36 376-52M400-40V-56M418-36 424-52M436-20 450-32" stroke="#ffd262" stroke-width="6" stroke-linecap="round"/>
    <path d="M312 26 392 64Q392 98 356 96 316 92 312 26ZM488 26 408 64Q408 98 444 96 484 92 488 26Z" fill="#ffd262" ${L}/>
    <path d="M328 48 382 71Q380 86 358 85 334 82 328 48ZM472 48 418 71Q420 86 442 85 466 82 472 48Z" fill="#fff" stroke="#1d1d24" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="364" cy="74" r="7" fill="#1d1d24"/><circle cx="436" cy="74" r="7" fill="#1d1d24"/>
    <path d="M388 28 396 48M412 28 404 48" stroke="#1d1d24" stroke-width="6" stroke-linecap="round"/>
    <path d="M390 104Q400 112 410 104" fill="none" ${L}/>
    <path d="M346 154C348 116 376 122 400 122 424 122 452 116 454 154 436 142 364 142 346 154Z" fill="#ffd262" ${L}/>
    <path d="M364 141C370 128 430 128 436 141 420 134 380 134 364 141Z" fill="#fff" stroke="#1d1d24" stroke-width="4"/><path d="M382 130V136M400 129V135M418 130V136" stroke="#1d1d24" stroke-width="3"/>
    <g transform="translate(20 -34)"><path d="M12 10H236Q250 10 250 24V70Q250 84 236 84H226L268 112 184 84H12Q-2 84-2 70V24Q-2 10 12 10Z" fill="#fff" ${L}/><text x="124" y="60" text-anchor="middle" font-family="Onest, sans-serif" font-weight="800" font-size="34" fill="#1d1d24">¿Cero tacos?</text></g>`;
  const faust = x => `<path d="M${x - 46} 268V230Q${x - 46} 212 ${x - 28} 212H${x + 28}Q${x + 46} 212 ${x + 46} 230V268Q${x + 46} 282 ${x + 32} 282H${x - 32}Q${x - 46} 282 ${x - 46} 268Z" fill="${H}" ${L}/><path d="M${x - 23} 244V280M${x} 244V280M${x + 23} 244V280" stroke="#1d1d24" stroke-width="6" stroke-linecap="round"/>`;

  /* arten: Liste mit 0 bis 3 Füllungen. neu: Index des Tacos, der gerade dazukam. */
  function schale(arten, o) {
    o = o || {};
    let g = "";
    const leer = !arten.length;
    if (leer) g = `<g class="${o.steigt ? "steigt" : ""}">${ringer}</g>`;
    else [0, 2, 1].forEach(i => {
      const pos = `translate(${MITTE[i]} ${i === 1 ? 262 : 248}) rotate(${KIPP[i]})`;
      g += arten[i]
        ? `<g transform="${pos}"><g class="${o.neu === i ? "faellt" : ""}">${taco(arten[i], i + 1, o.koriander !== false)}</g></g>`
        : `<path transform="${pos}" d="M-125 6C-125-188 125-188 125 6Z" fill="none" stroke="#b9b9c2" stroke-width="2.5" stroke-dasharray="3 9" stroke-linecap="round"/>`;
    });
    return `<svg viewBox="0 ${leer ? "-60 800 500" : "0 800 440"}" role="img" aria-label="${o.titel || "Kartonschale mit drei Tacos"}">${defs}
      <ellipse cx="400" cy="402" rx="310" ry="13" fill="#1d1d24" opacity=".3" filter="url(#boden)"/>
      <path d="M62 236H738L722 262H78Z" fill="#cfcfd8"/>${g}
      <path d="M44 250Q44 242 52 242H748Q756 242 756 250L728 392Q726 404 713 404H87Q74 404 72 392Z" fill="url(#karton)"/>
      <path d="M44 250Q44 242 52 242H748Q756 242 756 250" fill="none" stroke="#fff" stroke-width="3"/>${leer ? faust(170) + faust(630) : ""}</svg>`;
  }
  root.Taco = { schale, taco, defs };
})(window);
