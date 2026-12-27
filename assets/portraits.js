/* Die beiden Porträts: Adrian als Metronom, Mario als Messer. */
{
  const metronom = `<svg viewBox="0 0 600 340" aria-hidden="true">${Taco.defs}
    <path d="M232 340 268 92Q271 74 289 74H311Q329 74 332 92L368 340Z" fill="#1d1d24"/>
    <path d="M262 296 284 112Q285 104 293 104H307Q315 104 316 112L338 296Z" fill="#34343f"/>
    ${[130, 154, 178, 202, 226, 250].map((y, i) => `<path d="M${i % 2 ? 291 : 285} ${y}H${i % 2 ? 309 : 315}" stroke="#ffd262" stroke-width="3" stroke-linecap="round"/>`).join("")}
    <g class="pendel"><path d="M300 296V60" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
      <g transform="translate(300 128) scale(.62)">${Taco.taco("cochinita", 1, true)}</g></g>
    <circle cx="300" cy="296" r="15" fill="#d6006c"/><path d="M218 340 224 312H376L382 340Z" fill="#1d1d24"/></svg>`;

  const scheibe = (x, y, r, dreh) => `<g transform="translate(${x} ${y}) rotate(${dreh})"><circle r="${r}" fill="#3f8f2f"/><circle r="${r * .91}" fill="#f1f7cf"/>${
    Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45}) scale(${r / 60})" d="M0-6C-7-18-18-38-14-45Q0-54 14-45C18-38 7-18 0-6Z" fill="#a9d14a"/>`).join("")}</g>`;
  const messer = `<svg viewBox="0 0 600 340" aria-hidden="true">
    <defs><linearGradient id="stahl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aeb2bd"/><stop offset=".55" stop-color="#e4e6ec"/><stop offset=".56" stop-color="#fff"/><stop offset="1" stop-color="#d5d8e0"/></linearGradient></defs>
    <rect x="0" y="292" width="600" height="48" fill="#ffd262"/>
    <g class="messer"><path d="M52 236C120 176 210 128 300 122L404 118V244C300 250 160 250 52 236Z" fill="url(#stahl)"/>
      <path d="M404 118H426V176H404Z" fill="#8b8f9b"/>
      <path d="M426 120H548Q576 122 574 146 572 172 546 172L426 176Z" fill="#d6006c"/>
      <circle cx="456" cy="147" r="6" fill="#fff"/><circle cx="500" cy="147" r="6" fill="#fff"/><circle cx="544" cy="146" r="6" fill="#fff"/></g>
    ${scheibe(98, 248, 46, 10)}${scheibe(158, 243, 51, 30)}${scheibe(222, 238, 56, 5)}${scheibe(294, 232, 62, 20)}</svg>`;

  document.getElementById("bild-adrian").innerHTML = metronom;
  document.getElementById("bild-mario").innerHTML = messer;
  const leute = document.getElementById("leute"), knopf = document.getElementById("takt");
  knopf.onclick = () => { knopf.textContent = leute.classList.toggle("laeuft") ? "Takt anhalten" : "Takt starten"; };
}
