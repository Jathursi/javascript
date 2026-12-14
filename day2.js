
// Student Practice - Day 02
// Topic: JavaScript Operators

// 1. Arithmetic Operators

let firstNumber = 20;
let secondNumber = 6;

console.log("Addition:", firstNumber + secondNumber);
console.log("Subtraction:", firstNumber - secondNumber);
console.log("Multiplication:", firstNumber * secondNumber);
console.log("Division:", firstNumber / secondNumber);
console.log("Remainder:", firstNumber % secondNumber);
console.log("Power:", firstNumber ** 2);

// 2. Assignment Operators

let score = 10;

score += 5;
console.log("After adding 5:", score);

score -= 3;
console.log("After subtracting 3:", score);

score *= 2;
console.log("After multiplying by 2:", score);

// 3. Comparison Operators

let myAge = 20;

console.log(myAge === 20);
console.log(myAge !== 20);
console.log(myAge > 18);
console.log(myAge < 18);
console.log(myAge >= 20);

// Difference between == and ===

console.log("5" == 5);   // true
console.log("5" === 5);  // false

// 4. Logical Operators

let hasCompletedLessons = true;
let hasPassedQuiz = false;

console.log(
    "Ready for next level:",
    hasCompletedLessons && hasPassedQuiz
);

console.log(
    "Can practise today:",
    hasCompletedLessons || hasPassedQuiz
);

console.log("Not passed quiz:", !hasPassedQuiz);

// 5. Increment and Decrement

let attempts = 1;

attempts++;
console.log("After increment:", attempts);

attempts--;
console.log("After decrement:", attempts);

// 6. My Practice Exercises

// Task A:
// Calculate the total price of 3 notebooks.
// One notebook costs Rs. 150.

let notebookPrice = 150;
let totalPrice = notebookPrice * 3;

console.log("Total Price for 3 notebooks:", totalPrice);


// Task B:
// Check whether a number is even or odd.
// Hint: Use the % operator.

let number1 = 9;

if(number1 % 2 === 0) {
    console.log(number1, "is an even number.");
}
else {
    console.log(number1, "is an odd number.");
}


// Task C:
// Check whether a student is 18 or older
// AND has paid the course fee.


let studentAge = 18;
let hasPaidFee = true;

if(studentAge >= 18 && hasPaidFee) {
    console.log("Student is eligible.");
}
else {
    console.log("Student is not eligible.");
}
