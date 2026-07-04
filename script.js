// Total Screens
const totalScreens = 7;

// Show a specific screen
function nextScreen(screenNumber) {

    // Hide all screens
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    // Show selected screen
    document.getElementById("screen" + screenNumber).classList.add("active");

    // Update Progress Text
    document.getElementById("progressText").innerHTML =
        "Step " + screenNumber + " of " + totalScreens;

    // Update Progress Bar
    const percent = (screenNumber / totalScreens) * 100;

    document.getElementById("progressFill").style.width =
        percent + "%";

    // Scroll to top whenever screen changes
    document.querySelector(".mobile").scrollTop = 0;
}

// Initialize first screen
window.onload = function () {

    nextScreen(1);

};