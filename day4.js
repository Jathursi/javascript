
// JavaScript Learning - Day 04
// Topic: Loops

// 1. FOR LOOP]

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Output:
// 1
// 2
// 3
// 4
// 5


// 2. PRINT EVEN NUMBERS

for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}

// Output:
// 2
// 4
// 6
// 8
// 10


// 3. WHILE LOOP
// Checks the condition before executing.

let count = 1;

while (count <= 5) {
    console.log(count);
    count++;
}

// Output:
// 1
// 2
// 3
// 4
// 5


// 4. DO WHILE LOOP
// Executes at least once before checking the condition.

let number = 10;

do {
    console.log(number);
    number++;
} while (number <= 5);

// Output: 10


// 5. BREAK STATEMENT
// Stops the loop immediately.

for (let i = 1; i <= 10; i++) {

    if (i === 5) {
        break;
    }

    console.log(i);
}

// Output:
// 1
// 2
// 3
// 4


// 6. CONTINUE STATEMENT
// Skips the current iteration.

for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        continue;
    }

    console.log(i);
}

// Output:
// 1
// 2
// 4
// 5


// 7. LOOP THROUGH AN ARRAY

let students = ["Nimal", "Kamal", "Amal", "Saman"];

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}

// Output:
// Nimal
// Kamal
// Amal
// Saman


// 8. FOR OF LOOP
// Easier way to access array values.

let subjects = ["JavaScript", "HTML", "CSS"];

for (let subject of subjects) {
    console.log(subject);
}


// 9. PRACTICE EXERCISES

// Exercise 1:
// Print numbers from 1 to 100.
for (let i = 1; i <= 100; i++) {
    console.log(i);
}

// Exercise 2:
// Print even numbers between 1 and 50.

for (let i = 2; i <= 50; i += 2) {
    console.log(i);
}

// Exercise 3:
// Print the multiplication table of 7.

for (let i = 1; i <= 10; i++) {
    console.log("7 x " + i + " = " + (7 * i));
}

// Exercise 4:
// Calculate the sum of numbers from 1 to 100.

let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log(sum);

// Exercise 5:
// Find the largest number in this array.

let numbers = [10, 25, 5, 80, 15];
let largest = numbers[0];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > largest) {
        largest = numbers[i];
    }
}
console.log(largest);

// Exercise 6:
// Count how many numbers are greater than 10.

let values = [5, 15, 20, 3, 40, 8];
for (let i = 0; i < values.length; i++) {
    if (values[i] > 10) {
        count++;
    }
}
console.log(count);

// Exercise 7:
// Reverse a string using a loop.
// Do not use the built-in reverse() method.

let word = "javascript";
let reversed = "";

for (let i = word.length - 1; i >= 0; i--) {
    reversed += word[i];
}
console.log(reversed);
