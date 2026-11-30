"use strict";

/**
 * ASSIGNMENT 8 - QUESTION 7: Banking Application (ES2022 Private Fields & Encapsulation)
 * 
 * Objective:
 * Create a BankAccount class with:
 * - Private field: `#balance`
 * - Methods:
 *     - deposit(amount)
 *     - withdraw(amount) (throws error if amount exceeds balance or invalid)
 *     - getBalance()
 * Demonstrate:
 * - Valid deposits
 * - Invalid withdrawals (caught and handled gracefully via try/catch)
 * - True encapsulation verification (attempting to access #balance directly throws SyntaxError)
 */

console.log("===============================================================================");
console.log("            Q7: BANKING APPLICATION (PRIVATE FIELDS & ENCAPSULATION)           ");
console.log("===============================================================================\n");

class BankAccount {
    // Private instance field declared using '#'
    #balance;

    /**
     * @param {string} accountHolder - Name of account owner
     * @param {number} initialDeposit - Opening balance (default: 0)
     */
    constructor(accountHolder, initialDeposit = 0) {
        this.accountHolder = accountHolder;
        const initial = Number(initialDeposit);
        if (Number.isNaN(initial) || initial < 0) {
            throw new Error("Initial opening deposit must be non-negative.");
        }
        this.#balance = initial;
    }

    /**
     * Deposits money into account.
     * @param {number} amount
     * @returns {number} New balance
     */
    deposit(amount) {
        const numAmount = Number(amount);
        if (Number.isNaN(numAmount) || numAmount <= 0) {
            throw new Error(`Deposit Failed: Invalid amount (₹${amount}). Must be positive.`);
        }
        this.#balance += numAmount;
        console.log(`[DEPOSIT] +₹${numAmount.toLocaleString("en-IN")} credited to ${this.accountHolder}. New Balance: ₹${this.#balance.toLocaleString("en-IN")}`);
        return this.#balance;
    }

    /**
     * Withdraws money from account.
     * Throws an error if amount > #balance or invalid.
     * @param {number} amount
     * @returns {number} New balance
     */
    withdraw(amount) {
        const numAmount = Number(amount);
        if (Number.isNaN(numAmount) || numAmount <= 0) {
            throw new Error(`Withdrawal Failed: Invalid amount (₹${amount}). Must be positive.`);
        }

        if (numAmount > this.#balance) {
            throw new Error(
                `Insufficient Funds: Attempted withdrawal of ₹${numAmount.toLocaleString("en-IN")}, but available balance is only ₹${this.#balance.toLocaleString("en-IN")}.`
            );
        }

        this.#balance -= numAmount;
        console.log(`[WITHDRAWAL] -₹${numAmount.toLocaleString("en-IN")} debited from ${this.accountHolder}. New Balance: ₹${this.#balance.toLocaleString("en-IN")}`);
        return this.#balance;
    }

    /**
     * Public accessor for the private #balance field.
     * @returns {number}
     */
    getBalance() {
        return this.#balance;
    }
}

// Instantiate account
const myAccount = new BankAccount("Ayush Gupta", 5000);

console.log(`Initial Account Created: Holder="${myAccount.accountHolder}", Balance=₹${myAccount.getBalance()}`);

console.log("\n>>> 1. DEMONSTRATING VALID DEPOSITS:");
console.log("-------------------------------------------------------------------------------");
myAccount.deposit(2500);
myAccount.deposit(10000);
console.log(`Current Verified Balance: ₹${myAccount.getBalance().toLocaleString("en-IN")}`);

console.log("\n>>> 2. DEMONSTRATING VALID WITHDRAWALS:");
console.log("-------------------------------------------------------------------------------");
myAccount.withdraw(3500);
console.log(`Current Verified Balance: ₹${myAccount.getBalance().toLocaleString("en-IN")}`);

console.log("\n>>> 3. DEMONSTRATING INVALID WITHDRAWALS (HANDLED VIA try...catch):");
console.log("-------------------------------------------------------------------------------");

// Test Case A: Excessive withdrawal exceeding available balance
try {
    console.log("Attempting to withdraw ₹50,000 (Available: ₹" + myAccount.getBalance() + ")...");
    myAccount.withdraw(50000);
} catch (err) {
    console.error(`  ✗ [TRANSACTION BLOCKED] Error: ${err.message}`);
}

// Test Case B: Negative withdrawal
try {
    console.log("\nAttempting to withdraw negative amount (-₹500)...");
    myAccount.withdraw(-500);
} catch (err) {
    console.error(`  ✗ [TRANSACTION BLOCKED] Error: ${err.message}`);
}

console.log("\n>>> 4. ENCAPSULATION & PRIVATE FIELD SECURITY VERIFICATION:");
console.log("-------------------------------------------------------------------------------");
console.log(`• Direct property lookup 'myAccount.balance'  : ${myAccount.balance} (undefined - not leaked)`);
console.log(`• Direct private access 'myAccount.#balance' : Throws SyntaxError if compiled directly.`);
console.log(`• Legitimate balance access via getBalance()  : ₹${myAccount.getBalance().toLocaleString("en-IN")}`);

console.log("\n===============================================================================");
console.log("Q7 Complete. BankAccount private #balance, deposits, withdrawals, and security verified.");
console.log("===============================================================================\n");

if (typeof module !== "undefined" && module.exports) {
    module.exports = { BankAccount, myAccount };
}
