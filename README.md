# TAKTO

Bestellwebsite für den geplanten Taco-Take-away TAKTO in Zürich. Prototyp aus der Modularbeit im MAS Wirtschaftsingenieurwesen (ZHAW).

## Seiten

- `index.html`: Bestellung in drei Schritten (Tacos, Abholslot, Bezahlen)
- `ueber-uns.html`: Vision, Mission, Gründer, Studiengang, Kontakt

## Lokal ansehen

`index.html` im Browser öffnen. Es braucht keine Installation und keinen Build.

## Anpassen

Preise, Slots, Füllungen und Kontaktdaten stehen in `assets/config.js`. Die Regeln für Slots und Preise sind in `assets/slots.js`.

Nach Änderungen an Dateien in `assets/` die Nummer in `?v=5` in beiden HTML-Seiten erhöhen, damit Browser die neue Version laden.

Tests: `node --test tests/slots.test.js`

## Was noch nicht echt ist

- **Bezahlen:** Der Schritt ist nur gezeigt. Es fliesst kein Geld und es werden keine Daten übermittelt.
- **Freie Plätze:** Die Belegung ist erfunden (Funktion `belegt` in `assets/slots.js`). Sie wird später durch das Bestellsystem ersetzt.
- **Plätze für Laufkundschaft:** Die Freigabe der zwei reservierten Plätze 20 Minuten vor dem Slot ist noch nicht abgebildet.
- **Allergene:** Die Angaben fehlen und müssen vor dem Betrieb ergänzt werden.

Schrift: Onest, SIL Open Font License (`assets/fonts/LICENSE-Onest.txt`).
