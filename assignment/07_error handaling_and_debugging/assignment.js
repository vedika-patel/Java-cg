
// =====================================================
// ASSIGNMENT: ERROR HANDLING AND DEBUGGING IN JAVASCRIPT
// =====================================================


// ================= SECTION 1: WHAT IS AN ERROR =================

// Q1.1 - ReferenceError
// console.log("Start");
// console.log(studentName);
// console.log("End");


// Q1.3
console.log("Application started");
// console.log(score);
console.log("Application ended");


// Q1.4 - Wrong spelling and corrected version
let myName = "Vedika";

// Wrong version:
// console.log(myname);

// Correct version:
console.log(myName);


// Q1.5 - Calling an undefined function

// Wrong version:
// displayResult();

// Correct version:
function displayResult() {
    console.log("Result displayed successfully");
}
displayResult();


// ================= SECTION 2: TYPES OF ERRORS =================

// Q2.1 - Logical Error
let a = 10;
let b = 20;
let average = a + b / 2;
console.log(average);

// Correct calculation:
let correctAverage = (a + b) / 2;
console.log("Correct Average:", correctAverage);


// Q2.3 - Syntax Error and ReferenceError

// Syntax Error (remove comment to test):
// if (true {
//     console.log("Hello");
// }

// ReferenceError:
// console.log(student);


// Q2.4 - TypeError and RangeError

// TypeError:
try {
    let value = null;
    console.log(value.name);
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}

// RangeError:
try {
    let num = 10.1234;
    console.log(num.toFixed(200));
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}


// Q2.5 - Wrong and Correct Loop

let numbers = [10, 20, 30, 40];

console.log("Wrong Output:");
for (let i = 1; i < numbers.length; i++) {
    console.log(numbers[i]);
}

console.log("Correct Output:");
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}


// ================= SECTION 3: READING ERROR MESSAGES =================

// Q3.3 - ReferenceError
try {
    console.log(discount);
} catch (error) {
    console.log("Error Type:", error.name);
    console.log("Description:", error.message);
    console.log("Location: Check the line number in console");
}


// Q3.4 - TypeError
try {
    let student = null;
    console.log(student.name);
} catch (error) {
    console.log("Error:", error.name);
    console.log("Message:", error.message);
}


// Q3.5 - Wrong and Correct Program

// Wrong version:
// console.log(total);

// Correct version:
let total = 500;
console.log(total);


// ================= SECTION 4: TRY...CATCH =================

// Q4.1 - Try Catch
try {
    console.log(studentName);
    console.log("This line will not run");
} catch (error) {
    console.log("Something went wrong");
}
console.log("Program continues");


// Q4.3 - Undeclared username
try {
    console.log(username);
} catch (error) {
    console.log("Username is not defined");
}


// Q4.4 - Calling method on null
try {
    let value = null;
    value.toString();
} catch (error) {
    console.log(error.message);
}


// Q4.5 - parseInt and NaN
try {
    let number = parseInt("Hello");

    if (isNaN(number)) {
        throw new Error("Please enter a valid number");
    }

    console.log(number);

} catch (error) {
    console.log(error.message);
}

console.log("Program continues");


// ================= SECTION 5: TRY...CATCH...FINALLY =================

// Q5.1
function test() {
    try {
        return "From try";
    } finally {
        console.log("Finally runs");
    }
}
console.log(test());


// Q5.3 - Return with Finally
function getResult() {
    try {
        return "Result returned";
    } finally {
        console.log("Cleanup done");
    }
}

console.log(getResult());


// Q5.4 - Re-throw Error
try {
    try {
        throw new Error("Something went wrong");
    } catch (error) {
        console.log("Caught:", error.message);
        throw error;
    } finally {
        console.log("Finally block executed");
    }
} catch (error) {
    console.log("Outer Catch:", error.message);
}


// Q5.5 - Task Started and Finished
try {
    console.log("Task started");

    throw new Error("Intentional error");

} catch (error) {
    console.log("Error:", error.message);

} finally {
    console.log("Task finished");
}


// ================= SECTION 6: THROW =================

// Q6.1
try {
    throw "Invalid input";
} catch (error) {
    console.log("Caught:", error);
}


// Q6.3 - Invalid Marks
try {
    let marks = parseInt("ABC");

    if (isNaN(marks)) {
        throw new Error("Invalid marks");
    }

    console.log(marks);

} catch (error) {
    console.log(error.message);
}


// Q6.4 - Divide Function
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}

try {
    console.log(divide(10, 0));
} catch (error) {
    console.log(error.message);
}


// Q6.5 - Check Age
function checkAge(age) {
    if (age < 0) {
        throw new Error("Age cannot be negative");
    }

    if (age > 120) {
        throw new Error("Age cannot be greater than 120");
    }

    console.log("Valid Age:", age);
}

try {
    checkAge(-5);
} catch (error) {
    console.log(error.message);
}

try {
    checkAge(150);
} catch (error) {
    console.log(error.message);
}


// ================= SECTION 7: ERROR OBJECT =================

// Q7.1 - Error Name and Message
try {
    console.log(x);
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}


// Q7.3 - Print Error Name and Message
try {
    throw new Error("Something went wrong");
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}


// Q7.4 - RangeError
try {
    let number = 10.5678;
    console.log(number.toFixed(200));
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}


// Q7.5 - ReferenceError
try {
    console.log(studentData);
} catch (error) {
    console.log("Reference Error:", error.name);
    console.log("Message:", error.message);
}

// TypeError
try {
    let student = null;
    console.log(student.name);
} catch (error) {
    console.log("Type Error:", error.name);
    console.log("Message:", error.message);
}


// ================= SECTION 8: DEBUGGING TECHNIQUES =================

// Q8.1
console.log("Total calculated");
console.warn("Value is missing");
console.error("Calculation failed");


// Q8.3 - Calculate Sum
let num1 = 45;
let num2 = 55;
let num3 = 65;

console.log("First Number:", num1);
console.log("Second Number:", num2);

let sum = num1 + num2;
console.log("After adding first two:", sum);

sum = sum + num3;
console.log("Final Total:", sum);


// Q8.4 - Warn and Error
let userValue = "";

if (userValue === "") {
    console.warn("Warning: Value is missing");
}

let result = null;

if (result === null) {
    console.error("Error: Calculation failed");
}


// Q8.5 - Debugger
function calculateTotal() {
    let x = 100;
    let y = 200;

    debugger;

    let total = x + y;

    console.log("Total:", total);
}

calculateTotal();


// ================= SECTION 9: COMMON BEGINNER MISTAKES =================

// Q9.1 - Wrong spelling
let userName = "Aarav";

// Wrong:
// console.log(username);

// Correct:
console.log(userName);


// Q9.3 - Corrected Code
let firstName = "Aarav";
console.log(firstName);


// Q9.4 - Wrong and Correct Loop
let scores = [70, 80, 90];

console.log("Wrong Output:");

for (let i = 1; i <= scores.length; i++) {
    console.log(scores[i]);
}

console.log("Correct Output:");

for (let i = 0; i < scores.length; i++) {
    console.log(scores[i]);
}


// Q9.5 - Spelling Mistake and Missing Bracket

// Wrong version:
// let studentName = "Vedika";
// console.log(studentname;
// This code contains a missing closing bracket.

// Correct version:
let studentNameCorrect = "Vedika";
console.log(studentNameCorrect);


// ================= SECTION 10: DEBUGGING STRATEGY =================

// Q10.3 - Corrected Code
let totalMarks = 450;
console.log(totalMarks);


// Q10.4 - Marks Validation
function validateMarks(marks) {
    if (marks < 0 || marks > 100) {
        throw new Error("Marks must be between 0 and 100");
    }

    console.log("Valid Marks:", marks);
}

try {
    validateMarks(150);
} catch (error) {
    console.log("Validation Error:", error.message);
}


// Q10.5 - Age Validation with Finally
function validateAge(age) {
    if (age < 16 || age > 60) {
        throw new Error("Age must be between 16 and 60");
    }

    console.log("Valid Age:", age);
}

try {
    validateAge(15);

} catch (error) {
    console.error("Error:", error.message);

} finally {
    console.log("Process finished");
}
