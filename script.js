// URL till backend API
const API_URL = "http://localhost:3000/api/work";

// Hämtar alla arbetserfarenheter från API
async function getWork() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();

        const list = document.getElementById("list");

        if (!list) return;

        // Tömmer listan innan ny data fylls på 
        list.innerHTML = "";

        // Loopar igenom all data och skriver ut varje post
        data.forEach(item => {
            list.innerHTML += `
        <div class="card">
          <h3>${item.company}</h3>
          <p><strong>Arbetstitel:</strong> ${item.title}</p>
          <p><strong>Plats:</strong> ${item.location}</p>
          <p><strong>År:</strong> ${item.startYear} - ${item.endYear}</p>

          <!-- Knapp för att radera en post -->
          <button onclick="deleteWork('${item._id}')">Delete</button>
        </div>
      `;
        });

    } catch (err) {
        console.log("Error fetching data:", err);
    }
}

// Tar bort en post via API
async function deleteWork(id) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        // Uppdaterar listan efter radering
        getWork();

    } catch (err) {
        console.log("Error deleting:", err);
    }
}

// Hämtar formuläret och lägger till event listener för submit
const form = document.getElementById("form");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault(); // Förhindrar sidomladdning

        // Hämtar värden från inputfält på add.html
        const company = document.getElementById("company").value;
        const title = document.getElementById("title").value;
        const location = document.getElementById("location").value;
        const startYear = document.getElementById("startYear").value;
        const endYear = document.getElementById("endYear").value;

        const msg = document.getElementById("msg");

        // Validering som försökrar att alla fält måste vara ifyllda för att en post ska läggas till
        if (!company || !title || !location || !startYear || !endYear) {
            msg.textContent = "Alla fält måste fyllas i";
            msg.style.color = "red";
            return;
        }

        // Kontroll att år är siffror
        if (isNaN(startYear) || isNaN(endYear)) {
            msg.textContent = "År måste vara nummer";
            msg.style.color = "red";
            return;
        }

        try {
            // Skickar data till API
            await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    company,
                    title,
                    location,
                    startYear,
                    endYear
                })
            });

            // Visar bekräftelse
            msg.textContent = "Tillagd!";
            msg.style.color = "green";

            // Tömmer formuläret
            form.reset();

        } catch (err) {
            console.log("Error posting:", err);
        }
    });
}

// Kör funktionen direkt och matas in på index.html så att data hämtas när sidan laddas
getWork();