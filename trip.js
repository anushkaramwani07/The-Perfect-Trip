// MULTIPLE DESTINATIONS

const destinations = document.querySelectorAll(".destination-card");

destinations.forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("selected");
    });
});


// ONE TRIP DURATION

const durations = document.querySelectorAll(".duration-option");

durations.forEach(option => {
    option.addEventListener("click", () => {

        durations.forEach(item => {
            item.classList.remove("selected");
        });

        option.classList.add("selected");
    });
});

// MULTIPLE TRAVEL VIBES

const vibes = document.querySelectorAll(".vibe-option");

vibes.forEach(option => {
    option.addEventListener("click", () => {
        option.classList.toggle("selected");
    });
});


// BUILD MY TRIP

const buildButton = document.querySelector("#build-trip");

if (buildButton) {
    buildButton.addEventListener("click", () => {

        const selectedDestinations = document.querySelectorAll(".destination-card.selected");
        const selectedDuration = document.querySelector(".duration-option.selected");
        const selectedVibes = document.querySelectorAll(".vibe-option.selected");

        if (selectedDestinations.length === 0) {
            alert("Please select at least one destination!");
            return;
        }

        if (!selectedDuration) {
            alert("Please select your trip duration!");
            return;
        }

        const trip = {
            destinations: Array.from(selectedDestinations, card => card.querySelector("h3").textContent),
            duration: selectedDuration.querySelector("h3").textContent,
            vibes: Array.from(selectedVibes, vibe => vibe.querySelector("h3").textContent)
        };

        localStorage.setItem("myTrip", JSON.stringify(trip));

        window.location.href = "my-trip.html";
    });
}

// DISPLAY SAVED TRIP

const tripSummary = document.querySelector("#trip-summary");

if (tripSummary) {
    const trip = JSON.parse(localStorage.getItem("myTrip"));

    if (trip) {
        tripSummary.innerHTML = `
            <h2>Your destinations</h2>
            <p>${trip.destinations.join(", ")}</p>

            <h2>Trip duration</h2>
            <p>${trip.duration}</p>

            <h2>Your travel vibes</h2>
            <p>${trip.vibes.length ? trip.vibes.join(", ") : "Surprise me!"}</p>
        `;
    } else {
        tripSummary.innerHTML = "<p>No trip found. Please plan your getaway first!</p>";
    }
}


// PERSONALIZED ITINERARY DATA

const activities = {
    "Coeur d'Alene": {
        "Adventure": ["Explore Tubbs Hill", "Enjoy activities on Lake Coeur d'Alene"],
        "Relaxation": ["Take a relaxing walk along the waterfront"],
        "Food & Dining": ["Explore downtown restaurants and cafes"],
        "Shopping & Exploring": ["Browse the shops in downtown Coeur d'Alene"]
    },

    "Spokane": {
        "Adventure": ["Explore Riverfront Park"],
        "Relaxation": ["Walk through Manito Park"],
        "Food & Dining": ["Explore downtown restaurants and cafes"],
        "Shopping & Exploring": ["Visit River Park Square"]
    },

    "Moscow": {
        "Adventure": ["Explore Moscow Mountain"],
        "Relaxation": ["Walk through the University of Idaho Arboretum"],
        "Food & Dining": ["Explore downtown cafes and restaurants"],
        "Shopping & Exploring": ["Browse downtown Moscow shops"]
    },

    "Palouse Falls": {
        "Adventure": ["Visit the Palouse Falls viewpoints and trails"],
        "Relaxation": ["Enjoy the scenic views of the falls"],
        "Food & Dining": ["Plan a picnic and bring your own food"],
        "Shopping & Exploring": ["Explore the surrounding Palouse landscape"]
    },

    "Seattle": {
        "Adventure": ["Explore Discovery Park"],
        "Relaxation": ["Enjoy the waterfront scenery"],
        "Food & Dining": ["Explore the food options at Pike Place Market"],
        "Shopping & Exploring": ["Browse Pike Place Market and downtown shops"]
    }
};

// DISPLAY PERSONALIZED ITINERARY

const savedTrip = JSON.parse(localStorage.getItem("myTrip"));

if (savedTrip && document.querySelector("#itinerary")) {

    const itinerary = document.querySelector("#itinerary");

    savedTrip.destinations.forEach(destination => {

        const section = document.createElement("div");
        section.innerHTML = `<h3>${destination}</h3>`;

        savedTrip.vibes.forEach(vibe => {

            const heading = document.createElement("h4");
            heading.textContent = vibe;
            section.appendChild(heading);

            const list = document.createElement("ul");

            activities[destination][vibe].forEach(activity => {
                const item = document.createElement("li");
                item.textContent = activity;
                list.appendChild(item);
            });

            section.appendChild(list);
        });

        itinerary.appendChild(section);
    });
}