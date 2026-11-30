"use strict";

/**
 * ASSIGNMENT 8 - QUESTION 5: Ride-Sharing Application
 * 
 * Objective:
 * 1. Create User class: name, rating
 * 2. Create Driver class inheriting from User: adds vehicleDetails
 * 3. Create Trip class: fromLocation, toLocation, distance, rider, driver
 *    - Method calculateFare() computing base fare + distance rate
 *    - Throws an error if distance is negative or not provided
 *    - Use try...catch to handle validation errors gracefully
 */

console.log("===============================================================================");
console.log("            Q5: RIDE-SHARING APPLICATION (INHERITANCE & FARE LOGIC)            ");
console.log("===============================================================================\n");

// Base Class: User
class User {
    constructor(name, rating = 5.0) {
        this.name = name;
        this.rating = Number(rating);
    }

    getProfile() {
        return `User: ${this.name} | Rating: ★ ${this.rating.toFixed(1)}`;
    }
}

// Derived Class: Driver inherits User
class Driver extends User {
    constructor(name, rating, vehicleDetails) {
        super(name, rating);
        this.vehicleDetails = vehicleDetails; // e.g. { make: 'Toyota Innova', plate: 'MH-02-AB-1234' }
    }

    getProfile() {
        return `Driver: ${this.name} (★ ${this.rating.toFixed(1)}) | Vehicle: ${this.vehicleDetails.make} [${this.vehicleDetails.plate}]`;
    }
}

// Trip Class
class Trip {
    /**
     * @param {string} fromLocation
     * @param {string} toLocation
     * @param {number} distance - Distance in kilometers
     * @param {User} rider
     * @param {Driver} driver
     */
    constructor(fromLocation, toLocation, distance, rider = null, driver = null) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
        this.rider = rider;
        this.driver = driver;
        this.baseFare = 50;      // Base pickup charge ₹50
        this.ratePerKm = 14;     // ₹14 per km
    }

    /**
     * Calculates ride fare based on distance:
     * Fare = baseFare + (distance * ratePerKm)
     * Throws an error if distance is missing, null, or negative.
     */
    calculateFare() {
        if (this.distance === undefined || this.distance === null || this.distance === "") {
            throw new Error("Invalid Trip: Distance must be provided to compute fare.");
        }

        const numericDistance = Number(this.distance);
        if (Number.isNaN(numericDistance)) {
            throw new TypeError(`Invalid Trip: Distance "${this.distance}" is not a valid number.`);
        }

        if (numericDistance < 0) {
            throw new RangeError(`Invalid Trip: Distance cannot be negative (${numericDistance} km).`);
        }

        if (numericDistance === 0) {
            return this.baseFare;
        }

        const totalFare = this.baseFare + (numericDistance * this.ratePerKm);
        return Math.round(totalFare);
    }

    getTripSummary() {
        const fare = this.calculateFare();
        return `Trip: ${this.fromLocation} -> ${this.toLocation} (${this.distance} km) | Total Fare: ₹${fare}`;
    }
}

// Setup users and driver
const rider1 = new User("Priya Sharma", 4.9);
const cabDriver = new Driver("Rajesh Kumar", 4.8, { make: "Hyundai Verna", plate: "DL-01-XY-9876" });

console.log(">>> REGISTERED PROFILES:");
console.log(rider1.getProfile());
console.log(cabDriver.getProfile());

// Test Cases with try/catch
const testTrips = [
    {
        desc: "Valid City Commute (15 km)",
        trip: new Trip("Cyber City", "Terminal 3 Airport", 15, rider1, cabDriver)
    },
    {
        desc: "Valid Long Distance (42 km)",
        trip: new Trip("Noida Sector 62", "Gurgaon Cyber Hub", 42, rider1, cabDriver)
    },
    {
        desc: "Invalid Negative Distance (-10 km)",
        trip: new Trip("Connaught Place", "India Gate", -10, rider1, cabDriver)
    },
    {
        desc: "Missing Distance (null)",
        trip: new Trip("Hauz Khas", "Saket", null, rider1, cabDriver)
    }
];

console.log("\n>>> PROCESSING TRIPS WITH FARE CALCULATION & ERROR HANDLING (try...catch):");
console.log("-------------------------------------------------------------------------------");

testTrips.forEach((tc, idx) => {
    console.log(`[TEST #${idx + 1}] ${tc.desc}:`);
    try {
        const fare = tc.trip.calculateFare();
        console.log(`  ✓ Route : ${tc.trip.fromLocation} -> ${tc.trip.toLocation}`);
        console.log(`  ✓ Distance: ${tc.trip.distance} km`);
        console.log(`  ✓ Fare Computed: ₹${fare.toLocaleString("en-IN")}`);
        console.log(`  Status: FARE CONFIRMED & DISPATCH READY\n`);
    } catch (err) {
        console.error(`  ✗ [TRIP REJECTED] ${err.name}: ${err.message}`);
        console.error(`  Action: Please re-enter a valid GPS pickup & drop location.\n`);
    }
});

console.log("===============================================================================");
console.log("Q5 Complete. User/Driver inheritance, Trip calculateFare, and error handling verified.");
console.log("===============================================================================\n");

if (typeof module !== "undefined" && module.exports) {
    module.exports = { User, Driver, Trip, rider1, cabDriver };
}
