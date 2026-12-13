"use strict";

// ======================================================
// PART 1: Types & Coercion
// ======================================================

function parseAmount(input) {
  // Check missing values before conversion because Number(null) is 0.
  if (input === null || input === undefined) {
    throw new Error("Amount is required.");
  }

  // Only strings and numbers are accepted as user-entered amounts.
  if (typeof input !== "string" && typeof input !== "number") {
    throw new Error("Invalid type: amount must be a string or number.");
  }

  let value = input;

  if (typeof value === "string") {
    value = value.trim();

    // Number("") returns 0, so reject an empty string before conversion.
    if (value === "") {
      throw new Error("Amount cannot be empty.");
    }
  }

  const amount = Number(value);

  if (Number.isNaN(amount)) {
    throw new Error("Invalid amount: please enter a valid number.");
  }

  if (amount <= 0) {
    throw new Error("Amount must be greater than zero.");
  }

  return amount;
}

// Test parseAmount using try/catch so one invalid input does not stop later tests.
const testInputs = ["500", " 250 ", "", "abc", null, undefined, "12.5.3"];

for (const input of testInputs) {
  try {
    const result = parseAmount(input);
    console.log(`Input: ${String(input)} ->`, result);
  } catch (error) {
    console.log(`Input: ${String(input)} -> Error: ${error.message}`);
  }
}

// The + operator concatenates when one operand is a string: "5" + 2 becomes "52".
// The - operator performs numeric conversion: "5" - 2 becomes 3.
console.log('"5" + 2 =', "5" + 2);
console.log('"5" - 2 =', "5" - 2);

// typeof null is "object" because of a historical JavaScript behavior.
console.log("typeof null =", typeof null);


// ======================================================
// PART 2: Scoping & Hoisting
// ======================================================

// const is used because the bank name should not be reassigned.
// let is used because the transaction counter changes as transactions occur.
const BANK_NAME = "JS National Bank";
let transactionCounter = 0;

transactionCounter++;
console.log("Bank:", BANK_NAME);
console.log("Transaction counter:", transactionCounter);


// HOISTING DEMO

// JavaScript creates the execution context before running statements.
// During creation, var is initialized as undefined; let stays in the TDZ
// until its declaration is evaluated, while function declarations are available.

console.log("var before declaration:", hoistedVar);
var hoistedVar = "Now initialized";

try {
  console.log(hoistedLet);
  let hoistedLet = "This line is not reached";
} catch (error) {
  console.log("let before declaration:", error.name);
}

announce();

function announce() {
  console.log("Function declaration works before its definition.");
}

try {
  notify();
} catch (error) {
  console.log("Function expression before assignment:", error.name);
}

var notify = function () {
  console.log("Function expression is now initialized.");
};

notify();


// ASYNCHRONOUS LOOP BUG

// var has one function/global-scoped binding shared by all callbacks.
// By the time callbacks run, the loop has finished and i is 3.
for (var i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log("var loop:", i);
  }, 100);
}

// let creates a fresh lexical binding for each loop iteration.
for (let i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log("let loop:", i);
  }, 100);
}
