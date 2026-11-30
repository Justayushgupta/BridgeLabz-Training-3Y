"use strict";

/**
 * ASSIGNMENT 8 - QUESTION 9: Fitness App Analytics
 * 
 * Objective:
 * Given user workout data:
 * [
 *   { user: "A", steps: 8000, calories: 300 },
 *   { user: "B", steps: 12000, calories: 500 },
 *   { user: "C", steps: 4000, calories: 200 }
 * ]
 * 
 * Create a FitnessAnalytics class with methods:
 * 1. getActiveUsers() -> users with steps > 7000 using filter()
 * 2. getAverageCalories() -> using reduce()
 * 3. getUserSummary() -> using map() to format as readable messages
 * 4. Throws an error if dataset is empty
 * Execute all methods for the above data.
 */

console.log("===============================================================================");
console.log("             Q9: FITNESS APP ANALYTICS (filter, reduce, map)                   ");
console.log("===============================================================================\n");

// Given workout data
const workoutData = [
    { user: "A", steps: 8000, calories: 300 },
    { user: "B", steps: 12000, calories: 500 },
    { user: "C", steps: 4000, calories: 200 }
];

class FitnessAnalytics {
    /**
     * @param {Array<Object>} dataset - List of user workout records
     */
    constructor(dataset = []) {
        this.dataset = dataset;
    }

    /**
     * Helper to validate that dataset is non-empty.
     * Throws an error if dataset is empty.
     */
    #validateDataset() {
        if (!Array.isArray(this.dataset) || this.dataset.length === 0) {
            throw new Error("Dataset is empty. Cannot compute analytics on zero records.");
        }
    }

    /**
     * Filters for active users having steps > 7000 using filter().
     * @param {number} threshold - Step threshold (default: 7000)
     * @returns {Array<Object>}
     */
    getActiveUsers(threshold = 7000) {
        this.#validateDataset();
        return this.dataset.filter(record => record.steps > threshold);
    }

    /**
     * Calculates the average calories burned across all users using reduce().
     * @returns {number} Average calories (rounded to 2 decimal places)
     */
    getAverageCalories() {
        this.#validateDataset();
        const totalCalories = this.dataset.reduce((sum, record) => {
            return sum + Number(record.calories);
        }, 0);

        return Math.round((totalCalories / this.dataset.length) * 100) / 100;
    }

    /**
     * Generates a descriptive message summary for each user using map().
     * @returns {Array<string>} Formatted summary strings
     */
    getUserSummary() {
        this.#validateDataset();
        return this.dataset.map(record => {
            const status = record.steps > 7000 ? "Active Goal Achieved" : "Goal Incomplete";
            return `User ${record.user}: Logged ${record.steps.toLocaleString()} steps and burned ${record.calories} kcal [${status}]`;
        });
    }
}

// ============================================================================
// EXECUTION & METHOD INVOCATION
// ============================================================================

console.log(">>> INPUT WORKOUT DATASET:");
console.table(workoutData);

const analytics = new FitnessAnalytics(workoutData);

// 1. getActiveUsers()
console.log("\n>>> 1. ACTIVE USERS (STEPS > 7000 via filter):");
console.log("-------------------------------------------------------------------------------");
const activeUsers = analytics.getActiveUsers(7000);
activeUsers.forEach(u => {
    console.log(`• User ${u.user} : ${u.steps.toLocaleString()} steps (Burned ${u.calories} kcal)`);
});

// 2. getAverageCalories()
console.log("\n>>> 2. AVERAGE CALORIES BURNED (via reduce):");
console.log("-------------------------------------------------------------------------------");
const avgCalories = analytics.getAverageCalories();
console.log(`• Average Calories Burned Across Group: ${avgCalories} kcal`);

// 3. getUserSummary()
console.log("\n>>> 3. USER SUMMARY MESSAGES (via map):");
console.log("-------------------------------------------------------------------------------");
const summaries = analytics.getUserSummary();
summaries.forEach((msg, idx) => {
    console.log(`  [${idx + 1}] ${msg}`);
});

// 4. Test error handling when dataset is empty
console.log("\n>>> 4. TESTING EMPTY DATASET ERROR HANDLING:");
console.log("-------------------------------------------------------------------------------");
const emptyAnalytics = new FitnessAnalytics([]);
try {
    emptyAnalytics.getActiveUsers();
} catch (err) {
    console.log(`[CAUGHT EXPECTED ERROR] ${err.name}: ${err.message}`);
}

try {
    emptyAnalytics.getAverageCalories();
} catch (err) {
    console.log(`[CAUGHT EXPECTED ERROR] ${err.name}: ${err.message}`);
}

console.log("\n===============================================================================");
console.log("Q9 Complete. FitnessAnalytics class, filter(), reduce(), and map() methods verified.");
console.log("===============================================================================\n");

if (typeof module !== "undefined" && module.exports) {
    module.exports = { FitnessAnalytics, workoutData };
}
