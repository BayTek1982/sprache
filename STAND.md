# Stand: Sprach-Tandem für den Alltag
Zuletzt bearbeitet: 03.12.2026

## Fertig
- 6 Bereiche × 4 Lektionen = 24 Lektionen (Arzt, Elterngespräch, Amt, Vorstellungsgespräch, Einkaufen, Telefon)
- Je Lektion: Dialog als „Video“ (Schritt für Schritt, Abspielen/Pause, Spulen, ½×/1×/2×, Neustart, Schritt-Knöpfe), 4 typische Sätze, Übung mit Feedback und Bausteinen, Alltags-Tipp
- Erklärungen auf Türkisch, Arabisch (von rechts nach links), Ukrainisch, Englisch – oben umschaltbar, Wahl gespeichert
- Quiz: 10 Fragen (Was passt? / Was bedeutet das? / Wo hören Sie das?), Bestwert, Lektionen zum Wiederholen
- Hell/Dunkel/Auto, Fortschritt gespeichert, am PC Seitenleiste mit Suche
- Test in Handygröße (Dunkel + Hell) und am PC: keine Fehler, kein seitliches Scrollen
- Als Artefakt veröffentlicht (siehe unten)
- Webseiten-Dateien hochgeladen nach github.com/BayTek1982/sprache (Zweig main), Repo und DNS von Tekin angelegt

## Entschieden (mit Grund)
- Bedienung bleibt auf Deutsch, nur die Erklärungen sind übersetzt: so lernt man nebenbei die Wörter der App.
- Knopf „🔈 Anhören“ nutzt die Stimme des Browsers (de-DE). Wichtig fürs Sprachenlernen, kostet nichts. Klang hängt vom Gerät ab (ungeprüft). Die App ist auch ohne Ton vollständig.
- Feedback in der Übung prüft Schlüsselwörter (keine KI): schnell, offline, immer freundlich.
- Lektionen als Daten in data/*.js; `node build.js` baut index.html (Webseite) und artefakt.html (ohne PWA).

## Offen / als Nächstes
1. GitHub Pages einschalten (Tekin, Einstellungen-Seite; Claude darf das über den Zugang dieser Sitzung nicht) und HTTPS erzwingen
2. Danach sprache.kompassapps.de am Handy öffnen und prüfen (aus der Cloud-Sitzung nicht erreichbar, daher ungeprüft)
3. Später: Shorts/Reels (nur auf Tekins PC mit Video-Werkstatt), optional Vorlese-Stimme Qwen3
4. Mögliche Erweiterungen: weitere Situationen (Bank, Wohnungssuche, Werkstatt), Übersetzungen von Muttersprachlern gegenlesen lassen

## Warten auf Tekin
- GitHub Pages einschalten und HTTPS erzwingen (Anleitung im Chat)

## Verbrauch bisher
- 03.12.2026 · Plan, 24 Lektionen, App, Test, Webseiten-Dateien · Opus 5.5, hoch (Lektionen über 6 Hilfs-Agenten) · geschätzt 25–40 % des 5-Stunden-Fensters (nicht gemessen)

## Wo liegt was
- Repo: https://github.com/BayTek1982/sprache (Quelle: src/app.html + data/*.js, bauen mit `node build.js`)
- Artefakt: https://claude.ai/artifact/9XkPYFEuXv4ErFD1Fgg8Za
- Adresse später: https://sprache.kompassapps.de
