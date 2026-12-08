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