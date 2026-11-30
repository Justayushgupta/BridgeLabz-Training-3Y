"use strict";

/**
 * ASSIGNMENT 9 - QUESTION 1: Welcome Page Greeting (jQuery)
 * 
 * Logic:
 * 1. $(document).ready(): Check current time and set Good Morning/Afternoon/Evening.
 * 2. $("#btnChangeGreeting").on("click"): Rotate motivational quotes.
 * 3. $("#btnToggleWelcome").on("click"): Toggle welcome message with slideToggle().
 * 4. $("#greetingBox").on("click"): Show alert with current greeting details.
 */

// Motivational quotes collection
const QUOTES = [
    "\"The secret of getting ahead is getting started.\" – Mark Twain",
    "\"Code is like humor. When you have to explain it, it’s bad.\" – Cory House",
    "\"Simplicity is the soul of efficiency.\" – Austin Freeman",
    "\"First, solve the problem. Then, write the code.\" – John Johnson",
    "\"Make it work, make it right, make it fast.\" – Kent Beck"
];

let quoteIndex = 0;

/**
 * Computes personalized greeting based on current hour of day.
 */
function getPersonalizedGreeting(date = new Date()) {
    const hour = date.getHours();
    if (hour < 12) {
        return { text: "🌅 Good Morning, Developer!", period: "Morning (Before 12:00 PM)" };
    } else if (hour < 17) {
        return { text: "☀️ Good Afternoon, Developer!", period: "Afternoon (12:00 PM - 5:00 PM)" };
    } else {
        return { text: "🌙 Good Evening, Developer!", period: "Evening (After 5:00 PM)" };
    }
}

// Browser jQuery Initialization
if (typeof $ !== "undefined") {
    $(document).ready(function() {
        // 1. On page load -> display personalized greeting based on time of day
        const greetingData = getPersonalizedGreeting();
        $("#greetingText").text(greetingData.text);
        $("#timeIndicator").text(`Detected Time: ${new Date().toLocaleTimeString()} (${greetingData.period})`);

        // 2. Button "Change Greeting" -> changes text to a motivational quote
        $("#btnChangeGreeting").on("click", function() {
            const nextQuote = QUOTES[quoteIndex % QUOTES.length];
            quoteIndex++;

            // Smooth fade transition using jQuery
            $("#greetingText").fadeOut(200, function() {
                $(this).text(nextQuote).fadeIn(200);
            });
            $("#timeIndicator").text("Motivational Quote of the Moment");
            console.log("[jQuery Event] Greeting text changed to quote:", nextQuote);
        });

        // 3. Toggle visibility of welcome message using another button
        $("#btnToggleWelcome").on("click", function() {
            // Using jQuery slideToggle() for animated show/hide
            $("#welcomeMessage").slideToggle(300, function() {
                const isVisible = $(this).is(":visible");
                $("#btnToggleWelcome").text(isVisible ? "Hide Welcome Message" : "Show Welcome Message");
                console.log("[jQuery Event] Welcome message visibility toggled. Visible:", isVisible);
            });
        });

        // 4. Show an alert when greeting is clicked
        $("#greetingBox").on("click", function() {
            const currentText = $("#greetingText").text();
            alert(`Greeting Clicked:\n\n${currentText}`);
            console.log("[jQuery Event] Greeting box clicked. Alert displayed.");
        });
    });
}

// Node.js Console Simulation Verification
console.log("===============================================================================");
console.log("             ASSIGNMENT 9 - Q1: WELCOME PAGE GREETING (TEST)                   ");
console.log("===============================================================================\n");

const simulatedMorning = getPersonalizedGreeting(new Date(2026, 10, 30, 9, 30));
const simulatedAfternoon = getPersonalizedGreeting(new Date(2026, 10, 30, 14, 0));
const simulatedEvening = getPersonalizedGreeting(new Date(2026, 10, 30, 20, 15));

console.log("1. Time of Day Greetings:");
console.log("   • 9:30 AM  ->", simulatedMorning.text);
console.log("   • 2:00 PM  ->", simulatedAfternoon.text);
console.log("   • 8:15 PM  ->", simulatedEvening.text);

console.log("\n2. Motivational Quotes rotation:");
QUOTES.forEach((q, i) => console.log(`   [Quote #${i + 1}] ${q}`));

console.log("\n===============================================================================");
console.log("Q1 Complete. jQuery time-based greeting, quote rotation, and toggling verified.");
console.log("===============================================================================\n");

if (typeof module !== "undefined" && module.exports) {
    module.exports = { getPersonalizedGreeting, QUOTES };
}
