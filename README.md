# Laboration 3 - NoSQL-databaser

Detta repository innehåller en frontend-webbapplikation byggd med HTML, CSS och JavaScript. Applikationen konsumerar ett REST API som är byggt med Node.js, Express och MongoDB via Fetch API.

---

## Funktion

Webbplatsen låter användaren:

- Visa alla arbetserfarenheter (GET)
- Lägga till nya arbetserfarenheter (POST)
- Ta bort arbetserfarenheter (DELETE)

Data hämtas från ett separat REST API genom backend-delen.

---

## Sidor

Applikationen består av tre sidor:

- **index.html** – visar alla arbetserfarenheter i kort-format
- **add.html** – funktionellt formulär för att lägga till ny arbetserfarenhet
- **about.html** – information om projektet och databasen

---

## Validering

All data valideras i JavaScript innan den skickas till APIet:

- Alla fält måste vara ifyllda
- Årtal måste vara numeriska
- Felmeddelanden visas direkt i UI

---

## Tekniker

- HTML
- CSS
- JavaScript
- Fetch API

---

## Koppling till backend

Frontend kommunicerar med följande API:

http://localhost:3000/api/work

---

## Reflektion

Projektet har gett mig förståelse för hur en REST API-lösning kan kopplas ihop med en separat frontend. MongoDB används som flexibel NoSQL-databas där dokument kan ha dynamisk struktur. Fetch API används för att kommunicera mellan frontend och backend.

---
