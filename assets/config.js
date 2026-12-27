/* Alle Angaben, die sich ändern können, stehen hier an einem Ort. */
(function (root) {
  const TAKTO = {
    kontakt: {
      email: "",      // z. B. "hallo@takto.ch". Solange leer, erscheint «folgt».
      telefon: "",
      standort: "Geplant rund um die Hardbrücke in Zürich. Das Lokal suchen wir noch."
    },
    preise: { spitze: 18.5, rand: 16.5, getraenk: 4 },
    slots: {
      start: 11 * 60 + 30,   // 11.30 Uhr
      anzahl: 15,
      dauer: 10,
      online: 5,             // online buchbare Plätze pro Slot
      vorlauf: 10,           // buchbar bis 10 Minuten vor Beginn
      tageVoraus: 7,
      spitzeVon: 12 * 60,
      spitzeBis: 13 * 60
    },
    maxMenues: 4,            // ab 5 Menüs gilt die Firmenbestellung
    fuellungen: [
      { id: "cochinita", name: "Cochinita Pibil", text: "Schwein mit Achiote und Orange, über Nacht geschmort" },
      { id: "tinga", name: "Tinga de Pollo", text: "Gezupftes Poulet mit Tomaten und Chili" },
      { id: "pilze", name: "Pilze mit Bohnen", text: "Vegan, am Morgen frisch gekocht" }
    ]
  };
  if (typeof module !== "undefined") module.exports = TAKTO;
  else root.TAKTO = TAKTO;
})(this);
