
// =====================================
// SPEAK UP ACADEMY - JAVASCRIPT
// =====================================

const STORAGE_KEY = "speakUpAcademyProgress";

let progress = {
    completed: [],
    points: 0,
    theme: "light"
};

try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) {
        progress = { ...progress, ...saved };
    }
} catch (error) {
    console.log("Could not load saved progress.");
}

function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

// WELCOME BUTTON
function welcomeMessage() {
    alert("Welcome to Speak Up Academy! 🎓");
}

// LESSON NAVIGATION
function openLesson(number) {
    const lessons = document.querySelectorAll(".lesson");

    lessons.forEach((lesson, index) => {
        lesson.style.display = index === number ? "block" : "none";
    });

    const selected = lessons[number];

    if (!selected) {
        alert("Lesson not found!");
    }
}

// COMPLETE LESSON
function completeLesson(number) {
    if (!progress.completed.includes(number)) {
        progress.completed.push(number);
        progress.points += 10;
        saveProgress();
    }

    updateProgress();
    alert("Lesson completed! 🎉 +10 points");
}

// PROGRESS
function updateProgress() {
    const points = document.getElementById("points");
    const completed = document.getElementById("completed");

    if (points) points.textContent = progress.points;
    if (completed) completed.textContent = progress.completed.length;
}

// NIGHT AND DAY MODE
function toggleTheme() {
    progress.theme =
        progress.theme === "light" ? "dark" : "light";

    document.body.classList.toggle(
        "dark-mode",
        progress.theme === "dark"
    );

    saveProgress();
}

// RESET PROGRESS
function resetProgress() {
    if (confirm("Are you sure you want to reset your progress?")) {
        progress.completed = [];
        progress.points = 0;
        saveProgress();
        updateProgress();
        alert("Progress reset!");
    }
}

// MAKE FUNCTIONS AVAILABLE TO HTML
window.welcomeMessage = welcomeMessage;
window.openLesson = openLesson;
window.completeLesson = completeLesson;
window.toggleTheme = toggleTheme;
window.resetProgress = resetProgress;

// START WEBSITE
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.toggle(
        "dark-mode",
        progress.theme === "dark"
    );

    updateProgress();

    console.log("Speak Up Academy JavaScript loaded!");
});
