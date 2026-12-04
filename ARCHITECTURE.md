# Architektur-Entwurf: MiniTasks Live

## 1. Komponenten & Verantwortlichkeiten
- UI-Layer (index.html): Struktur der Aufgabenliste.
- Styling (style.css): Mobile-first responsive Design.
- Logic (app.js): DOM-Manipulation, Event-Handling und localStorage-Synchronisation.

## 2. Datenmodell
Die Daten werden als JSON-Array im localStorage unter dem Key 'minitasks' gespeichert:
[
  { "id": "timestamp-id", "text": "Aufgabenbeschreibung", "done": false }
]

## 3. Schnittstellen
- Intern: Event-Listener auf UI-Elemente.
- Extern: Keine (vollständig offline).

## 4. Deployment
Statische Auslieferung via Webserver (z.B. Nginx, GitHub Pages). Keine Build-Pipeline erforderlich.

## 5. Fehlermodi
- localStorage voll: Fehlerbehandlung durch try-catch beim Speichern.
- Browser-Inkompatibilität: Fallback-Meldung bei fehlender localStorage-Unterstützung.

## 6. Diagramm (Text)
[User] -> [UI: index.html] <-> [JS: app.js] <-> [Storage: localStorage]