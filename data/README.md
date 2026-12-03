# Datenformat Sprach-Tandem
Jede Datei `data/<bereich>.js` ruft `SPRACHE.push({...}, {...}, ...)` auf. Eine Lektion:
- id: "<bereich>-<nr>", area: "<bereich>", title (Deutsch, kurz), scene (Ort, Deutsch)
- intro: {de, tr, ar, uk, en} – 1–2 kurze Sätze, worum es geht
- dialog: 5–7 Zeilen {who:"A"|"B", name, de, ex:{tr,ar,uk,en}}. B = die lernende Person, name "Sie". A = Gegenüber.
  ex = Übersetzung oder kurze Erklärung (bei B-Zeilen gern eine Erklärung, warum man das so sagt).
- phrases: genau 4 typische Sätze {de,tr,ar,uk,en}
- task: {say (Gegenüber sagt etwas, Deutsch), ask:{de,tr,ar,uk,en} (Aufgabe), model (Musterantwort Deutsch),
  keys: Liste von Gruppen; jede Gruppe = Liste von Kleinbuchstaben-Teilwörtern, von denen eines vorkommen muss,
  chips: 3–5 Satzbausteine, die zusammen die Musterantwort ergeben}
- tip: {de,tr,ar,uk,en} – ein praktischer Alltags-Tipp für Deutschland
Deutsch: einfache Sprache (A2–B1), Sie-Form, korrekte Rechtschreibung. Übersetzungen natürlich und korrekt.
