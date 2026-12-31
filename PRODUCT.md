# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Menschen aus Luzern und Umgebung, die am Handy schnell Hilfe suchen, vor allem mit Autoschlüsseln, und danach anrufen oder im Geschäft vorbeikommen. Weitere Anliegen: Schlüssel nachmachen, Türöffnung im Notfall, Schuhreparatur, Gravuren und kleine Reparaturen.

## Product Purpose

Die Website von Braca Service Luzern zeigt, was das Geschäft macht, wann es offen ist und wie man es erreicht. Sie erfüllt ihren Zweck, wenn Besucher anrufen oder vorbeikommen.

## Positioning

Autoschlüssel fast jeder Marke, auch Keyless, dazu Schuhmacher und Gravuren am selben Ort, vieles sofort.

## Operating Context

- Ladengeschäft an der Luzernerstrasse 117, 6014 Luzern. Montag und Sonntag geschlossen.
- Adresse, Telefon, Öffnungszeiten, Einzugsgebiet und FAQ stehen in `src/lib/business.ts`, die Leistungen in `src/lib/services.ts`. Diese Dateien sind massgebend, Angaben hier nicht doppelt pflegen.
- `public/llms.txt` und die Meta-Angaben in `index.html` wiederholen einen Teil davon und müssen bei Änderungen mitgezogen werden.

## Capabilities and Constraints

- Türöffnung im Notfall, aber kein 24/7-Notdienst. Nie etwas anderes andeuten.
- Bezahlung nur mit TWINT oder Bargeld, keine Karten.
- Für einen neuen Autoschlüssel braucht es immer den Originalschlüssel.
- Der Autoschlüsseltest ist kostenlos. Preise für Autoschlüssel hängen vom Modell ab und werden auf Anfrage genannt.
- Statische Seiten, beim Build vorgerendert und über GitHub Pages veröffentlicht.

## Brand Commitments

- Name «Braca Service» und das bestehende Logo (`src/assets/braca_logo.png`) bleiben.
- Besucher werden mit «Sie» angesprochen. Schweizer Rechtschreibung (ss statt ß).

## Evidence on Hand

- Laut Website verifizierter Partner von dormakaba, Sea, EVVA, Abus und VOX.
- Im Repository gibt es keine Kundenstimmen, Bewertungen, Fotos des Geschäfts oder Kennzahlen. Nichts davon erfinden.

## Product Principles

- Anrufen und Vorbeikommen müssen am Handy immer der kürzeste Weg sein.
- Autoschlüssel stehen im Vordergrund, die anderen Leistungen bleiben leicht auffindbar.
- Einschränkungen wie Öffnungszeiten, Bezahlung und fehlender Notdienst offen nennen.
- Nur versprechen, was das Geschäft tatsächlich anbietet.
