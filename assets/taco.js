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

  const defs = `<defs><clipPath id="p-ueber"><path d="M-40-140H840V262H-40Z"/></clipPath>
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
  const blase = t => {
    const z = t.split("|"), zwei = z.length > 1;
    return `<g transform="translate(20 -34)"><path d="M12 ${zwei ? -8 : 10}H236Q250 ${zwei ? -8 : 10} 250 ${zwei ? 6 : 24}V70Q250 84 236 84H226L268 112 184 84H12Q-2 84-2 70V${zwei ? 6 : 24}Q-2 ${zwei ? -8 : 10} 12 ${zwei ? -8 : 10}Z" fill="#fff" ${L}/><text x="124" text-anchor="middle" font-family="Onest, sans-serif" font-weight="800" font-size="${zwei ? 28 : t.length > 12 ? 32 : 34}" fill="#1d1d24">${z.map((w, i) => `<tspan x="124" y="${zwei ? 30 + i * 36 : 60}">${w}</tspan>`).join("")}</text></g>`;
  };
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
    ${blase("¿Ya comiste?")}`;

  /* Der Vaquero: wortkarger Cowboy aus dem Norden. Eigene Figur. */
  const vaquero = `
    <path d="M136 384C112 262 176 210 290 192L350 176H450L510 192C624 210 688 262 664 384Z" fill="#b3372b" ${L}/>
    <g fill="none" stroke="#7c1f18" stroke-width="9"><path d="M196 236V384M250 214V384M304 198V384M496 198V384M550 214V384M604 236V384M166 250Q270 206 340 226M634 250Q530 206 460 226M150 300H650"/></g>
    <path d="M222 226V384M578 226V384" stroke="#f3d9b0" stroke-width="3"/>
    <path d="M350 168 304 196 344 246 400 210ZM450 168 496 196 456 246 400 210Z" fill="#c94636" ${L}/>
    <path d="M358 148V188L400 216 442 188V148Z" fill="#8f5a34" ${L}/>
    <path d="M372 200 396 300M428 200 404 300" stroke="#1d1d24" stroke-width="8"/><path d="M400 196 424 214 416 242H384L376 214Z" fill="#35b3a6" ${L}/><circle cx="400" cy="220" r="8" fill="#dff5f1"/>
    <path d="M314 30C310 88 312 122 334 150 352 174 374 180 400 180S448 174 466 150C488 122 490 88 486 30Z" fill="#b5784a" ${L}/>
    <path d="M314 92C318 128 334 152 352 164 372 176 428 176 448 164 466 152 482 128 486 92 476 122 456 132 436 134H364C344 132 324 122 314 92Z" fill="#4a3428" opacity=".42"/>
    <path d="M314 34 318 104 332 58ZM486 34 482 104 468 58Z" fill="#2b211c"/>
    <path d="M334 62 388 72M466 58 412 72" stroke="#1d1d24" stroke-width="16" stroke-linecap="round"/>
    <path d="M340 84 384 86Q378 98 360 97 346 95 340 84ZM460 82 416 86Q422 98 440 97 454 95 460 82Z" fill="#fff" ${L}/><circle cx="366" cy="89" r="5.500" fill="#1d1d24"/><circle cx="434" cy="89" r="5.500" fill="#1d1d24"/>
    <path d="M326 82 316 76M326 90 315 92M474 82 484 76M474 90 485 92M344 106Q358 112 374 106M426 106Q442 112 456 106M348 118Q340 132 344 148M452 118Q460 132 456 148M390 46H410M386 38H414" fill="none" stroke="#7a4826" stroke-width="4.500" stroke-linecap="round"/>
    <path d="M394 78 380 114Q388 126 400 122 412 126 420 114L406 78" fill="#a86c40" ${L}/>
    <path d="M400 126C384 120 360 126 348 146 366 150 384 146 400 148 416 146 434 150 452 146 440 126 416 120 400 126Z" fill="#2b211c" ${L}/><path d="M368 134 362 142M384 131 381 141M416 131 419 141M432 134 438 142" stroke="#6b5a50" stroke-width="3" stroke-linecap="round"/>
    <path d="M378 160Q400 154 424 159" fill="none" ${L}/><path d="M414 159 470 172" stroke="#1d1d24" stroke-width="8" stroke-linecap="round"/><path d="M416 159 468 171" stroke="#f0d08a" stroke-width="4" stroke-linecap="round"/>
    <path d="M326 30C322-22 336-66 366-66 384-66 390-50 400-50S416-66 434-66C464-66 478-22 474 30Z" fill="#f0dcb0" ${L}/><path d="M368-46Q378-14 374 2M432-46Q422-14 426 2" fill="none" stroke="#c9a869" stroke-width="5" stroke-linecap="round"/>
    <path d="M326 6Q400 26 474 6V28Q400 46 326 28Z" fill="#6b3f22" ${L}/><path d="M386 18H414V36H386Z" fill="#dfe2ea" stroke="#1d1d24" stroke-width="4"/>
    <path d="M224-6C232 34 290 38 330 26 376 44 424 44 470 26 510 38 568 34 576-6 560 48 500 62 456 52 420 44 380 44 344 52 300 62 240 48 224-6Z" fill="#f0dcb0" ${L}/>
    ${blase("¿Qué quieres?")}`;

  /* Blüte der Cempasúchil, der Blume des Día de Muertos */
  const bluete = (x, y, r) => `<g transform="translate(${x} ${y})">${Array.from({ length: 9 }, (_, i) => `<circle cx="${(Math.cos(i * .698) * r * .62).toFixed(1)}" cy="${(Math.sin(i * .698) * r * .62).toFixed(1)}" r="${(r * .4).toFixed(1)}" fill="#ff8a1f" stroke="#1d1d24" stroke-width="3"/>`).join("")}<circle r="${(r * .58).toFixed(1)}" fill="#ffb52e"/><circle r="${(r * .24).toFixed(1)}" fill="#e0650c"/></g>`;
  const auge = x => `<g transform="translate(${x} 74)">${Array.from({ length: 10 }, (_, i) => `<circle cx="${(Math.cos(i * .628) * 30).toFixed(1)}" cy="${(Math.sin(i * .628) * 30).toFixed(1)}" r="10" fill="${i % 2 ? "#d6006c" : "#ffd262"}" stroke="#1d1d24" stroke-width="3"/>`).join("")}<circle r="28" fill="#1d1d24"/><circle cy="5" r="6" fill="#fff"/></g>`;

  /* Der Catrín: elegantes Skelett des Día de Muertos. */
  const catrin = `
    <path d="M160 384C140 270 190 214 296 194L350 178H450L504 194C610 214 660 270 640 384Z" fill="#22232b" ${L}/>
    <path d="M346 178 400 268 454 178Z" fill="#fff" ${L}/><path d="M400 196 352 172V224ZM400 196 448 172V224Z" fill="#d6006c" ${L}/><circle cx="400" cy="198" r="10" fill="#d6006c" ${L}/>
    <path d="M344 182 296 204 326 240 392 330V272ZM456 182 504 204 474 240 408 330V272Z" fill="#363844" ${L}/>
    ${bluete(262, 226, 26)}
    <path d="M378 150H422V186H378Z" fill="#dcd6c4" ${L}/>
    <path d="M400 0C338 0 306 34 308 80 309 108 322 120 338 128L344 160Q348 180 372 180H428Q452 180 456 160L462 128C478 120 491 108 492 80 494 34 462 0 400 0Z" fill="#fbf8ee" ${L}/>
    ${auge(358)}${auge(442)}
    <path d="M400 98Q386 116 392 122 398 124 400 116 402 124 408 122 414 116 400 98Z" fill="#1d1d24"/>
    <path d="M350 144Q400 158 450 144M366 138V158M383 140V163M400 142V164M417 140V163M434 138V158" fill="none" stroke="#1d1d24" stroke-width="5" stroke-linecap="round"/>
    <path d="M324 110q-6 10 4 14M476 110q6 10-4 14" fill="none" stroke="#2a9dd6" stroke-width="5" stroke-linecap="round"/><path d="M400 34 408 46 400 58 392 46Z" fill="#2a9dd6"/><circle cx="380" cy="40" r="4" fill="#d6006c"/><circle cx="420" cy="40" r="4" fill="#d6006c"/><circle cx="386" cy="172" r="3.500" fill="#d6006c"/><circle cx="400" cy="173" r="3.500" fill="#2a9dd6"/><circle cx="414" cy="172" r="3.500" fill="#d6006c"/>
    <path d="M336 16 326-58H474L464 16Z" fill="#22232b" ${L}/><path d="M334-4Q400 10 466-4L464 16Q400 28 336 16Z" fill="#d6006c" ${L}/>
    <path d="M286 18Q400 48 514 18 508 38 470 38 400 50 330 38 292 38 286 18Z" fill="#22232b" ${L}/>
    ${bluete(444, 6, 27)}${bluete(484, 14, 18)}
    ${blase("¿Quieres acabar|como yo?")}`;

  /* Der Mariachi: Charro-Anzug mit Silberknöpfen, Moño, Sombrero und Trompete. */
  const mariachi = `
    <path d="M160 384C140 270 190 214 300 194L350 178H450L500 194C610 214 660 270 640 384Z" fill="#22232b" ${L}/>
    <path d="M346 178 372 330H428L454 178Z" fill="#fff" ${L}/><path d="M346 178 300 196 342 330H374ZM454 178 500 196 458 330H426Z" fill="#22232b" ${L}/>
    <path d="M326 206 350 320M474 206 450 320M214 246Q240 226 268 224M586 246Q560 226 532 224" fill="none" stroke="#dfe2ea" stroke-width="5" stroke-dasharray="1 13" stroke-linecap="round"/><path d="M206 262Q236 240 274 238M594 262Q564 240 526 238" fill="none" stroke="#dfe2ea" stroke-width="4"/>
    <path d="M364 150V190Q400 214 436 190V150Z" fill="#a8713f" ${L}/>
    <path d="M400 206C372 182 336 184 330 204 326 226 340 244 356 240 374 236 388 224 400 212 412 224 426 236 444 240 460 244 474 226 470 204 464 184 428 182 400 206Z" fill="#d6006c" ${L}/><path d="M344 208 372 212M456 208 428 212" stroke="#ffd262" stroke-width="5" stroke-linecap="round"/>
    <path d="M318 40C316 94 320 130 346 160 364 178 436 178 454 160 480 130 484 94 482 40Z" fill="#cf9866" ${L}/>
    <path d="M336 68Q356 48 382 56M464 68Q444 48 418 56" fill="none" stroke="#1d1d24" stroke-width="12" stroke-linecap="round" transform="rotate(0)"/>
    <path d="M338 86Q358 100 380 88M462 86Q442 100 420 88" fill="none" ${L}/><path d="M346 102C334 118 336 128 346 128 356 128 358 118 346 102Z" fill="#6cc3ec" stroke="#1d1d24" stroke-width="4"/>
    <path d="M396 88 386 112Q400 122 414 112" fill="none" ${L}/>
    <path d="M400 124C378 116 350 124 334 150 356 146 380 148 400 140 420 148 444 146 466 150 450 124 422 116 400 124Z" fill="#1d1d24"/><path d="M382 162Q400 150 418 162" fill="none" ${L}/>
    <path d="M342 26C346-34 366-60 400-60S454-34 458 26Z" fill="#22232b" ${L}/><path d="M360-14Q400-28 440-14M368-34Q400-46 432-34" fill="none" stroke="#ffd262" stroke-width="5" stroke-linecap="round"/>
    <path d="M206-4C214 40 300 52 400 52S586 40 594-4C570 18 500 20 458 14 420 22 380 22 342 14 300 20 230 18 206-4Z" fill="#22232b" ${L}/><path d="M232 18C280 38 340 40 400 40S520 38 568 18" fill="none" stroke="#ffd262" stroke-width="6" stroke-dasharray="14 10" stroke-linecap="round"/>
    <g transform="translate(632 226) rotate(-58)"><path d="M-40-7H96C124-10 140-24 152-44V44C140 24 124 10 96 7H-40Z" fill="#ffc83d" ${L}/><path d="M-10-7V-24H44V-7M-10 7V26H52V7" fill="none" stroke="#1d1d24" stroke-width="15" stroke-linejoin="round"/><path d="M-10-7V-24H44V-7M-10 7V26H52V7" fill="none" stroke="#ffc83d" stroke-width="6" stroke-linejoin="round"/><path d="M4-26V-40M18-26V-40M32-26V-40" ${L}/><path d="M152-44V44" stroke="#1d1d24" stroke-width="8" stroke-linecap="round"/></g>
    ${blase("¡Ay, ay, ay!")}`;

  /* Wer erscheint, entscheidet der Zufall (siehe einladen in app.js). */
  const GAESTE = [
    { bild: ringer, haut: H, titel: "ein Wrestler, der böse schaut", text: "Null Tacos? Das nimmt El Hambre persönlich. Drei Tacos, oder er steigt in den Ring." },
    { bild: abuela, haut: "#d39a6c", titel: "eine Grossmutter mit Kochlöffel", text: "«Hast du schon gegessen?» Die Abuela kennt darauf nur eine richtige Antwort, und die lautet drei Tacos." },
    { bild: vaquero, haut: "#b5784a", titel: "ein wortkarger Cowboy mit hellem Hut und Schnauz", text: "«Was willst du?» Der Vaquero ist drei Tage geritten. Sicher nicht für eine leere Schale." },
    { bild: catrin, haut: "#fbf8ee", titel: "ein elegantes Skelett mit Zylinder und Blumen", text: "«Willst du so enden wie ich?» Der Catrín wollte auch nur kurz irgendwo anstehen." },
    { bild: mariachi, haut: "#cf9866", titel: "ein trauriger Mariachi mit Trompete", text: "Der Mariachi spielt ein Trauerlied für deine leere Schale. Es hat vierzehn Strophen." }
  ];
  const faust = (x, H) => `<path d="M${x - 46} 268V230Q${x - 46} 212 ${x - 28} 212H${x + 28}Q${x + 46} 212 ${x + 46} 230V268Q${x + 46} 282 ${x + 32} 282H${x - 32}Q${x - 46} 282 ${x - 46} 268Z" fill="${H}" ${L}/><path d="M${x - 23} 244V280M${x} 244V280M${x + 23} 244V280" stroke="#1d1d24" stroke-width="6" stroke-linecap="round"/>`;

  /* arten: Liste mit 0 bis 3 Füllungen. neu: Index des Tacos, der gerade dazukam. */
  function schale(arten, o) {
    o = o || {};
    let g = "";
    const leer = !arten.length, gast = GAESTE[o.gast || 0];
    if (leer) g = `<g clip-path="url(#p-ueber)"><g class="${o.steigt ? "steigt" : ""}">${gast.bild}</g></g>`;
    else [0, 2, 1].forEach(i => {
      const pos = `translate(${MITTE[i]} ${i === 1 ? 262 : 248}) rotate(${KIPP[i]})`;
      g += arten[i]
        ? `<g transform="${pos}"><g class="${o.neu === i ? "faellt" : ""}">${taco(arten[i], i + 1, o.koriander !== false)}</g></g>`
        : `<path transform="${pos}" d="M-125 6C-125-188 125-188 125 6Z" fill="none" stroke="#b9b9c2" stroke-width="2.5" stroke-dasharray="3 9" stroke-linecap="round"/>`;
    });
    return `<svg viewBox="0 ${leer ? "-84 800 524" : "0 800 440"}" role="img" aria-label="${o.titel || "Kartonschale mit drei Tacos"}">${defs}
      <ellipse cx="400" cy="402" rx="310" ry="13" fill="#1d1d24" opacity=".3" filter="url(#boden)"/>
      <path d="M62 236H738L722 262H78Z" fill="#cfcfd8"/>${g}
      <path d="M44 250Q44 242 52 242H748Q756 242 756 250L728 392Q726 404 713 404H87Q74 404 72 392Z" fill="url(#karton)"/>
      <path d="M44 250Q44 242 52 242H748Q756 242 756 250" fill="none" stroke="#fff" stroke-width="3"/>${leer ? faust(170, gast.haut) + faust(630, gast.haut) : ""}</svg>`;
  }
  root.Taco = { schale, taco, defs, GAESTE };
})(window);
