from pathlib import Path
from datetime import datetime
from typing import Optional
from html import escape
from uuid import uuid4
from hmac import compare_digest
from urllib.parse import quote
import json
import os
import urllib.request
import urllib.error

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Header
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
        "https://golden-desert-tours.github.io",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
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
    "mani8klein1@gmail.com"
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

# ==========================================
# BEWERTUNGSSYSTEM
# ==========================================

BEWERTUNGEN_DATEI = DATA_FOLDER / "bewertungen.jsonl"
REVIEW_ADMIN_TOKEN = os.getenv("REVIEW_ADMIN_TOKEN", "").strip()
REVIEW_LANGUAGES = {"de", "en", "fr", "es", "ar"}


class NeueBewertung(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=8, max_length=1200)
    language: str = Field(default="de", min_length=2, max_length=2)


def _bewertungen_laden():
    if not BEWERTUNGEN_DATEI.exists():
        return []
    eintraege = []
    try:
        with BEWERTUNGEN_DATEI.open("r", encoding="utf-8") as datei:
            for zeile in datei:
                if zeile.strip():
                    try:
                        eintraege.append(json.loads(zeile))
                    except json.JSONDecodeError:
                        continue
    except OSError:
        return []
    return eintraege


def _bewertungen_speichern(eintraege):
    temp_datei = BEWERTUNGEN_DATEI.with_suffix(".jsonl.tmp")
    with temp_datei.open("w", encoding="utf-8") as datei:
        for eintrag in eintraege:
            datei.write(json.dumps(eintrag, ensure_ascii=False) + "\n")
    temp_datei.replace(BEWERTUNGEN_DATEI)


def _admin_pruefen(authorization: Optional[str]):
    if not REVIEW_ADMIN_TOKEN:
        raise HTTPException(
            status_code=503,
            detail="Die Admin-Funktion ist noch nicht konfiguriert."
        )
    token = ""
    if authorization and authorization.lower().startswith("bearer "):
        token = authorization[7:].strip()
    if not token or not compare_digest(token, REVIEW_ADMIN_TOKEN):
        raise HTTPException(status_code=401, detail="Nicht autorisiert.")


def _uebersetze(text: str, von: str, nach: str):
    if von == nach:
        return text
    # MyMemory bietet eine kostenlose Übersetzung; bei Nichterreichbarkeit
    # bleibt die Originalfassung erhalten.
    url = (
        "https://api.mymemory.translated.net/get?q="
        + quote(text, safe="")
        + "&langpair="
        + quote(von + "|" + nach, safe="|")
    )
    request = urllib.request.Request(
        url, headers={"User-Agent": "GoldenDesertTours/1.0"}
    )
    try:
        with urllib.request.urlopen(request, timeout=12) as response:
            daten = json.loads(response.read().decode("utf-8"))
        uebersetzung = daten.get("responseData", {}).get("translatedText", "")
        if daten.get("responseStatus") == 200 and uebersetzung:
            return uebersetzung
    except Exception as error:
        print(f"Übersetzung {von}->{nach} fehlgeschlagen: {error}")
    return text


def _bewertung_uebersetzungen(text: str, sprache: str):
    ergebnis = {sprache: text}
    for ziel in REVIEW_LANGUAGES:
        if ziel != sprache:
            ergebnis[ziel] = _uebersetze(text, sprache, ziel)
    return ergebnis


def _bewertungs_email(bewertung):
    if not BREVO_API_KEY:
        return
    name = escape(bewertung["name"])
    kommentar = escape(bewertung["comment"]).replace("\n", "<br>")
    sprache = escape(bewertung["language"])
    html_inhalt = f"""
    <html><body style="font-family:Arial,sans-serif;color:#333">
      <h2>Neue Bewertung – Golden Desert Tours</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Sterne:</strong> {"★" * bewertung["rating"]} ({bewertung["rating"]}/5)</p>
      <p><strong>Sprache:</strong> {sprache}</p>
      <p><strong>Bewertung:</strong><br>{kommentar}</p>
      <p>Die Bewertung wartet auf deine Freigabe im Admin-Bereich.</p>
    </body></html>
    """
    daten = {
        "sender": {"name": BREVO_SENDER_NAME, "email": BREVO_SENDER_EMAIL},
        "to": [{"email": NOTIFICATION_EMAIL, "name": "Golden Desert Tours"}],
        "subject": "Neue Kundenbewertung – Freigabe erforderlich",
        "htmlContent": html_inhalt,
        "textContent": (
            f"Neue Bewertung von {bewertung['name']}\n"
            f"Sterne: {bewertung['rating']}/5\n"
            f"Sprache: {bewertung['language']}\n\n{bewertung['comment']}"
        )
    }
    request = urllib.request.Request(
        "https://api.brevo.com/v3/smtp/email",
        data=json.dumps(daten).encode("utf-8"),
        headers={
            "accept": "application/json",
            "api-key": BREVO_API_KEY,
            "content-type": "application/json"
        },
        method="POST"
    )
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            response.read()
    except Exception as error:
        print(f"Bewertungs-E-Mail konnte nicht versendet werden: {error}")


@app.get("/api/bewertungen")
def oeffentliche_bewertungen(sprache: str = "de"):
    if sprache not in REVIEW_LANGUAGES:
        raise HTTPException(status_code=400, detail="Ungültige Sprache.")
    freigegeben = [
        eintrag for eintrag in _bewertungen_laden()
        if eintrag.get("status") == "approved"
    ]
    freigegeben.sort(key=lambda x: x.get("eingegangen_am", ""), reverse=True)
    ausgabe = []
    for eintrag in freigegeben:
        uebersetzungen = eintrag.get("translations", {})
        ausgabe.append({
            "id": eintrag["id"],
            "name": eintrag["name"],
            "rating": eintrag["rating"],
            "comment": uebersetzungen.get(sprache) or eintrag["comment"],
            "original_comment": eintrag["comment"],
            "original_language": eintrag["language"],
            "eingegangen_am": eintrag["eingegangen_am"]
        })
    return ausgabe


@app.post("/api/bewertungen")
def bewertung_einreichen(bewertung: NeueBewertung):
    name = bewertung.name.strip()
    kommentar = bewertung.comment.strip()
    sprache = bewertung.language.lower().strip()
    if not name or not kommentar:
        raise HTTPException(status_code=400, detail="Bitte fülle alle Felder aus.")
    if sprache not in REVIEW_LANGUAGES:
        raise HTTPException(status_code=400, detail="Ungültige Sprache.")
    if len(kommentar) < 8:
        raise HTTPException(status_code=400, detail="Bitte schreibe mindestens 8 Zeichen.")
    eintrag = {
        "id": str(uuid4()),
        "eingegangen_am": datetime.now().astimezone().isoformat(),
        "name": name,
        "rating": bewertung.rating,
        "comment": kommentar,
        "language": sprache,
        "translations": {},
        "status": "pending"
    }
    try:
        with BEWERTUNGEN_DATEI.open("a", encoding="utf-8") as datei:
            datei.write(json.dumps(eintrag, ensure_ascii=False) + "\n")
    except OSError as error:
        raise HTTPException(status_code=500, detail="Bewertung konnte nicht gespeichert werden.")
    _bewertungs_email(eintrag)
    return {
        "success": True,
        "message": "Vielen Dank! Deine Bewertung wird nach Prüfung veröffentlicht."
    }


@app.get("/api/admin/bewertungen")
def admin_bewertungen(authorization: Optional[str] = Header(default=None)):
    _admin_pruefen(authorization)
    eintraege = _bewertungen_laden()
    eintraege.sort(key=lambda x: x.get("eingegangen_am", ""), reverse=True)
    return eintraege


@app.delete("/api/admin/bewertungen/{bewertung_id}")
def admin_bewertung_loeschen(
    bewertung_id: str,
    authorization: Optional[str] = Header(default=None)
):
    _admin_pruefen(authorization)
    eintraege = _bewertungen_laden()
    neue_eintraege = [
        eintrag for eintrag in eintraege
        if eintrag.get("id") != bewertung_id
    ]
    if len(neue_eintraege) == len(eintraege):
        raise HTTPException(status_code=404, detail="Bewertung nicht gefunden.")
    try:
        _bewertungen_speichern(neue_eintraege)
    except OSError:
        raise HTTPException(status_code=500, detail="Bewertung konnte nicht gelöscht werden.")
    return {"success": True, "message": "Bewertung endgültig gelöscht."}


@app.post("/api/admin/bewertungen/{bewertung_id}/{aktion}")
def admin_bewertung_aktion(
    bewertung_id: str,
    aktion: str,
    authorization: Optional[str] = Header(default=None)
):
    _admin_pruefen(authorization)
    if aktion not in {"freigeben", "ablehnen"}:
        raise HTTPException(status_code=400, detail="Ungültige Aktion.")
    eintraege = _bewertungen_laden()
    gefunden = False
    for eintrag in eintraege:
        if eintrag.get("id") == bewertung_id:
            gefunden = True
            if aktion == "freigeben":
                sprache = eintrag.get("language", "de")
                eintrag["translations"] = _bewertung_uebersetzungen(
                    eintrag["comment"], sprache
                )
                eintrag["status"] = "approved"
            else:
                eintrag["status"] = "rejected"
            break
    if not gefunden:
        raise HTTPException(status_code=404, detail="Bewertung nicht gefunden.")
    try:
        _bewertungen_speichern(eintraege)
    except OSError:
        raise HTTPException(status_code=500, detail="Änderung konnte nicht gespeichert werden.")
    return {"success": True, "status": "approved" if aktion == "freigeben" else "rejected"}
