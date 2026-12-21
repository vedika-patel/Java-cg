// // Q1.1 Guess the output
// {
//     const greet = () => {
//         console.log("Hello Students!");
//     };

//     greet();
// }

// // Q1.2 Debug the code
// // Wrong:
// // function welcome = () => { }

// // Correct:
// {
//     const welcome = () => {
//         console.log("Welcome to JavaScript");
//     };

//     welcome();
// }

// // Q1.3
// // Arrow function is a shorter way to write a function.
// // It uses the => symbol instead of the function keyword.

// // Q1.4
// {
//     const sayHello = () => {
//         console.log("Hello Students!");
//     };

//     sayHello();
// }

// // Q1.5 Convert normal function into arrow function
// {
//     const introduce = () => {
//         console.log("I am learning arrow functions");
//     };

//     introduce();
// }


// // ======================================================
// // SECTION 2: ARROW FUNCTION SYNTAX
// // ======================================================

// // Q2.1 Guess the output
// {
//     const add = (a, b) => {
//         console.log(a + b);
//     };

//     add(15, 25);
// }

// // Q2.2 Debug the code
// // Wrong:
// // const multiply = a, b => { }

// // Correct:
// {
//     const multiply = (a, b) => {
//         console.log(a * b);
//     };

//     multiply(4, 5);
// }

// // Q2.3
// // const = declares a variable
// // Parameters = receive values
// // => = arrow function operator
// // {} = contains function body

// // Q2.4 Subtract two numbers
// {
//     const subtract = (a, b) => {
//         console.log(a - b);
//     };

//     subtract(20, 10);
// }

// // Q2.5 Sum of three numbers
// {
//     const sum = (a, b, c) => {
//         console.log(a + b + c);
//     };

//     sum(10, 20, 30);
// }


// // ======================================================
// // SECTION 3: ARROW FUNCTIONS WITH DIFFERENT PARAMETERS
// // ======================================================

// // Q3.1 Guess the output
// {
//     const square = num => {
//         console.log(num * num);
//     };

//     square(6);
// }

// // Q3.2 Debug the code
// // Wrong:
// // const greet = name { }

// // Correct:
// {
//     const greet = name => {
//         console.log("Hello " + name);
//     };

//     greet("Rahul");
// }

// // Q3.3
// // No parameters: use ()
// // One parameter: parentheses are optional
// // Two or more parameters: parentheses are compulsory

// // Q3.4 No parameter
// {
//     const learning = () => {
//         console.log("Learning JavaScript is fun!");
//     };

//     learning();
// }

// // Q3.5 Three arrow functions
// {
//     // No parameter
//     const hello = () => {
//         console.log("Hello!");
//     };

//     // Single parameter - cube
//     const cube = num => {
//         console.log(num * num * num);
//     };

//     // Two parameters - product
//     const product = (a, b) => {
//         console.log(a * b);
//     };

//     hello();
//     cube(3);
//     product(5, 4);
// }


// // ======================================================
// // SECTION 4: ARROW FUNCTION WITH RETURN
// // ======================================================

// // Q4.1 Guess the output
// {
//     const multiply = (a, b) => {
//         return a * b;
//     };

//     console.log(multiply(7, 8));
// }

// // Q4.2 Debug the code
// // Wrong:
// // const divide = (a, b) => {
// //     a / b;
// // };

// // Correct:
// {
//     const divide = (a, b) => {
//         return a / b;
//     };

//     console.log(divide(20, 5));
// }

// // Q4.3
// // return sends a value back from the function.
// // Without return inside {}, the function returns undefined.

// // Q4.4 Square using return
// {
//     const square = num => {
//         return num * num;
//     };

//     console.log(square(5));
// }

// // Q4.5 Pass or Fail
// {
//     const checkMarks = marks => {
//         if (marks >= 40) {
//             return "Pass";
//         } else {
//             return "Fail";
//         }
//     };

//     console.log(checkMarks(75));
//     console.log(checkMarks(30));
// }


// // ======================================================
// // SECTION 5: IMPLICIT RETURN
// // ======================================================

// // Q5.1 Guess the output
// {
//     const double = num => num * 2;

//     console.log(double(12));
// }

// // Q5.2 Debug the code
// // Wrong:
// // const add = (a, b) => return a + b;

// // Correct:
// {
//     const add = (a, b) => a + b;

//     console.log(add(10, 15));
// }

// // Q5.3
// // Implicit return means returning a value without writing return.
// // It works when the function body has no curly braces.

// // Q5.4 Convert into implicit return
// {
//     const square = num => num * num;

//     console.log(square(6));
// }

// // Q5.5 Average using implicit return
// {
//     const average = (a, b) => (a + b) / 2;

//     console.log(average(20, 30));
// }


// // ======================================================
// // SECTION 6: RETURNING AN OBJECT
// // ======================================================

// // Q6.1 Guess the output
// {
//     const getStudent = () => ({
//         name: "Rahul",
//         age: 20
//     });

//     console.log(getStudent());
// }

// // Q6.2 Debug the code
// // Wrong:
// // const getStudent = () => {
// //     name: "Rahul",
// //     age: 20
// // };

// // Correct:
// {
//     const getStudent = () => ({
//         name: "Rahul",
//         age: 20
//     });

//     console.log(getStudent());
// }

// // Q6.3
// // Parentheses around an object make JavaScript
// // understand that the object is being returned.

// // Q6.4 Create Book
// {
//     const createBook = () => ({
//         title: "JavaScript",
//         author: "John"
//     });

//     console.log(createBook());
// }

// // Q6.5 Convert normal function into arrow function
// {
//     const getUser = () => ({
//         id: 101,
//         name: "Krishna"
//     });

//     console.log(getUser());
// }


// // ======================================================
// // SECTION 7: DEFAULT PARAMETERS
// // ======================================================

// // Q7.1 Guess the output
// {
//     const greet = (name = "Guest") => {
//         console.log("Hello " + name);
//     };

//     greet();
//     greet("Arjun");
// }

// // Q7.2 Debug the code
// // Wrong:
// // const greet = (name = "Guest") { }

// // Correct:
// {
//     const greet = (name = "Guest") => {
//         console.log("Hello " + name);
//     };

//     greet();
// }

// // Q7.3
// // Default parameters provide a default value.
// // They are used when the argument is undefined or omitted.

// // Q7.4 Welcome with default parameter
// {
//     const welcome = (name = "Student") => {
//         console.log("Welcome, " + name + "!");
//     };

//     welcome();
//     welcome("Vedika");
// }

// // Q7.5 Sum with default parameter
// {
//     const sum = (a, b = 10) => {
//         return a + b;
//     };

//     console.log(sum(20));
//     console.log(sum(20, 30));
// }


// // ======================================================
// // SECTION 8: ARROW FUNCTIONS WITH ARRAY METHODS
// // ======================================================


// // ----------------------
// // A. forEach()
// // ----------------------

// // Q8.A.1 Guess the output
// {
//     const numbers = [10, 20, 30, 40];

//     numbers.forEach(num => {
//         console.log(num);
//     });
// }

// // Q8.A.2 Debug the code
// // Wrong:
// // numbers.forEach(num { });

// // Correct:
// {
//     const numbers = [5, 10, 15];

//     numbers.forEach(num => {
//         console.log(num * 2);
//     });
// }

// // Q8.A.3
// // forEach() executes a function for every array element.
// // It does not return a new array.

// // Q8.A.4 Print fruits
// {
//     const fruits = ["Apple", "Banana", "Mango"];

//     fruits.forEach(fruit => {
//         console.log(fruit);
//     });
// }

// // Q8.A.5 Print square of every number
// {
//     const numbers = [2, 4, 6, 8];

//     numbers.forEach(num => {
//         console.log(num * num);
//     });
// }

// // Q8.A.6 Student name and marks
// {
//     const students = [
//         { name: "Jenil", marks: 85 },
//         { name: "Krishna", marks: 92 },
//         { name: "Arjun", marks: 78 },
//         { name: "Rahul", marks: 95 }
//     ];

//     students.forEach(student => {
//         console.log(student.name + " scored " + student.marks + " marks");
//     });
// }

// // Q8.A.7 Total price of each product
// {
//     const cart = {
//         id: 101,
//         items: [
//             { product: "Laptop", price: 45000, quantity: 1 },
//             { product: "Mouse", price: 800, quantity: 2 },
//             { product: "Keyboard", price: 1500, quantity: 1 }
//         ]
//     };

//     cart.items.forEach(item => {
//         let total = item.price * item.quantity;

//         console.log(item.product + ":", total);
//     });
// }


// // ----------------------
// // B. map()
// // ----------------------

// // Q8.B.1 Guess the output
// {
//     const numbers = [1, 2, 3, 4];

//     const squares = numbers.map(num => num * num);

//     console.log(squares);
// }

// // Q8.B.2 Debug the code
// // Wrong:
// // const result = numbers.map(num => {
// //     num + 5;
// // });

// // Correct:
// {
//     const numbers = [10, 20, 30];

//     const result = numbers.map(num => {
//         return num + 5;
//     });

//     console.log(result);
// }

// // Q8.B.3
// // map() creates and returns a new array.
// // forEach() performs an operation on each element
// // and does not return a new array.

// // Q8.B.4 Increase each number by 10
// {
//     const numbers = [5, 10, 15, 20];

//     const result = numbers.map(num => num + 10);

//     console.log(result);
// }

// // Q8.B.5 Convert names into uppercase
// {
//     const names = ["rahul", "krishna", "arjun"];

//     const result = names.map(name => name.toUpperCase());

//     console.log(result);
// }

// // Q8.B.6 Movie titles in uppercase
// {
//     const movies = [
//         { title: "Inception", rating: 8.8 },
//         { title: "Interstellar", rating: 8.6 },
//         { title: "The Dark Knight", rating: 9.0 },
//         { title: "Tenet", rating: 7.5 }
//     ];

//     const result = movies.map(movie => movie.title.toUpperCase());

//     console.log(result);
// }

// // Q8.B.7 Add 5 bonus marks
// {
//     const students = [
//         { name: "Jenil", marks: 85 },
//         { name: "Krishna", marks: 92 },
//         { name: "Arjun", marks: 78 },
//         { name: "Rahul", marks: 95 }
//     ];

//     const result = students.map(student => ({
//         name: student.name,
//         updatedMarks: student.marks + 5
//     }));

//     console.log(result);
// }


// // ----------------------
// // C. filter()
// // ----------------------

// // Q8.C.1 Guess the output
// {
//     const numbers = [10, 15, 20, 25, 30];

//     const result = numbers.filter(num => num >= 20);

//     console.log(result);
// }

// // Q8.C.2 Debug the code
// // Wrong:
// // const result = numbers.filter(num => {
// //     num > 10;
// // });

// // Correct:
// {
//     const numbers = [5, 12, 18, 7, 25];

//     const result = numbers.filter(num => {
//         return num > 10;
//     });

//     console.log(result);
// }

// // Q8.C.3
// // filter() checks a condition and returns a new array
// // containing only elements that pass the condition.

// // Q8.C.4 Get even numbers
// {
//     const numbers = [11, 14, 17, 20, 23, 26];

//     const result = numbers.filter(num => num % 2 === 0);

//     console.log(result);
// }

// // Q8.C.5 Select marks greater than 80
// {
//     const marks = [75, 88, 92, 60, 85, 70];

//     const result = marks.filter(mark => mark > 80);

//     console.log(result);
// }

// // Q8.C.6 Movies rating 8.5 or higher
// {
//     const movies = [
//         { title: "Inception", rating: 8.8 },
//         { title: "Interstellar", rating: 8.6 },
//         { title: "The Dark Knight", rating: 9.0 },
//         { title: "Tenet", rating: 7.5 }
//     ];

//     const result = movies.filter(movie => movie.rating >= 8.5);

//     console.log(result);
// }

// // Q8.C.7 Products whose total price is greater than 2000
// {
//     const cart = {
//         id: 101,
//         items: [
//             { product: "Laptop", price: 45000, quantity: 1 },
//             { product: "Mouse", price: 800, quantity: 2 },
//             { product: "Keyboard", price: 1500, quantity: 1 },
//             { product: "Headphones", price: 2500, quantity: 1 }
//         ]
//     };

//     const result = cart.items.filter(item => {
//         return item.price * item.quantity > 2000;
//     });

//     console.log(result);
// }


// // ----------------------
// // D. reduce()
// // ----------------------

// // Q8.D.1 Guess the output
// {
//     const fruits = ["Apple", "Banana", "Mango", "Apple", "Orange"];

//     const result = fruits.reduce((acc, fruit) => {
//         return acc + fruit + " ";
//     }, "");

//     console.log(result);
// }

// // Q8.D.2 Debug the code
// // Wrong:
// // const total = numbers.reduce((sum, num) => {
// //     sum + num;
// // }, 0);

// // Correct:
// {
//     const numbers = [5, 10, 15, 20];

//     const total = numbers.reduce((sum, num) => {
//         return sum + num;
//     }, 0);

//     console.log(total);
// }

// // Q8.D.3
// // reduce() processes array elements and combines them
// // into a single accumulated value.

// // Q8.D.4 Count frequency of each character
// {
//     const str = "CodingGita";

//     const result = str.split("").reduce((acc, char) => {
//         if (acc[char]) {
//             acc[char]++;
//         } else {
//             acc[char] = 1;
//         }

//         return acc;
//     }, {});

//     for (let char in result) {
//         console.log(char + " : " + result[char]);
//     }
// }

// // Q8.D.5 Calculate product
// {
//     const numbers = [2, 3, 4, 5];

//     const product = numbers.reduce((acc, num) => {
//         return acc * num;
//     }, 1);

//     console.log("Product:", product);
// }

// // Q8.D.6 Calculate total cart amount
// {
//     const cart = {
//         id: 101,
//         items: [
//             { product: "Laptop", price: 45000, quantity: 1 },
//             { product: "Mouse", price: 800, quantity: 2 },
//             { product: "Keyboard", price: 1500, quantity: 1 },
//             { product: "Headphones", price: 2500, quantity: 1 }
//         ]
//     };

//     const total = cart.items.reduce((acc, item) => {
//         return acc + (item.price * item.quantity);
//     }, 0);

//     console.log("Total Cart Amount:", total);
// }

// // Q8.D.7 Group movies by release year
// {
//     const data = {
//         movies: [
//             { name: "Dangal", rating: 8.3, yearOfRelease: 2016 },
//             { name: "Inception", rating: 8.8, yearOfRelease: 2010 },
//             { name: "3 Idiots", rating: 8.4, yearOfRelease: 2009 },
//             { name: "Interstellar", rating: 8.7, yearOfRelease: 2014 },
//             { name: "Avatar", rating: 7.9, yearOfRelease: 2009 }
//         ]
//     };

//     const result = data.movies.reduce((acc, movie) => {

//         let year = movie.yearOfRelease;

//         if (!acc[year]) {
//             acc[year] = [];
//         }

//         acc[year].push(movie.name);

//         return acc;

//     }, {});

//     for (let year in result) {
//         console.log(year + " : " + result[year].join(", "));
//     }
// }

