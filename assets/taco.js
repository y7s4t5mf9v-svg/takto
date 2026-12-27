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
  const blase = t => `<g transform="translate(20 -34)"><path d="M12 10H236Q250 10 250 24V70Q250 84 236 84H226L268 112 184 84H12Q-2 84-2 70V24Q-2 10 12 10Z" fill="#fff" ${L}/><text x="124" y="60" text-anchor="middle" font-family="Onest, sans-serif" font-weight="800" font-size="34" fill="#1d1d24">${t}</text></g>`;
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
${blase("¿Cero tacos?")}`;

  /* Die Abuela: will alle satt sehen. */
  const abuela = `
    <circle cx="400" cy="-24" r="36" fill="#c9cbd4" ${L}/><path d="M378-34Q400-52 424-36M374-20Q400-36 428-18" fill="none" stroke="#9497a3" stroke-width="5" stroke-linecap="round"/>
    <path d="M190 384C176 262 236 200 344 186H456C564 200 624 262 610 384Z" fill="#7b3fa0" ${L}/>
    <path d="M206 300Q300 214 400 262 500 214 594 300M222 262Q310 196 400 236 490 196 578 262" fill="none" stroke="#ffd262" stroke-width="9"/><path d="M212 330Q300 246 400 292 500 246 588 330" fill="none" stroke="#ff8fc4" stroke-width="9"/>
    <path d="M362 160V200Q400 226 438 200V160Z" fill="#b87a52" ${L}/>
    <path d="M306 66C300-6 350-30 400-30S500-6 494 66C492 136 452 180 400 180S308 136 306 66Z" fill="#d39a6c" ${L}/>
    <path d="M302 78C288 6 334-42 400-42S512 6 498 78C486 40 452 12 402 6 350 12 314 40 302 78Z" fill="#dcdde4" ${L}/><path d="M400-34V2M364-28Q332-8 320 28M436-28Q468-8 480 28M384-32Q356-8 346 12M416-32Q444-8 454 12" fill="none" stroke="#9497a3" stroke-width="4" stroke-linecap="round"/>
    <circle cx="358" cy="78" r="29" fill="#eef7fc" ${L}/><circle cx="442" cy="78" r="29" fill="#eef7fc" ${L}/><path d="M387 74Q400 66 413 74M329 74 308 68M471 74 492 68" fill="none" ${L}/>
    <path d="M342 82Q358 64 374 82M426 82Q442 64 458 82" fill="none" stroke="#1d1d24" stroke-width="7" stroke-linecap="round"/>
    <path d="M336 40Q356 28 376 40M424 40Q444 28 464 40" fill="none" stroke="#b9bbc6" stroke-width="8" stroke-linecap="round"/>
    <circle cx="336" cy="122" r="15" fill="#e2776a" opacity=".55"/><circle cx="464" cy="122" r="15" fill="#e2776a" opacity=".55"/>
    <path d="M392 92Q384 112 402 112" fill="none" stroke="#1d1d24" stroke-width="5" stroke-linecap="round"/>
    <path d="M356 128Q400 144 444 128 436 162 400 162 364 162 356 128Z" fill="#fff" ${L}/><path d="M344 118Q338 130 346 140M456 118Q462 130 454 140M322 98 312 94M322 104 314 108M478 98 488 94M478 104 486 108" fill="none" stroke="#8d5530" stroke-width="4" stroke-linecap="round"/>
    <circle cx="302" cy="104" r="8" fill="#ffd262" stroke="#1d1d24" stroke-width="4"/><circle cx="498" cy="104" r="8" fill="#ffd262" stroke="#1d1d24" stroke-width="4"/>
    <path d="M632 220 660 40" stroke="#1d1d24" stroke-width="26" stroke-linecap="round"/><path d="M632 220 660 40" stroke="#c58a4c" stroke-width="13" stroke-linecap="round"/><ellipse cx="666" cy="8" rx="30" ry="42" transform="rotate(9 666 8)" fill="#c58a4c" ${L}/><ellipse cx="666" cy="8" rx="16" ry="27" transform="rotate(9 666 8)" fill="#a06a34"/>
    ${blase("¡A comer!")}`;

  /* Der Ganove: frei erfundene Figur im Stil alter Kriminalfilme. */
  const ganove = `
    <path d="M150 384C130 270 180 214 290 192L350 176H450L510 192C620 214 670 270 650 384Z" fill="#33353f" ${L}/>
    <path d="M200 236V384M240 214V384M280 200V384M520 200V384M560 214V384M600 236V384" stroke="#6b6e7c" stroke-width="3"/>
    <path d="M344 178 400 262 456 178 440 160H360Z" fill="#fff" ${L}/><path d="M384 214H416L410 236 424 300H376L390 236Z" fill="#d6006c" ${L}/>
    <path d="M340 178 302 206 330 236 312 250 392 330V262ZM460 178 498 206 470 236 488 250 408 330V262Z" fill="#262832" ${L}/>
    <path d="M362 150V186L400 216 438 186V150Z" fill="#c08a68" ${L}/>
    <path d="M316 34C314 90 318 128 344 158 362 176 438 176 456 158 482 128 486 90 484 34Z" fill="#d9a583" ${L}/>
    <path d="M322 104C326 136 338 156 352 164 372 174 428 174 448 164 462 156 474 136 478 104 466 132 446 130 430 124H370C354 130 334 132 322 104Z" fill="#6f5a50" opacity=".5"/>
    <path d="M334 56 384 66M416 58Q444 36 470 46" fill="none" stroke="#1d1d24" stroke-width="13" stroke-linecap="round"/>
    <path d="M340 76H382Q378 92 360 92 344 90 340 76ZM420 72Q442 62 464 74 460 92 442 92 424 90 420 72Z" fill="#fff" ${L}/><circle cx="364" cy="82" r="6" fill="#1d1d24"/><circle cx="440" cy="80" r="6.500" fill="#1d1d24"/>
    <path d="M396 78 384 112Q388 122 402 118 412 122 416 112" fill="none" ${L}/>
    <path d="M362 144Q392 134 436 138" fill="none" ${L}/><path d="M424 139 482 154" stroke="#1d1d24" stroke-width="8" stroke-linecap="round"/><path d="M426 139 480 153" stroke="#f0d08a" stroke-width="4" stroke-linecap="round"/>
    <path d="M462 94 446 128M446 102 462 108M441 114 456 120" stroke="#a45b45" stroke-width="5" stroke-linecap="round"/>
    <path d="M330 22C326-40 350-62 376-54 392-44 408-44 424-54 450-62 474-40 470 22Z" fill="#33353f" ${L}/><path d="M329 4Q400 22 471 4V26Q400 42 329 26Z" fill="#d6006c" ${L}/>
    <path d="M262 30Q330 12 400 26 470 12 538 30 520 54 470 48 400 38 330 48 280 54 262 30Z" fill="#33353f" ${L}/>
    ${blase("He?!")}`;

  const GAESTE = [
    { bild: ringer, haut: H, titel: "ein Wrestler, der böse schaut", text: "Null Tacos? Das nimmt El Hambre persönlich. Besänftige ihn mit drei Tacos." },
    { bild: abuela, haut: "#d39a6c", titel: "eine Grossmutter mit Kochlöffel", text: "Noch eine leere Schale? Bei der Abuela geht niemand hungrig nach Hause." },
    { bild: ganove, haut: "#d9a583", titel: "ein Ganove mit Hut und Zahnstocher", text: "Drei leere Schalen. Der Ganove hätte da eine Frage." }
  ];
  const faust = (x, H) => `<path d="M${x - 46} 268V230Q${x - 46} 212 ${x - 28} 212H${x + 28}Q${x + 46} 212 ${x + 46} 230V268Q${x + 46} 282 ${x + 32} 282H${x - 32}Q${x - 46} 282 ${x - 46} 268Z" fill="${H}" ${L}/><path d="M${x - 23} 244V280M${x} 244V280M${x + 23} 244V280" stroke="#1d1d24" stroke-width="6" stroke-linecap="round"/>`;

  /* arten: Liste mit 0 bis 3 Füllungen. neu: Index des Tacos, der gerade dazukam. */
  function schale(arten, o) {
    o = o || {};
    let g = "";
    const leer = !arten.length, gast = GAESTE[o.gast || 0];
    if (leer) g = `<g class="${o.steigt ? "steigt" : ""}">${gast.bild}</g>`;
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
      <path d="M44 250Q44 242 52 242H748Q756 242 756 250" fill="none" stroke="#fff" stroke-width="3"/>${leer ? faust(170, gast.haut) + faust(630, gast.haut) : ""}</svg>`;
  }
  root.Taco = { schale, taco, defs, GAESTE };
})(window);
