"use strict";

/**
 * ASSIGNMENT 8 - QUESTION 6: E-Commerce Inventory System (Array Methods)
 * 
 * Objective:
 * Given an inventory array: { id, name, category, price, stock }
 * Implement 4 functions using array methods:
 * 1. getLowStockProducts() -> using filter() (threshold: stock < 10)
 * 2. sortProductsByPrice() -> using sort() (ascending / descending)
 * 3. calculateTotalInventoryValue() -> using reduce() (sum of price * stock)
 * 4. groupByCategory() -> using reduce() for dictionary grouping
 * Test using multi-category products.
 */

console.log("===============================================================================");
console.log("            Q6: E-COMMERCE INVENTORY SYSTEM (ARRAY METHODS)                    ");
console.log("===============================================================================\n");

// Multi-category product inventory
const inventory = [
    { id: 101, name: "Dell XPS 15 Laptop", category: "Electronics", price: 145000, stock: 8 },
    { id: 102, name: "Logitech MX Master 3S", category: "Accessories", price: 9500, stock: 25 },
    { id: 103, name: "Sony WH-1000XM5 Headphones", category: "Electronics", price: 29990, stock: 4 },
    { id: 104, name: "Ergonomic Office Chair", category: "Furniture", price: 18500, stock: 6 },
    { id: 105, name: "Solid Wood Standing Desk", category: "Furniture", price: 34000, stock: 12 },
    { id: 106, name: "USB-C Braided Cable 2M", category: "Accessories", price: 699, stock: 45 },
    { id: 107, name: "Apple iPad Air M2", category: "Electronics", price: 59900, stock: 5 },
    { id: 108, name: "Monitor Arm Dual Gas Spring", category: "Accessories", price: 4200, stock: 15 }
];

console.log(">>> INITIAL INVENTORY CATALOG:");
console.table(inventory);

// 1. getLowStockProducts() -> using filter() (stock < 10)
function getLowStockProducts(items, threshold = 10) {
    return items.filter(product => product.stock < threshold);
}

// 2. sortProductsByPrice() -> using sort() (ascending order, non-mutating copy)
function sortProductsByPrice(items, ascending = true) {
    return [...items].sort((a, b) => {
        return ascending ? a.price - b.price : b.price - a.price;
    });
}

// 3. calculateTotalInventoryValue() -> using reduce() (sum of price * stock)
function calculateTotalInventoryValue(items) {
    return items.reduce((totalValue, product) => {
        return totalValue + (product.price * product.stock);
    }, 0);
}

// 4. groupByCategory() -> using reduce() + object grouping
function groupByCategory(items) {
    return items.reduce((grouped, product) => {
        const cat = product.category;
        if (!grouped[cat]) {
            grouped[cat] = [];
        }
        grouped[cat].push(product);
        return grouped;
    }, {});
}

// ============================================================================
// VERIFICATION OF ALL 4 FUNCTIONS
// ============================================================================

console.log("\n>>> 1. LOW STOCK PRODUCTS (Stock < 10 via filter):");
console.log("-------------------------------------------------------------------------------");
const lowStock = getLowStockProducts(inventory, 10);
lowStock.forEach(p => {
    console.log(`[ALERT: LOW STOCK] ${p.name.padEnd(30)} | Stock: ${p.stock} units | Category: ${p.category}`);
});

console.log("\n>>> 2. PRODUCTS SORTED BY PRICE (Ascending via sort):");
console.log("-------------------------------------------------------------------------------");
const sortedByPrice = sortProductsByPrice(inventory, true);
sortedByPrice.forEach((p, idx) => {
    console.log(`  ${idx + 1}. ${p.name.padEnd(30)} : ₹${p.price.toLocaleString("en-IN")}`);
});

console.log("\n>>> 3. TOTAL INVENTORY ASSET VALUE (via reduce):");
console.log("-------------------------------------------------------------------------------");
const totalVal = calculateTotalInventoryValue(inventory);
console.log(`• Total Cumulative Warehouse Value: ₹${totalVal.toLocaleString("en-IN")}`);

console.log("\n>>> 4. PRODUCTS GROUPED BY CATEGORY (via reduce dictionary):");
console.log("-------------------------------------------------------------------------------");
const grouped = groupByCategory(inventory);
Object.keys(grouped).forEach(category => {
    console.log(`📁 Category: ${category} (${grouped[category].length} items):`);
    grouped[category].forEach(item => {
        console.log(`     - ${item.name} [₹${item.price.toLocaleString("en-IN")}, ${item.stock} in stock]`);
    });
});

console.log("\n===============================================================================");
console.log("Q6 Complete. filter, sort, reduce value calculation, and grouping verified.");
console.log("===============================================================================\n");

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        inventory,
        getLowStockProducts,
        sortProductsByPrice,
        calculateTotalInventoryValue,
        groupByCategory
    };
}
