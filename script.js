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

const heading = document.getElementById("greeting");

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
function renderWeeklyChart(habits) {
    let html = "";

    for (let i = 6; i >= 0; i--) {
        let date = new Date();
        date.setDate(date.getDate() - i);

        let day = date.toLocaleDateString("en-GB", {
            weekday: "short"
        });

        let dateKey = date.toLocaleDateString("sv-SE");
        let count = 0;

        for (let habit of habits) {
            if (habit.done.includes(dateKey)) {
                count++;
            }
        }

        let height = 0;

        if (habits.length > 0) {
            height = count / habits.length * 100;
        }

        html += `
            <div class="bar-column">
                <span>${count}</span>

                <div class="bar-track">
                    <div class="bar-fill" style="height: ${height}%"></div>
                </div>

                <span>${day}</span>
            </div>
        `;
    }

    document.getElementById("analyticsChart").innerHTML = html;
}
function renderCategories(habits) {
    let categories = ["Personal", "Health", "Fitness",
                      "Study", "Work", "Mindfulness"];

    let html = "";

    for (let category of categories) {
        let count = 0;

        for (let habit of habits) {
            if (habit.category === category) {
                count++;
            }
        }

        if (count > 0) {
            html += `
                <div class="category-item">
                    <span>${category}</span>
                    <strong>${count}</strong>
                </div>
            `;
        }
    }

    if (html === "") {
        html = "<p>Add habits to see your categories.</p>";
    }

    document.getElementById("categoryBreakdown").innerHTML = html;
}
renderAnalytics();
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

const mobileMenu = document.getElementById("mobileMenu");
const sidebar = document.getElementById("sidebar");

if (mobileMenu && sidebar) {
    mobileMenu.addEventListener("click", function() {
        sidebar.classList.toggle("open");
    });
}

const tema = document.getElementById("themeToggle");

if (localStorage.getItem("tema") === "erret") {
    document.body.classList.add("erret");
}

if (tema) {

    if (document.body.classList.contains("erret")) {
        tema.textContent = "☀";
    }

    tema.addEventListener("click", function() {
        document.body.classList.toggle("erret");

        if (document.body.classList.contains("erret")) {
            tema.textContent = "☀";
            localStorage.setItem("tema", "erret");
        } else {
            tema.textContent = "☾";
            localStorage.setItem("tema", "normal");
        }
    });
}
const displayName = document.getElementById("displayName");
const saveName = document.getElementById("saveName");

function updateProfile() {
    let name = localStorage.getItem("displayName");

    if (name) {
        let avatars = document.querySelectorAll(".avatar");

        for (let avatar of avatars) {
            avatar.textContent = name[0].toUpperCase();
        }

        let profile = document.querySelector(".profile strong");

        if (profile) {
            profile.textContent = name;
        }

        if (displayName) {
            displayName.value = name;
        }
    }
}

if (saveName && displayName) {
    saveName.addEventListener("click", function() {

        let name = displayName.value.trim();
        let regex = /^[A-Za-zËëÇç ]{2,30}$/;

        if (regex.test(name)) {
            localStorage.setItem("displayName", name);
            updateProfile();

            document.getElementById("saveMessage").textContent =
                "Name saved successfully!";
                document.getElementById("saveMessage").style.color = "green";
        } else {
            document.getElementById("saveMessage").textContent =
                "Please enter a valid name!";
                document.getElementById("saveMessage").style.color = "red";
        }
    });
}
updateProfile();
const settingsDarkMode = document.getElementById("settingsDarkMode");

if (settingsDarkMode) {

    settingsDarkMode.checked =
        document.body.classList.contains("erret");

    settingsDarkMode.addEventListener("change", function() {
        document.getElementById("themeToggle").click();
    });

    document.getElementById("themeToggle").addEventListener("click", function() {
        settingsDarkMode.checked =
            document.body.classList.contains("erret");
    });
}
const textSize = document.getElementById("textSize");

function changeTextSize(size) {
    const texts = document.querySelectorAll("p, nav a");

    for (let text of texts) {
        text.style.fontSize = size;
    }
}

const savedSize = localStorage.getItem("textSize");

if (savedSize) {
    changeTextSize(savedSize);
}

if (textSize) {
    if (savedSize) {
        textSize.value = savedSize;
    }

    textSize.addEventListener("change", function() {
        changeTextSize(textSize.value);

        localStorage.setItem("textSize", textSize.value);
    });
}

const signinForm = document.getElementById("signinForm");

if (signinForm) {
    signinForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email");
        const password = document.getElementById("password");
        const error = document.getElementById("error");

        if (!email.value || !email.checkValidity()) {
            error.textContent = "Shkruaj një email të vlefshëm.";
        } else if (!password.value) {
            error.textContent = "Shkruaj fjalëkalimin.";
        } else {
            window.location.href = "index.html";
        }
    });
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email");
        const password = document.getElementById("password").value;
        const confirmation = document.getElementById("confirm").value;
        const error = document.getElementById("error");

        if (!/^[A-Za-zËëÇç ]{2,30}$/.test(name)) {
            error.textContent = "Emri duhet të ketë 2 deri në 30 shkronja.";
        } else if (!email.value || !email.checkValidity()) {
            error.textContent = "Shkruaj një email të vlefshëm.";
        } else if (password.length < 8) {
            error.textContent = "Fjalëkalimi duhet të ketë së paku 8 karaktere.";
        } else if (password !== confirmation) {
            error.textContent = "Fjalëkalimet nuk përputhen.";
        } else {
            localStorage.setItem("displayName", name);
            window.location.href = "index.html";
        }
    });
}
