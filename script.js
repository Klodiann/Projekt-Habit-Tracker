const today = new Date();

document.querySelector(".current-date").textContent =
    today.toLocaleDateString("en-GB", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });

const hour = today.getHours();
let greeting;

if (hour < 12) {
    greeting = "Good Morning!";
} else if (hour < 18) {
    greeting = "Good Day!";
} else {
    greeting = "Good Evening!";
}

document.querySelector(".toptext h2").textContent = greeting;