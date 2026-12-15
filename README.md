# Golden Desert Tours

Website für Touren und Reiseerlebnisse in Marokko: Sahara-Ausflüge, Kamelritte, Übernachtungen im Wüstencamp und Flughafentransfers.

## Projektstruktur

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── ...
└── Backend/
    ├── main.py
    ├── requirements.txt
    └── .gitignore
```

## Technologien

- HTML5, CSS3 und JavaScript
- Mehrsprachige Oberfläche: Deutsch, Englisch, Französisch, Spanisch und Arabisch
- FastAPI als Backend
- Brevo Transactional Email API für Benachrichtigungen bei Kontaktanfragen
- GitHub Pages für das Frontend
- Uberspace für das Backend

## Verbindung zwischen Website und API

Die Website verwendet in `js/main.js` diese API-Basisadresse:

```text
https://casalivr.uber.space/goldendeserttours-api
```

Verfügbare Endpunkte:

| Methode | Pfad | Zweck |
|---|---|---|
| GET | `/` | Basisstatus der API |
| GET | `/api/status` | API- und Brevo-Konfigurationsstatus |
| GET | `/api/touren` | Tourdaten für die Website |
| POST | `/api/kontakt` | Kontaktanfrage speichern und Benachrichtigung versenden |

Kontaktanfragen werden serverseitig in `Backend/data/anfragen.jsonl` gespeichert. Der Ordner `data/` wird nicht in Git versioniert.

## Backend lokal starten

Python 3.10 oder neuer wird empfohlen.

1. In den Backend-Ordner wechseln:

   ```bash
   cd Backend
   ```

2. Virtuelle Umgebung erstellen und aktivieren:

   **Linux/macOS**
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

   **Windows PowerShell**
   ```powershell
   py -m venv venv
   .\venv\Scripts\Activate.ps1
   ```

3. Abhängigkeiten installieren:

   ```bash
   pip install -r requirements.txt
   ```

4. Eine Datei namens `.env` im Ordner `Backend/` anlegen. Beispiel:

   ```dotenv
   BREVO_API_KEY=dein_brevo_api_schluessel
   BREVO_SENDER_EMAIL=deine_verifizierte_absenderadresse@example.com
   BREVO_SENDER_NAME=Golden Desert Tours
   NOTIFICATION_EMAIL=adresse_fuer_eingehende_anfragen@example.com
   ```

   Echte API-Schlüssel und Passwörter niemals in GitHub hochladen.

5. Entwicklungsserver starten:

   ```bash
   uvicorn main:app --reload --host 127.0.0.1 --port 8200
   ```

   Die API-Dokumentation ist lokal anschließend unter `http://127.0.0.1:8200/docs` erreichbar.

## Deployment-Hinweise

- Das Frontend wird aus dem Repository-Ordner über GitHub Pages veröffentlicht.
- Das Backend läuft getrennt auf Uberspace.
- Nach Änderungen an `Backend/main.py` muss der Backend-Prozess auf Uberspace entsprechend neu geladen bzw. neu gestartet werden.
- Die CORS-Freigabe in `Backend/main.py` ist auf die GitHub-Pages-Origin `https://goldendesertg.github.io` beschränkt. Bei einer späteren eigenen Domain muss deren Origin dort zusätzlich eingetragen werden.

## Sicherheit und Datenschutz

- Brevo-Zugangsdaten gehören ausschließlich in die serverseitige Umgebungsdatei `.env`.
- `.env`, virtuelle Umgebungen, Python-Cache und gespeicherte Anfragen sind von der Versionsverwaltung ausgeschlossen.
- CORS begrenzt Browserzugriffe auf die freigegebene Website. Es ersetzt keine Authentifizierung oder serverseitige Schutzmaßnahmen.
- Kontaktanfragen enthalten personenbezogene Daten. Der Zugriff auf gespeicherte Anfragen muss auf dem Server geschützt bleiben.
