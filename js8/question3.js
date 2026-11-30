"use strict";

/**
 * ASSIGNMENT 8 - QUESTION 3: Product Discount System (Prototypes & Abstraction)
 * 
 * Objective:
 * 1. Create a Product constructor function with properties: name, price.
 * 2. Add a prototype method applyDiscount(percent) that computes and returns the new price.
 * 3. Create 3 products and apply different discounts.
 * 4. Explain how abstraction hides internal calculation formulas and simplifies operations.
 */

console.log("===============================================================================");
console.log("            Q3: PRODUCT DISCOUNT SYSTEM (PROTOTYPES & ABSTRACTION)             ");
console.log("===============================================================================\n");

// 1. Constructor Function
function Product(name, price) {
    this.name = name;
    this.price = Number(price);
}

// 2. Prototype Method: applyDiscount(percent)
// Encapsulates / abstracts the percentage discount mathematics
Product.prototype.applyDiscount = function(percent) {
    const discountPct = Number(percent);
    if (isNaN(discountPct) || discountPct < 0 || discountPct > 100) {
        throw new Error(`Invalid discount percentage: ${percent}. Must be 0-100.`);
    }

    // Abstracted calculation logic
    const discountAmount = (this.price * discountPct) / 100;
    const discountedPrice = Math.round((this.price - discountAmount) * 100) / 100;

    // Mutate and update price, then return new price
    this.price = discountedPrice;
    return this.price;
};

// Formatted display helper on prototype
Product.prototype.getDetails = function() {
    return `${this.name.padEnd(25)} : ₹${this.price.toLocaleString("en-IN")}`;
};

// 3. Create 3 products
const product1 = new Product("MacBook Air M2", 99900);
const product2 = new Product("Sony WH-1000XM5", 29990);
const product3 = new Product("Keychron K2 V2 Keyboard", 7999);

console.log(">>> INITIAL PRODUCT PRICES:");
console.log("-------------------------------------------------------------------------------");
console.log(product1.getDetails());
console.log(product2.getDetails());
console.log(product3.getDetails());

console.log("\n>>> APPLYING DIFFERENT DISCOUNTS VIA ABSTRACTION:");
console.log("-------------------------------------------------------------------------------");
// Apply 12% on laptop
const newPrice1 = product1.applyDiscount(12);
console.log(`• Applied 12% discount on "${product1.name}" -> New Price: ₹${newPrice1.toLocaleString("en-IN")}`);

// Apply 25% on headphones
const newPrice2 = product2.applyDiscount(25);
console.log(`• Applied 25% discount on "${product2.name}" -> New Price: ₹${newPrice2.toLocaleString("en-IN")}`);

// Apply 15% on mechanical keyboard
const newPrice3 = product3.applyDiscount(15);
console.log(`• Applied 15% discount on "${product3.name}" -> New Price: ₹${newPrice3.toLocaleString("en-IN")}`);

console.log("\n>>> UPDATED PRODUCT CATALOG AFTER DISCOUNTS:");
console.log("-------------------------------------------------------------------------------");
console.log(product1.getDetails());
console.log(product2.getDetails());
console.log(product3.getDetails());

// 4. Explanation of Abstraction
console.log("\n===============================================================================");
console.log(">>> HOW ABSTRACTION SIMPLIFIES OPERATIONS:");
console.log("-------------------------------------------------------------------------------");
console.log("1. Information Hiding:");
console.log("   - The calling consumer only invokes `product.applyDiscount(15)`.");
console.log("   - The consumer does not need to know whether the discount uses percentage subtraction,");
console.log("     tax adjustments, rounding formulas, or bounds checking.");
console.log("2. Code Reusability & Single Source of Truth:");
console.log("   - If the business logic changes (e.g. adding GST or capping maximum discount),");
console.log("     only `Product.prototype.applyDiscount` is updated in one place.");
console.log("3. Memory Sharing via Prototype:");
console.log("   - Only a single copy of `applyDiscount` exists on `Product.prototype`, shared across");
console.log("     all product instances via the prototype chain.");
console.log("===============================================================================\n");

if (typeof module !== "undefined" && module.exports) {
    module.exports = { Product, product1, product2, product3 };
}
