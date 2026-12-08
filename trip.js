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

    alert("Your trip preferences have been saved!");
});