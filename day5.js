
// JavaScript Learning - Day 05
// Topic: Functions

// 1. FUNCTION DECLARATION
// A reusable block of code.

function greet() {
    console.log("Hello! Welcome to JavaScript");
}

greet();

// Output: Hello! Welcome to JavaScript


// 2. FUNCTION WITH PARAMETERS
// Parameters allow us to pass information into a function.

function sayHello(name) {
    console.log("Hello " + name);
}

sayHello("Nimal");
sayHello("Kamal");

// Output:
// Hello Nimal
// Hello Kamal


// 3. FUNCTION WITH MULTIPLE PARAMETERS

function addNumbers(a, b) {
    console.log(a + b);
}

addNumbers(10, 20);
addNumbers(50, 30);

// Output:
// 30
// 80


// 4. RETURN STATEMENT
// Returns a value from the function.

function calculateSum(a, b) {
    return a + b;
}

let total = calculateSum(10, 20);

console.log(total);

// Output: 30


// 5. RETURN VS CONSOLE.LOG

function calculate1(a, b) {
    console.log(a + b);
}

function calculate2(a, b) {
    return a + b;
}

calculate1(5, 5);

let answer = calculate2(5, 5);

console.log(answer + 10);

// Output:
// 10
// 20


// 6. DEFAULT PARAMETERS
// Uses a default value if no argument is provided.

function welcome(name = "Student") {
    console.log("Welcome " + name);
}

welcome("Nimal");
welcome();

// Output:
// Welcome Nimal
// Welcome Student


// 7. FUNCTION EXPRESSION
// Store a function inside a variable.

const multiply = function(a, b) {
    return a * b;
};

console.log(multiply(5, 4));

// Output: 20


// 8. ARROW FUNCTION
// Modern and shorter function syntax.

const subtract = (a, b) => {
    return a - b;
};

console.log(subtract(20, 5));

// Output: 15


// 9. SHORT ARROW FUNCTION

const square = number => number * number;

console.log(square(5));

// Output: 25


// 10. COMBINING FUNCTIONS, CONDITIONS AND LOOPS

function calculateGrade(marks) {

    if (marks >= 75) {
        return "A";
    } else if (marks >= 65) {
        return "B";
    } else if (marks >= 50) {
        return "C";
    } else {
        return "Fail";
    }
}

let studentList = [
    { name: "Nimal", marks: 80 },
    { name: "Kamal", marks: 68 },
    { name: "Amal", marks: 45 }
];

for (let student of studentList) {

    let grade = calculateGrade(student.marks);

    console.log(student.name + " - " + grade);
}

// Output:
// Nimal - A
// Kamal - B
// Amal - Fail


// 11. PRACTICE EXERCISES

// Exercise 1:
// Create a function that accepts two numbers
// and returns their sum.

function add(a, b) {
    return a + b;
}

// Exercise 2:
// Create a function that checks whether
// a number is even or odd.

function isEven(number) {
    return number % 2 === 0;
}

// Exercise 3:
// Create a function that accepts a name
// and returns a greeting.

function greetPerson(name) {
    return "Hello " + name;
}

// Exercise 4:
// Create a function to calculate
// the area of a rectangle.
// Formula: width * height.
function calculateArea(width, height) {
    return width * height;
}


// Exercise 5:
// Create a function that accepts three numbers
// and returns the largest number.

function findLargest(a, b, c) {
    let largest = a;
    if (b > largest) {
        largest = b;
    }
    if (c > largest) {
        largest = c;
    }
    return largest;
}

// Exercise 6:
// Create a function that calculates
// a student's grade.
function calculateStudentGrade(marks) {
    if (marks >= 75) {
        return "A";
    } else if (marks >= 65) {
        return "B";
    } else if (marks >= 50) {
        return "C";
    } else {
        return "Fail";
    }
}
console.log(calculateStudentGrade(80)); // Output: A

// Exercise 7:
// Create an arrow function that calculates
// the square of a number.
function squareNumber(num) {
    return num * num;
}
console.log(squareNumber(5)); // Output: 25

