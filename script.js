const today = new Date();

const currentDate = document.querySelector(".current-date");

if (currentDate) {
    currentDate.textContent = today.toLocaleDateString("en-GB", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });
}

const hour = today.getHours();
let greeting;

if (hour < 12) {
    greeting = "Good Morning!";
} else if (hour < 18) {
    greeting = "Good Day!";
} else {
    greeting = "Good Evening!";
}

const heading = document.querySelector(".toptext h2");

if (heading) {
    heading.textContent = greeting;
}

function renderAnalytics() {

    if (!document.getElementById("totalCompletions")) {
        return;
    }

    let habits = [];
    let saved = JSON.parse(localStorage.getItem("habitflow-data-v1"));

    if (saved) {
        habits = saved.habits;
    }

    let total = 0;
    let completed = 0;
    let bestStreak = 0;

    let today = new Date().toLocaleDateString("sv-SE");

    for (let habit of habits) {

        total += habit.done.length;

        if (habit.done.includes(today)) {
            completed++;
        }

        let dates = habit.done.slice().sort();
        let streak = 0;

        for (let i = 0; i < dates.length; i++) {

            if (i > 0 &&
                new Date(dates[i]) - new Date(dates[i - 1]) === 86400000) {
                streak++;
            } else {
                streak = 1;
            }

            if (streak > bestStreak) {
                bestStreak = streak;
            }
        }
    }

    let rate = 0;

    if (habits.length > 0) {
        rate = Math.round(completed / habits.length * 100);
    }

    document.getElementById("totalCompletions").textContent = total;

    document.getElementById("bestStreak").innerHTML =
        bestStreak + " <small>days</small>";

    document.getElementById("todayRate").innerHTML =
        rate + "<small>%</small>";

    renderWeeklyChart(habits);
    renderCategories(habits);
}

const cards = document.querySelectorAll(".inspiration-card");

const messages = [
    [
        "Make your habits easy enough that you can do them even on your busiest days.",
        "Start with five minutes a day.",
        "Small steps lead to big changes."
    ],
    [
        "You don't need to plan a perfect year. Just make one good choice today.",
        "Focus on what you can do today.",
        "Every day is a new opportunity."
    ],
    [
        "Every check mark is proof that you're showing up for yourself.",
        "Be proud of your progress.",
        "Progress is better than perfection."
    ]
];

for (let i = 0; i < cards.length; i++) {
    let index = 0;

    cards[i].addEventListener("click", function() {
        index++;

        if (index === messages[i].length) {
            index = 0;
        }

        cards[i].querySelector("p").textContent = messages[i][index];
    });
}