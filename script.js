// Subtask 2.1: Declare Variables
var oldSchool = "This is var";
let flexible = "This is let";
const phi = 3.14;

// Subtask 2.2: Display Variable Values
console.log("--- Step 2: Implement Variables ---");
console.log(oldSchool);
console.log(flexible);
console.log(phi);

// Subtask 3.1: Use Different Data Types
let age = 25;                          // Number
let userName = "Budi";                 // String
let isHappy = true;                    // Boolean
let hobbies = ["Coding", "Reading"];   // Array
let userProfile = { id: 1, role: "Admin" }; // Object

// Subtask 3.2: Check Data Types using typeof
console.log("\n--- Step 3: Data Types ---");
console.log("Type of age:", typeof age);
console.log("Type of userName:", typeof userName);
console.log("Type of isHappy:", typeof isHappy);
console.log("Type of hobbies:", typeof hobbies);
console.log("Type of userProfile:", typeof userProfile);

// Subtask 4.1: Arithmetic Operators
let a = 10;
let b = 5;

console.log("\n--- Step 4.1: Arithmetic ---");
console.log("Addition (10 + 5):", a + b);
console.log("Subtraction (10 - 5):", a - b);
console.log("Multiplication (10 * 5):", a * b);
console.log("Division (10 / 5):", a / b);

// Subtask 4.2: Comparison and Logical Operators
console.log("\n--- Step 4.2: Comparison & Logical ---");

// Comparison
let isGreater = a > b; // true
console.log("Is 10 > 5?:", isGreater);

// Logical (&&, ||)
let checkLogical = (a > 5) && (b < 10); // true AND true = true
console.log("Logical AND (10 > 5 && 5 < 10):", checkLogical);

let isWeekend = true;
let isHoliday = false;
console.log("Is it a break time (Weekend OR Holiday)?", isWeekend || isHoliday); // true OR false = true