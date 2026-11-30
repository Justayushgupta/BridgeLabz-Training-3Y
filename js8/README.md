# JavaScript Assignment 8: Functional Array Methods, OOP, and Modern ES Features

This directory contains complete, verified solutions for **Assignment 8** of the BridgeLabz Training program, covering functional programming techniques (`map`, `filter`, `reduce`), object-oriented programming (classes, inheritance, runtime polymorphism, abstraction), ES2022 private class fields (`#balance`), and prototype chain extension.

---

## 📁 Folder Structure

```
js8/
├── index.html         # Interactive runner dashboard with embedded terminal console
├── question1.js       # Q1: Student Result Processing (reduce + Classes)
├── question2.js       # Q2: Online Food Ordering (map + Error Handling)
├── question3.js       # Q3: Product Discount System (Prototypes & Abstraction)
├── question4.js       # Q4: Employee Inheritance & Runtime Polymorphism
├── question5.js       # Q5: Ride-Sharing Application (Fare Calculation & Error Handling)
├── question6.js       # Q6: E-Commerce Inventory System (Array Methods)
├── question7.js       # Q7: Banking Application (Private Fields & Encapsulation)
├── question8.js       # Q8: Movie Ticket Booking System (Prototype Chain)
├── question9.js       # Q9: Fitness App Analytics (filter, reduce, map)
└── README.md          # Assignment documentation
```

---

## 🚀 Execution Instructions

### Run via Node.js
```bash
node js8/question1.js
node js8/question2.js
node js8/question3.js
node js8/question4.js
node js8/question5.js
node js8/question6.js
node js8/question7.js
node js8/question8.js
node js8/question9.js
```

### Run via Interactive Browser Dashboard
Open `js8/index.html` in your browser and click **"▶ Run All 9 Questions"** or select individual questions.

---

## 📝 Problem Summary & Solution Architecture

| Problem | Key Concepts | Implementation Details |
| :--- | :--- | :--- |
| **Q1: Student Result Processing** | Classes, `reduce()`, Grading | `Student` class calculating average marks via `reduce()` and determining letter grades (A: &ge;90, B: &ge;75, C: &ge;50, F: &lt;50) across 3 test students. |
| **Q2: Online Food Ordering** | `map()`, `reduce()`, `try...catch` | `calculateBill()` maps menu items to prices, reduces prices to grand total, and throws specific errors for unlisted items handled with `try...catch`. |
| **Q3: Product Discount System** | Constructor Functions, Abstraction | `Product` constructor with prototype method `applyDiscount(percent)`. Demonstrates how abstraction encapsulates discount algorithms from the caller. |
| **Q4: Employee Inheritance** | OOP, Inheritance, Polymorphism | `Employee` base class and `Manager` child class overriding `work()`. Demonstrates runtime subtype polymorphism across an array of mixed instances. |
| **Q5: Ride-Sharing Application** | Inheritance, Validation, Error Handling | `User` &rarr; `Driver` inheritance and `Trip` class. `calculateFare()` computes base + distance rates; validates non-negative distance with `try/catch`. |
| **Q6: E-Commerce Inventory** | `filter()`, `sort()`, `reduce()`, Grouping | Inventory management functions: `getLowStockProducts()` (filter), `sortProductsByPrice()` (sort), `calculateTotalInventoryValue()` (reduce), and `groupByCategory()` (reduce grouping). |
| **Q7: Banking Application** | ES2022 Private Fields (`#balance`) | True data encapsulation using `#balance`. Methods `deposit()`, `withdraw()` (throwing on insufficient funds), and `getBalance()`. |
| **Q8: Movie Ticket Booking** | Inheritance, Prototype Delegation | `MovieTicket` and `OnlineTicket` classes. Dynamically defines `printTicket()` on `MovieTicket.prototype` and resolves it via prototype chain on `OnlineTicket` objects. |
| **Q9: Fitness App Analytics** | Array Transformation & Aggregation | `FitnessAnalytics` class implementing `getActiveUsers()` (filter &gt;7000 steps), `getAverageCalories()` (reduce), and `getUserSummary()` (map). |

---

## 🛠️ Verification
All 9 questions have been tested with Node.js v24.14.0 and browser runtimes.
