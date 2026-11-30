"use strict";

/**
 * ASSIGNMENT 8 - QUESTION 8: Movie Ticket Booking System (Inheritance & Prototype Extension)
 * 
 * Objective:
 * 1. Create class MovieTicket with properties: movieName, seatNo, price.
 * 2. Create class OnlineTicket that inherits from MovieTicket and adds:
 *    - convenienceFee
 *    - method getTotalAmount()
 * 3. Add a method printTicket() to MovieTicket.prototype.
 * 4. Call printTicket() using OnlineTicket objects, demonstrating that prototype chain
 *    delegation resolves methods declared on parent prototypes.
 */

console.log("===============================================================================");
console.log("           Q8: MOVIE TICKET BOOKING SYSTEM (PROTOTYPE INHERITANCE)             ");
console.log("===============================================================================\n");

// Base Class
class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = Number(price);
    }
}

// Derived Class
class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee = 50) {
        super(movieName, seatNo, price);
        this.convenienceFee = Number(convenienceFee);
    }

    /**
     * Calculates total payable amount (Ticket Base Price + Online Convenience Fee)
     * @returns {number}
     */
    getTotalAmount() {
        return this.price + this.convenienceFee;
    }
}

// REQUIREMENT: Add method to MovieTicket.prototype dynamically
MovieTicket.prototype.printTicket = function() {
    const isOnline = this instanceof OnlineTicket;
    const total = isOnline ? this.getTotalAmount() : this.price;

    console.log("┌─────────────────────────────────────────────────────────────┐");
    console.log("│                  CINEMA PREMIER TICKET PASS                 │");
    console.log("├─────────────────────────────────────────────────────────────┤");
    console.log(`│ Movie       : ${this.movieName.padEnd(46)}│`);
    console.log(`│ Seat Number : ${this.seatNo.padEnd(46)}│`);
    console.log(`│ Base Price  : ₹${this.price.toFixed(2).padEnd(45)}│`);
    if (isOnline) {
        console.log(`│ Online Fee  : ₹${this.convenienceFee.toFixed(2).padEnd(45)}│`);
        console.log(`│ Total Paid  : ₹${total.toFixed(2).padEnd(45)}│`);
        console.log(`│ Channel     : Online Booking (Web Portal)                   │`);
    } else {
        console.log(`│ Total Paid  : ₹${total.toFixed(2).padEnd(45)}│`);
        console.log(`│ Channel     : Box Office Counter                            │`);
    }
    console.log("└─────────────────────────────────────────────────────────────┘");
};

// ============================================================================
// DEMONSTRATION & PROTOTYPE CHAIN RESOLUTION
// ============================================================================

// Instantiate OnlineTicket objects
const onlineTicket1 = new OnlineTicket("Inception (IMAX Re-Release)", "F-14", 450, 60);
const onlineTicket2 = new OnlineTicket("Interstellar 10th Anniversary", "E-10", 550, 75);

// Instantiate standard offline MovieTicket
const boxOfficeTicket = new MovieTicket("Oppenheimer", "D-08", 350);

console.log(">>> 1. CALLING printTicket() ON OnlineTicket INSTANCE (PROTOTYPE CHAIN):");
console.log("-------------------------------------------------------------------------------");
// OnlineTicket does NOT have printTicket directly. It delegates to MovieTicket.prototype!
onlineTicket1.printTicket();

console.log("\n>>> 2. SECOND OnlineTicket INSTANCE:");
console.log("-------------------------------------------------------------------------------");
onlineTicket2.printTicket();

console.log("\n>>> 3. CALLING printTicket() ON BASE MovieTicket INSTANCE:");
console.log("-------------------------------------------------------------------------------");
boxOfficeTicket.printTicket();

console.log("\n===============================================================================");
console.log(">>> PROTOTYPE CHAIN INSPECTION & PROOF:");
console.log("-------------------------------------------------------------------------------");
console.log(`• onlineTicket1 instanceof OnlineTicket : ${onlineTicket1 instanceof OnlineTicket}`);
console.log(`• onlineTicket1 instanceof MovieTicket  : ${onlineTicket1 instanceof MovieTicket}`);
console.log(`• onlineTicket1.hasOwnProperty('printTicket')              : ${onlineTicket1.hasOwnProperty('printTicket')} (Not on instance)`);
console.log(`• OnlineTicket.prototype.hasOwnProperty('printTicket')     : ${OnlineTicket.prototype.hasOwnProperty('printTicket')} (Not on child prototype)`);
console.log(`• MovieTicket.prototype.hasOwnProperty('printTicket')      : ${MovieTicket.prototype.hasOwnProperty('printTicket')} (Found on parent prototype!)`);
console.log(`• Resolved method reference: onlineTicket1.printTicket === MovieTicket.prototype.printTicket : ${onlineTicket1.printTicket === MovieTicket.prototype.printTicket}`);

console.log("\n===============================================================================");
console.log("Q8 Complete. MovieTicket, OnlineTicket inheritance, and prototype chain verified.");
console.log("===============================================================================\n");

if (typeof module !== "undefined" && module.exports) {
    module.exports = { MovieTicket, OnlineTicket, onlineTicket1, boxOfficeTicket };
}
