"use strict";

/**
 * ASSIGNMENT 8 - QUESTION 4: Employee Inheritance & Runtime Polymorphism
 * 
 * Objective:
 * 1. Create base class `Employee` with properties `name`, `department` and method `work()`.
 * 2. Create derived class `Manager` that inherits from `Employee` and overrides `work()`.
 * 3. Create objects of both classes and demonstrate runtime polymorphism.
 */

console.log("===============================================================================");
console.log("          Q4: EMPLOYEE INHERITANCE & RUNTIME POLYMORPHISM                      ");
console.log("===============================================================================\n");

// Base Class
class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    /**
     * Base implementation of work method
     */
    work() {
        return `${this.name} (${this.department}) is executing core assigned tasks and operational duties.`;
    }

    getDetails() {
        return `[Employee] ${this.name} | Department: ${this.department}`;
    }
}

// Derived Class
class Manager extends Employee {
    constructor(name, department, teamSize = 5) {
        super(name, department);
        this.teamSize = teamSize;
    }

    /**
     * Overriding work() method - Polymorphic behavior
     */
    work() {
        return `${this.name} is managing a team of ${this.teamSize} engineers in the ${this.department} department, planning roadmap milestones, and conducting reviews.`;
    }

    getDetails() {
        return `[Manager]  ${this.name} | Department: ${this.department} | Team Size: ${this.teamSize}`;
    }
}

// Instantiate individual objects
const regularDev = new Employee("Ayush Gupta", "Engineering");
const qaTester = new Employee("Sneha Patel", "Quality Assurance");
const engineeringManager = new Manager("Vikram Aditya", "Engineering", 12);
const productManager = new Manager("Pooja Sharma", "Product Management", 8);

console.log(">>> EMPLOYEE ROSTER DETAILS:");
console.log("-------------------------------------------------------------------------------");
console.log(regularDev.getDetails());
console.log(qaTester.getDetails());
console.log(engineeringManager.getDetails());
console.log(productManager.getDetails());

// ============================================================================
// RUNTIME POLYMORPHISM DEMONSTRATION
// ============================================================================
console.log("\n>>> DEMONSTRATING RUNTIME POLYMORPHISM:");
console.log("-------------------------------------------------------------------------------");
console.log("A single array containing diverse Employee & Manager instances is processed uniformly.");
console.log("JavaScript dynamically resolves the correct overridden work() method at runtime:\n");

const teamRoster = [regularDev, engineeringManager, qaTester, productManager];

teamRoster.forEach((member, idx) => {
    // Polymorphic method call: member.work()
    // The exact method executed depends on the actual instance type at runtime!
    console.log(`[Staff #${idx + 1}] Role: ${member instanceof Manager ? "Manager" : "Individual Contributor"}`);
    console.log(`  -> Action: ${member.work()}\n`);
});

console.log("===============================================================================");
console.log(">>> ARCHITECTURAL EXPLANATION OF POLYMORPHISM:");
console.log("-------------------------------------------------------------------------------");
console.log("• Subtype / Runtime Polymorphism enables code to treat child instances as instances");
console.log("  of their parent class (`member instanceof Employee` is true for both).");
console.log("• When `member.work()` is called, JavaScript's prototype lookup checks `Manager.prototype`");
console.log("  first. If overridden, it executes the child method; otherwise, it walks up to `Employee.prototype`.");
console.log("===============================================================================\n");

if (typeof module !== "undefined" && module.exports) {
    module.exports = { Employee, Manager, regularDev, engineeringManager };
}
