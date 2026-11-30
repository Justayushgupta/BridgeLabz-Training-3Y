"use strict";

/**
 * ASSIGNMENT 8 - QUESTION 2: Online Food Ordering (map + Error Handling)
 * 
 * Objective:
 * Given a menu dictionary of items and prices:
 * Implement calculateBill(orderItems) that:
 * 1. Uses map() to resolve and get the price list.
 * 2. Uses reduce() to calculate the total bill.
 * 3. Throws an error if an invalid / unlisted item is ordered.
 * 4. Uses try...catch to present meaningful messages for success and error cases.
 */

console.log("===============================================================================");
console.log("            Q2: ONLINE FOOD ORDERING (map + reduce + try-catch)                ");
console.log("===============================================================================\n");

// Menu items repository with prices in INR
const MENU = {
    "Margherita Pizza": 299,
    "Farmhouse Pizza": 449,
    "Garlic Bread": 149,
    "Stuffed Garlic Bread": 199,
    "Chocolate Lava Cake": 109,
    "Cold Coffee": 129,
    "Mineral Water": 40
};

console.log(">>> RESTAURANT MENU CATALOG:");
console.table(MENU);

/**
 * Calculates the total bill for a given list of order items.
 * 
 * @param {Array<string>} orderItems - List of item names ordered
 * @returns {{ items: Array<string>, prices: Array<number>, total: number }}
 */
function calculateBill(orderItems) {
    if (!Array.isArray(orderItems) || orderItems.length === 0) {
        throw new Error("Order is empty. Please select at least one item.");
    }

    // 1. Use map() to extract the price for each item, validating item existence
    const priceList = orderItems.map((item, index) => {
        const itemKey = Object.keys(MENU).find(
            k => k.toLowerCase() === String(item).toLowerCase().trim()
        );

        if (!itemKey) {
            // 3. Throws an error if an invalid item is ordered
            throw new Error(`Item "${item}" (Order #${index + 1}) is not on the menu!`);
        }

        return MENU[itemKey];
    });

    // 2. Use reduce() to compute total bill
    const grandTotal = priceList.reduce((sum, price) => sum + price, 0);

    return {
        items: orderItems,
        prices: priceList,
        total: grandTotal
    };
}

// 4. Test Orders with try...catch wrapper
const testOrders = [
    {
        label: "Valid Dine-In Order",
        items: ["Margherita Pizza", "Garlic Bread", "Cold Coffee"]
    },
    {
        label: "Invalid Order (contains Sushi - not on menu)",
        items: ["Farmhouse Pizza", "Dragon Roll Sushi", "Chocolate Lava Cake"]
    },
    {
        label: "Valid Party Combo Order",
        items: ["Farmhouse Pizza", "Stuffed Garlic Bread", "Chocolate Lava Cake", "Mineral Water"]
    },
    {
        label: "Empty Order (edge case)",
        items: []
    }
];

console.log("\n>>> PROCESSING ORDERS WITH ERROR HANDLING (try...catch):");
console.log("-------------------------------------------------------------------------------");

testOrders.forEach((order, idx) => {
    console.log(`[ORDER #${idx + 1}] ${order.label}:`);
    console.log(`  Items requested: ${JSON.stringify(order.items)}`);

    try {
        const bill = calculateBill(order.items);
        console.log(`  ✓ Item Prices (via map)  : [${bill.prices.map(p => "₹" + p).join(", ")}]`);
        console.log(`  ✓ Grand Total (via reduce) : ₹${bill.total.toLocaleString("en-IN")}`);
        console.log(`  Status: ORDER PLACED SUCCESSFULLY\n`);
    } catch (error) {
        console.error(`  ✗ [ORDER FAILED] Error: ${error.message}`);
        console.error(`  Action: Please revise selection from the valid menu.\n`);
    }
});

console.log("===============================================================================");
console.log("Q2 Complete. map() price extraction, reduce() summing, and error handling verified.");
console.log("===============================================================================\n");

if (typeof module !== "undefined" && module.exports) {
    module.exports = { MENU, calculateBill };
}
