from pathlib import Path
from datetime import datetime
from typing import Optional
from html import escape
import json
import os
import urllib.request
import urllib.error

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# ==========================================
# GRUNDEINSTELLUNGEN
# ==========================================

BASE_DIR = Path(__file__).resolve().parent

load_dotenv(BASE_DIR / ".env")

app = FastAPI(
    title="Golden Desert Tours API",
    version="1.0.0",
    description="Backend für die Website Golden Desert Tours"
)


# ==========================================
# CORS - VERBINDUNG ZUR WEBSITE
# ==========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://goldendesertg.github.io",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


# ==========================================
# DATEISPEICHERUNG
# ==========================================

DATA_FOLDER = BASE_DIR / "data"
ANFRAGEN_DATEI = DATA_FOLDER / "anfragen.jsonl"

DATA_FOLDER.mkdir(parents=True, exist_ok=True)


# ==========================================
# BREVO EINSTELLUNGEN
# ==========================================

BREVO_API_KEY = os.getenv("BREVO_API_KEY", "").strip()

BREVO_SENDER_EMAIL = os.getenv(
    "BREVO_SENDER_EMAIL",
    "mani8klein1@gmail.com"
).strip()

BREVO_SENDER_NAME = os.getenv(
    "BREVO_SENDER_NAME",
    "Golden Desert Tours"
).strip()

NOTIFICATION_EMAIL = os.getenv(
    "NOTIFICATION_EMAIL",
    "goldendeserttours@vodafonemail.de"
).strip()


# ==========================================
# DATENMODELL KONTAKTFORMULAR
# ==========================================

class KontaktAnfrage(BaseModel):

    name: str = Field(min_length=1, max_length=100)

    email: str = Field(min_length=3, max_length=254)

    interest: str = Field(min_length=1, max_length=120)

    date: Optional[str] = None

    message: str = Field(min_length=1, max_length=5000)


# ==========================================
# BREVO E-MAIL VERSAND
# ==========================================

def sende_brevo_email(anfrage: KontaktAnfrage):

    if not BREVO_API_KEY:
        raise RuntimeError(
            "Der Brevo-API-Schlüssel wurde nicht eingerichtet."
        )

    name = escape(anfrage.name)
    email = escape(anfrage.email)
    tour_bezeichnungen = {
        "Sahara 4x4 Tour": "Sahara-4x4-Tour",
        "Camel ride": "Kamelritt",
        "Desert camp": "Wüstencamp",
        "Airport transfer": "Flughafentransfer",
        "Other": "Sonstiges",
    }
    interest_anzeige = tour_bezeichnungen.get(
        anfrage.interest.strip(),
        anfrage.interest.strip()
    )
    interest = escape(interest_anzeige)
    date = escape(anfrage.date or "Kein Termin angegeben")
    message = escape(anfrage.message).replace("\n", "<br>")

    html_inhalt = f"""
    <html>
    <body style="font-family: Arial, sans-serif; color: #333;">

        <h2 style="color: #174b3b;">
            Neue Kontaktanfrage - Golden Desert Tours
        </h2>

        <p>Es ist eine neue Anfrage über die Website eingegangen.</p>

        <hr>

        <p><strong>Name:</strong><br>{name}</p>

        <p><strong>E-Mail:</strong><br>{email}</p>

        <p><strong>Gewünschte Tour:</strong><br>{interest}</p>

        <p><strong>Wunschtermin:</strong><br>{date}</p>

        <p><strong>Nachricht:</strong><br>{message}</p>

        <hr>

        <p style="margin: 24px 0;">
            <a href="mailto:{email}?subject=Re%3A%20Ihre%20Anfrage%20bei%20Golden%20Desert%20Tours"
               style="display: inline-block; background-color: #174b3b; color: #ffffff;
                      padding: 12px 22px; text-decoration: none; border-radius: 6px;
                      font-weight: bold;">
                Dem Kunden antworten
            </a>
        </p>

        <p style="color: #777; font-size: 12px;">
            Diese Nachricht wurde automatisch über
            Golden Desert Tours versendet.
        </p>

    </body>
    </html>
    """

    text_inhalt = f"""
Neue Kontaktanfrage - Golden Desert Tours

Name: {anfrage.name}
E-Mail: {anfrage.email}
Gewünschte Tour: {interest_anzeige}
Wunschtermin: {anfrage.date or "Kein Termin angegeben"}

Nachricht:
{anfrage.message}
"""

    daten = {
        "sender": {
            "name": BREVO_SENDER_NAME,
            "email": BREVO_SENDER_EMAIL
        },
        "to": [
            {
                "email": NOTIFICATION_EMAIL,
                "name": "Golden Desert Tours"
            }
        ],
        "replyTo": {
            "email": anfrage.email,
            "name": anfrage.name
        },
        "subject": "Neue Kontaktanfrage - Golden Desert Tours",
        "htmlContent": html_inhalt,
        "textContent": text_inhalt
    }

    payload = json.dumps(daten).encode("utf-8")

    request = urllib.request.Request(
        "https://api.brevo.com/v3/smtp/email",
        data=payload,
        headers={
            "accept": "application/json",
            "api-key": BREVO_API_KEY,
            "content-type": "application/json"
        },
        method="POST"
    )

    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            return json.loads(response.read().decode("utf-8"))

    except urllib.error.HTTPError as error:
        fehlertext = error.read().decode("utf-8", errors="replace")
        raise RuntimeError(
            f"Brevo-Fehler {error.code}: {fehlertext}"
        )

    except urllib.error.URLError as error:
        raise RuntimeError(
            f"Verbindung zu Brevo fehlgeschlagen: {error.reason}"
        )


# ==========================================
# STARTSEITE
# ==========================================

@app.get("/")
def startseite():

    return {
        "projekt": "Golden Desert Tours",
        "status": "online",
        "version": "1.0.0"
    }


# ==========================================
# API STATUS
# ==========================================

@app.get("/api/status")
def api_status():

    return {
        "status": "online",
        "projekt": "Golden Desert Tours",
        "brevo_konfiguriert": bool(BREVO_API_KEY)
    }


# ==========================================
# TOUREN
# ==========================================

@app.get("/api/touren")
def touren():

    return [
        {
            "id": 1,
            "name": "Sahara 4x4 Tour",
            "beschreibung": "Entdecke die Sahara mit einem Geländewagen."
        },
        {
            "id": 2,
            "name": "Kamelritt",
            "beschreibung": "Erlebe die Wüste auf traditionelle Weise."
        },
        {
            "id": 3,
            "name": "Übernachtung im Wüstencamp",
            "beschreibung": "Verbringe eine unvergessliche Nacht in der Wüste."
        },
        {
            "id": 4,
            "name": "Flughafentransfer",
            "beschreibung": "Bequemer Transfer vom und zum Flughafen."
        }
    ]


# ==========================================
# KONTAKTANFRAGE
# ==========================================

@app.post("/api/kontakt")
def kontakt_senden(anfrage: KontaktAnfrage):

    name = anfrage.name.strip()
    email = anfrage.email.strip()
    interest = anfrage.interest.strip()
    message = anfrage.message.strip()

    if not name or not email or not interest or not message:
        raise HTTPException(
            status_code=400,
            detail="Bitte fülle alle Pflichtfelder aus."
        )

    if "@" not in email or "." not in email.split("@")[-1]:
        raise HTTPException(
            status_code=400,
            detail="Bitte gib eine gültige E-Mail-Adresse ein."
        )

    gespeicherte_anfrage = {
        "eingegangen_am": datetime.now().astimezone().isoformat(),
        "name": name,
        "email": email,
        "interest": interest,
        "date": anfrage.date,
        "message": message
    }

    # Anfrage dauerhaft speichern

    try:
        with ANFRAGEN_DATEI.open("a", encoding="utf-8") as datei:
            datei.write(
                json.dumps(
                    gespeicherte_anfrage,
                    ensure_ascii=False
                ) + "\n"
            )

    except OSError as error:
        raise HTTPException(
            status_code=500,
            detail=f"Anfrage konnte nicht gespeichert werden: {error}"
        )

    # E-Mail über Brevo versenden

    try:
        sende_brevo_email(anfrage)

        return {
            "success": True,
            "email_sent": True,
            "message": "Anfrage gespeichert und E-Mail erfolgreich versendet."
        }

    except Exception as error:

        print(f"FEHLER BEIM E-MAIL-VERSAND: {error}")

        return {
            "success": True,
            "email_sent": False,
            "message": "Anfrage wurde gespeichert, aber die E-Mail konnte nicht versendet werden."
        }