
// JavaScript Learning - Day 03
// Topic: Conditional Statements

// 1. IF STATEMENT
// Executes code when the condition is true.

let age = 20;

if (age >= 18) {
    console.log("You are an adult");
}

// Output: You are an adult


// 2. IF ELSE STATEMENT

let studentAge = 16;

if (studentAge >= 18) {
    console.log("You can vote");
} else {
    console.log("You cannot vote");
}

// Output: You cannot vote


// 3. IF ELSE IF ELSE=

let marks = 75;

if (marks >= 75) {
    console.log("Grade A");
} else if (marks >= 65) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// Output: Grade A


// 4. NESTED IF

let ageToDrive = 22;
let hasLicense = true;

if (ageToDrive >= 18) {

    if (hasLicense === true) {
        console.log("You can drive");
    } else {
        console.log("You need a driving license");
    }

} else {
    console.log("You are too young to drive");
}

// Output: You can drive


// 5. SWITCH STATEMENT
let day = 3;

switch (day) {

    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid day");
}

// Output: Wednesday


// 6. TERNARY OPERATOR

let personAge = 20;

let result = personAge >= 18 ? "Adult" : "Minor";

console.log(result);

// Output: Adult


// 7. PRACTICE EXERCISES

// Exercise 1:
// Check whether a number is positive, negative or zero.

let number = 10;

if (number > 0) {
    console.log("The number is positive");
} else if (number < 0) {
    console.log("The number is negative");
} else {
    console.log("The number is zero");
}

// Exercise 2:
// Check whether a number is even or odd.

let numberToCheck = 15;

if (numberToCheck % 2 === 0) {
    console.log("The number is even");
} else {
    console.log("The number is odd");
}



// Exercise 3:
// Create a student grading system.
// 75 or above = A
// 65 or above = B
// 50 or above = C
// Below 50 = Fail.

let studentMarks = 80;

if (studentMarks >= 75) {   
    console.log("Grade A"); 
} else if (studentMarks >= 65) {
    console.log("Grade B");
} else if (studentMarks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}



// Exercise 4:
// Create a simple calculator using switch.
// Operations: +, -, *, /

let num1 = 10;
let num2 = 5;
let operator = "+";

switch (operator) {
    case "+":
        console.log(num1 + num2);
        break;
    case "-":
        console.log(num1 - num2);
        break;
    case "*":
        console.log(num1 * num2);
        break;
    case "/":
        console.log(num1 / num2);
        break;
    default:
        console.log("Invalid operator");
}


// Exercise 5:
// Check whether a person can vote.
// The person must be 18 or older.

let voterAge = 20;

if (voterAge >= 18) {
    console.log("You can vote");
} else {
    console.log("You cannot vote");
}
