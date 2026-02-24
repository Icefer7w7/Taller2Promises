function getAthletes() {
    return new Promise(resolve => {
        setTimeout(() => {
            const athletes = [
                { id: 1, user: "jUAn pErez",          status: "inactive", points: 45 },
                { id: 2, user: "mArIa gArCiA",        status: "active",   points: 88 },
                { id: 3, user: "cArLoS rOdrIguEz",    status: "inactive", points: 12 },
                { id: 4, user: "lUciA fErNAnDeZ",     status: "active",   points: 95 },
                { id: 5, user: "pAbLo mArTiN",        status: "inactive", points: 30 }
            ];
            resolve(athletes);
        }, 1200); 
    });
}

async function loadDashboard() {

    try {
        const athletes = await getAthletes();
        const formattedAthletes = athletes.map(athlete => {
            let level;
            if (athlete.points > 50) {
                level = "Elite";
            } else {
                level = "Amateur";
            }

            return {
                id: athlete.id,
                user: athlete.user.toUpperCase(),
                status: athlete.status,
                points: athlete.points,
                level: level
            };
        });

        const container = document.getElementById("athletes-container");

        formattedAthletes.forEach(athlete => {

            const card = document.createElement("div");
            card.classList.add("athlete-card");

            if (athlete.status === "active") {
                card.classList.add("active");
            }

            card.innerHTML = `
                <h3>${athlete.user}</h3>
                <p>Puntos: ${athlete.points}</p>
                <p>Nivel: ${athlete.level}</p>
                <p>Estado: <span class="status-text">${athlete.status}</span></p>
                <br>
                <button class="activate-button">Activar</button>
            `;

            const button = card.querySelector(".activate-button");
            const statusText = card.querySelector(".status-text");

            button.addEventListener("click", () => {
                athlete.status = "active";

                card.classList.add("active");
                statusText.textContent = "active";
            });

            container.appendChild(card);
        });

    } catch (error) {
        console.error("Hubo un error:", error);
        document.getElementById("loading-msg").textContent = "Error al cargar los atletas";
    }
}

loadDashboard();