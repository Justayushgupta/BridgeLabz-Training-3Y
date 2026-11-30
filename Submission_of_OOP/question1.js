"use strict";

/**
 * ASSIGNMENT 8 - QUESTION 1: Student Result Processing (reduce + Classes)
 * 
 * Objective:
 * Create a Student class with properties `name` and `marks[]`.
 * Implement:
 * - calculateAverage() using reduce()
 * - getGrade() returning A/B/C/F based on average marks
 * Test the class with 3 students.
 */

console.log("===============================================================================");
console.log("             Q1: STUDENT RESULT PROCESSING (reduce + Classes)                  ");
console.log("===============================================================================\n");

class Student {
    /**
     * @param {string} name - Student name
     * @param {Array<number>} marks - Array of marks
     */
    constructor(name, marks = []) {
        this.name = name;
        this.marks = marks.map(Number);
    }

    /**
     * Computes the average marks using Array.prototype.reduce().
     * @returns {number} Average marks (rounded to 2 decimal places)
     */
    calculateAverage() {
        if (!this.marks || this.marks.length === 0) {
            return 0;
        }

        const totalSum = this.marks.reduce((accumulator, mark) => {
            return accumulator + mark;
        }, 0);

        return Math.round((totalSum / this.marks.length) * 100) / 100;
    }

    /**
     * Returns grade based on average:
     * - Average >= 90: Grade A
     * - Average >= 75: Grade B
     * - Average >= 50: Grade C
     * - Below 50     : Grade F
     * @returns {string} Grade (A/B/C/F)
     */
    getGrade() {
        const average = this.calculateAverage();
        if (average >= 90) return "A";
        if (average >= 75) return "B";
        if (average >= 50) return "C";
        return "F";
    }

    /**
     * Formatted student report card.
     */
    displayReport() {
        const avg = this.calculateAverage();
        const grade = this.getGrade();
        console.log(`Student: ${this.name.padEnd(16)} | Marks: [${this.marks.join(", ")}] | Avg: ${avg} | Grade: ${grade}`);
    }
}

// Test with 3 students
const students = [
    new Student("Aarav Sharma", [95, 92, 88, 96, 90]), // High performer -> Grade A
    new Student("Ananya Roy", [82, 76, 78, 80, 74]),    // Good performer -> Grade B
    new Student("Rohan Verma", [55, 60, 48, 52, 58])    // Passing -> Grade C
];

console.log(">>> STUDENT REPORT CARDS (CALCULATING AVERAGE VIA REDUCE):");
console.log("-------------------------------------------------------------------------------");
students.forEach(student => student.displayReport());

console.log("\n===============================================================================");
console.log("Q1 Complete. Student class, calculateAverage() via reduce, and grading verified.");
console.log("===============================================================================\n");

if (typeof module !== "undefined" && module.exports) {
    module.exports = { Student, students };
}
