// // Section 1: What Is an Object?
// //Q-1
// let book={
//     title:"The Alchemist",
//     author:"Paulo Coelho",
//     pages:197
// }
// console.log(book.title);
// console.log(book.author);
// console.log(book.pages);
// //Q-2
// let object={
//     name:"John",
//     age:30,
//     isStudent:true
// }
// console.log(object.name);
// console.log(object.age);
// console.log(object.isStudent);
// //Q-3
// let person={
//     firstName:"John",
//     lastName:"Doe",
//     age:25,
//     fullName:function(){
//         return this.firstName+" "+this.lastName;
//     } 
// }
// console.log(person.fullName());
// console.log(person.age);
// //Q-4
// let car={
//     make:"Toyota",
//     model:"Camry",
//     year:2020,
//     start:function(){
//         console.log("Car started");
//     },
//     stop:function(){
//         console.log("Car stopped");
//     }
// }
// //Q-5
// let student={
//     name:"Alice",
//     age:20,
//     grade:"A"
// }
// //Section 2: Why Do We Need Objects?
// //Q-1
// let student={
//     name:"John",
//     age:20,
//     city:"New York",
// }
// //Q-2
// let book={
//     name:"The Great Gatsby",
//     price:10.99,
//     availability:true
// }
// //Q-3
// const person = {
//     name: "John",
//     age: 30,
//     city: "New York"
// };
// console.log(person.name);
// //Q-4
// const person = {
//     name: "John",
//     age: 30, 
//     city: "New York"
// };
// //Q-5
// const person = {
//     name: "John",
//     age: 30, 
//     city: "New York"
// };
// //Section 3: Creating Objects
// //Q-1
// const student={
//     name:"vedika",
//     age:19,
//     course:"CSE", 
// };
// console.log(student)
// //Q-2
// const student=new Object();
// student.name = "Vedika";
// student.age = 17;
// student.course = "Computer Science";
// console.log(student)
// //Q-3
// function Car(brand, model) {
//     this.brand = brand;
//     this.model = model;
// }
// let car1 = new Car("Toyota", "Fortuner");
// let car2 = new Car("Tata", "Nexon");
// console.log(car1);
// console.log(car2);
////Q-4
// const employeeLiteral = {
//   name: "Ananya Sharma",
//   role: "Backend Engineer",
//   salary: 65000
// };
// function Employee(name, role, salary) {
//   this.name = name;
//   this.role = role;
//   this.salary = salary;
// }
// const employeeConstructor = new Employee(
//   "Ananya Sharma",
//   "Backend Engineer",
//   65000
// );
// console.log(employeeLiteral);
// console.log(employeeConstructor);
////Q-5
// function Student(name, rollNumber, course) {
//   this.name = name;
//   this.rollNumber = rollNumber;
 
//   this.course = course;
// }
// const student1 = new Student("Rohan Patel", 101, "JavaScript Backend");
// const student2 = new Student("Meera Nair", 102, "JavaScript Backend");
// const student3 = new Student("Kabir Verma", 103, "JavaScript Backend");
// const students = [student1, student2, student3];
// console.log(students);
////Section 4: Accessing Object Properties
////Q-1
// const student = {
//   name: "Aarav Mehta",
//   age: 19,
//   course: "JavaScript Backend"
// };
// console.log(student.name); 
// console.log(student.age);  
////Q-2
// const userProfile = {
//   "full name": "Aarav Mehta",
//   "home address": "Navrangpura, Ahmedabad",
//   role: "Backend Engineer"
// };
// console.log(userProfile["full name"]);    // "Aarav Mehta"
// console.log(userProfile["home address"]); // "Navrangpura, Ahmedabad"
////Q-3
// const student = {
//   name: "Aarav Mehta",
//   age: 19,
//   course: "JavaScript Backend"
// };
// const keyToAccess = "course";
// console.log(student[keyToAccess]); // "JavaScript Backend"
////Q-4
// const student = {
//   name: "Aarav Mehta",
//   age: 19,
//   course: "JavaScript Backend"
// };

// const key = "age";

// // Correct: bracket notation evaluates the variable `key` ("age")
// console.log(student[key]); // 19

// // Incorrect: dot notation looks for a literal property named `key`
// console.log(student.key);  // undefined (unless student has a property literally named "key")
////Section 5: Adding New Properties
// // 1. Add third property
// let student = {
//     name: "Rahul",
//     age: 20
// };

// student.city = "Delhi";

// console.log(student);

// // 2. Property with space
// student["favorite subject"] = "Maths";

// console.log(student);

// // 3. Empty object
// let person = {};

// person.name = "Amit";
// person.age = 21;
// person.city = "Surat";
// person.isStudent = true;

// console.log(person);

// // 4. Normal and space property
// let student1 = {
//     name: "Priya"
// };
// student1.age = 19;
// student1["college name"] = "ABC College";
// console.log(student1);
// // 5. Dot and bracket notation
// let car = {};
// car.brand = "BMW";
// car.model = "X5";
// car["car color"] = "Black";
// car["car price"] = 5000000;
// console.log(car);
////Section 6: Updating Property Values
// let student = {
//     name: "Rahul",
//     age: 20
// };

// student.age = 21;

// console.log(student);

// // 2. Dot and bracket notation
// student.name = "Amit";
// student["age"] = 22;

// console.log(student);

// // 3. Before and after updating
// let person = {
//     name: "Vedika",
//     age: 17,
//     city: "Ahmedabad"
// };

// console.log("Before:", person);

// person.age = 18;
// person.city = "Gandhinagar";

// console.log("After:", person);

// // 4. Number into string
// let data = {
//     age: 20
// };

// data.age = "Twenty";
// console.log(data);
// console.log(typeof data.age);
// // 5. User-defined values
// let student2 = {
//     name: "Rahul",
//     age: 20
// };
// let newName = "Priya";
// let newAge = 21;
// student2.name = newName;
// student2.age = newAge;
// console.log(student2);
////Section 7: Deleting Properties
// let student = {
//     name: "Rahul",
//     age: 20,
//     city: "Delhi"
// };
// delete student.city;
// console.log(student);
// // 2. Delete property that does not exist
// delete student.salary;
// console.log(student);
// // 3. Delete two properties
// let person = {
//     name: "Amit",
//     age: 20,
//     city: "Surat",
//     salary: 30000
// };
// delete person.age;
// delete person.salary;
// console.log(person);
// // 4. Delete only if property exists
// if ("name" in person) {
//     delete person.name;
// }
// console.log(person);
// // 5. Access deleted property
// let car = {
//     brand: "BMW",
//     model: "X5"
// };
// delete car.brand;
// console.log(car.brand);
////Section 8: Objects Can Store Anything
// let student = {
//     name: "Rahul",
//     hobbies: ["Reading", "Coding", "Music"]
// };

// console.log(student.hobbies);

// // 2. Object inside object
// let person = {
//     name: "Amit",
//     address: {
//         city: "Ahmedabad",
//         pincode: 380001
//     }
// };

// console.log(person.address);

// // 3. Product with colors and manufacturer
// let product = {
//     name: "Mobile",
//     price: 20000,
//     colors: ["Black", "Blue", "White"],
//     manufacturer: {
//         name: "Samsung",
//         country: "South Korea"
//     }
// };
// console.log(product);
// // 4. Method using other properties
// let student1 = {
//     name: "Vedika",
//     marks: 90,

//     getInfo: function () {
//         return this.name + " scored " + this.marks;
//     }
// };
// console.log(student1.getInfo());
// // 5. Different data types and method
// let data = {
//     name: "JavaScript",
//     version: 2026,
//     topics: ["Objects", "Arrays"],
//     details: {
//         type: "Programming Language"
//     },

//     show: function () {
//         return this.name + " " + this.version;
//     }
// };
// console.log(data.name);
// console.log(data.topics);
// console.log(data.details.type);
// console.log(data.show());
////Section 9: Methods & the this Keyword
// 1. Simple method
// let message = {
//     show: function () {
//         console.log("Welcome to JavaScript");
//     }
// };

// message.show();

// // 2. Using this
// let person = {
//     name: "Vedika",

//     greet: function () {
//         console.log("Hello " + this.name);
//     }
// };

// person.greet();

// // 3. getDetails method
// let student = {
//     name: "Rahul",
//     marks: 85,

//     getDetails: function () {
//         return this.name + " " + this.marks;
//     }
// };

// console.log(student.getDetails());

// // 4. Pass or fail
// let student2 = {
//     name: "Amit",
//     marks: 75,

//     checkResult: function () {
//         if (this.marks >= 40) {
//             return "Pass";
//         } else {
//             return "Fail";
//         }
//     }
// };

// console.log(student2.checkResult());

// // 5. Two methods
// let person2 = {
//     firstName: "Vedika",
//     lastName: "Patel",
//     age: 18,

//     fullName: function () {
//         return this.firstName + " " + this.lastName;
//     },

//     isAdult: function () {
//         return this.age >= 18;
//     }
// };
// console.log(person2.fullName());
// console.log(person2.isAdult());
////Section 10: Looping Through an Object
// let student = {
//     name: "Rahul",
//     age: 20,
//     marks: 85,
//     city: "Delhi"
// };

// // 1. Print all keys
// for (let key in student) {
//     console.log(key);
// }

// // 2. Print all values
// for (let key in student) {
//     console.log(student[key]);
// }

// // 3. Print key and value
// for (let key in student) {
//     console.log(key + ": " + student[key]);
// }

// // 4. Count properties
// let count = 0;

// for (let key in student) {
//     count++;
// }

// console.log("Total properties:", count);

// // 5. Print only number values
// for (let key in student) {
//     if (typeof student[key] === "number") {
//         console.log(key, student[key]);
//     }
// }
////}
///}
//// Section 11: Nested Objects
// // 1. Student with address
// let student = {
//     name: "Vedika",
//     address: {
//         city: "Ahmedabad",
//         pincode: 380001
//     }
// };

// console.log(student);

// // 2. Access city
// console.log(student.address.city);

// // 3. Company with employees
// let company = {
//     name: "Google",

//     address: {
//         city: "California",
//         country: "USA"
//     },

//     employees: ["Rahul", "Priya", "Amit"]
// };

// console.log(company);

// // 4. Loop through nested object
// for (let key in company.address) {
//     console.log(key + ": " + company.address[key]);
// }

// // 5. Deeply nested object
// let school = {
//     name: "ABC School",

//     department: {
//         computer: {
//             subject: {
//                 name: "JavaScript"
//             }
//         }
//     }
// };
// console.log(school.department.computer.subject.name);
////Section 12: Array of Objects
// // 1. Three student objects
// let students = [
//     { name: "Rahul", marks: 80 },
//     { name: "Priya", marks: 90 },
//     { name: "Amit", marks: 75 }
// ];

// console.log(students[0].name);

// // 2. Print name and marks
// for (let i = 0; i < students.length; i++) {
//     console.log(students[i].name, students[i].marks);
// }

// // 3. Array of products
// let products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Tablet", price: 15000 }
// ];

// for (let i = 0; i < products.length; i++) {
//     console.log(products[i].name);
// }

// // 4. Highest marks
// let highest = students[0];

// for (let i = 1; i < students.length; i++) {
//     if (students[i].marks > highest.marks) {
//         highest = students[i];
//     }
// }

// console.log("Highest:", highest);

// // 5. Average marks of five students
// let students2 = [
//     { name: "A", marks: 80 },
//     { name: "B", marks: 90 },
//     { name: "C", marks: 70 },
//     { name: "D", marks: 85 },
//     { name: "E", marks: 75 }
// ];

// let total = 0;

// for (let i = 0; i < students2.length; i++) {
//     total += students2[i].marks;
// }

// let average = total / students2.length;

// console.log("Total:", total);
// console.log("Average:", average);
////Section 13: Objects vs Arrays
// // 1. Object example
// let student = {
//     name: "Rahul",
//     age: 20,
//     marks: 85
// };

// // 2. Array example
// let fruits = ["Apple", "Banana", "Mango"];

// // 3. Single book and three books
// let book = {
//     title: "Python",
//     author: "John"
// };

// let books = [
//     { title: "Python", author: "John" },
//     { title: "JavaScript", author: "David" },
//     { title: "HTML", author: "Smith" }
// ];

// console.log(book);
// console.log(books);

// // 4. Difference
// // Object stores data using key-value pairs.
// // Array stores multiple values using index numbers.

// // 5. Employee example

// // Details of one employee = Object
// let employee = {
//     name: "Rahul",
//     salary: 30000,
//     department: "IT"
// };

// // List of employees = Array
// let employees = [
//     { name: "Rahul", salary: 30000 },
//     { name: "Priya", salary: 40000 },
//     { name: "Amit", salary: 35000 }
// ];

// console.log(employee);
// console.log(employees);
// ////Section 14: Checking Properties & Getting Keys / Values
// let student = {
//     name: "Vedika",
//     age: 17,
//     city: "Ahmedabad",
//     marks: 90
// };

// // 1. Check age exists
// console.log("age" in student);

// // 2. Object.keys()
// console.log(Object.keys(student));

// // 3. Object.values() and entries()
// console.log(Object.values(student));
// console.log(Object.entries(student));

// // 4. Check property before accessing
// if ("marks" in student) {
//     console.log(student.marks);
// } else {
//     console.log("Not found");
// }

// // 5. Count properties
// let count = Object.keys(student).length;

// console.log("Total properties:", count);
////Section 15: Complete Example
// // 1. Scores and total method
// let student = {
//     name: "Vedika",
//     scores: [80, 90, 85],

//     getTotal: function () {
//         let total = 0;

//         for (let i = 0; i < this.scores.length; i++) {
//             total += this.scores[i];
//         }

//         return total;
//     }
// };

// console.log(student.getTotal());

// // 2. Average for any number of scores
// student.getAverage = function () {
//     return this.getTotal() / this.scores.length;
// };

// console.log(student.getAverage());

// // 3. Return total and average
// student.getResult = function () {
//     return {
//         total: this.getTotal(),
//         average: this.getAverage()
//     };
// };

// console.log(student.getResult());

// // 4. Highest score
// student.getHighest = function () {
//     let highest = this.scores[0];

//     for (let i = 1; i < this.scores.length; i++) {
//         if (this.scores[i] > highest) {
//             highest = this.scores[i];
//         }
//     }

//     return highest;
// };

// console.log(student.getHighest());

// // 5. Grade system
// student.getGrade = function () {
//     let average = this.getAverage();

//     if (average >= 80) {
//         return "A";
//     } else if (average >= 60) {
//         return "B";
//     } else {
//         return "C";
//     }
// };

// console.log("Name:", student.name);
// console.log("Average:", student.getAverage());
// console.log("Grade:", student.getGrade());
////Section 16: Common Mistakes
// 1. Wrong and correct property access
let person = {
    name: "Rahul",
    age: 20
};

let key = "name";

console.log(person[key]);    // Correct
console.log(person.key);     // Wrong for variable-based access

// 2. Property with space
let student = {
    "full name": "Vedika Patel"
};

console.log(student["full name"]); // Correct

// 3. Object property order
let data = {
    name: "Rahul",
    age: 20,
    city: "Delhi"
};

// Do not depend on a particular order
// when accessing properties.
// Use keys instead of assuming their positions.

console.log(data.name);

// 4. Incorrect and correct this

let car = {
    brand: "BMW",

    show: function () {
        // Correct
        return this.brand;
    }
};

console.log(car.show());

// Arrow functions do not get their own this.
// Avoid using an arrow function for this method.

// 5. Three common mistakes

// Wrong code:
// let person = {
//     name: "Rahul",
//     age: 20
// };
//
// console.log(person[name]); // Wrong: name variable not defined
// console.log(person.city()); // Wrong: city is not a method
// delete person;              // Does not delete the object variable

// Correct code:
// let person2 = {
//     name: "Rahul",
//     age: 20
// };

// console.log(person2["name"]);
// console.log(person2.age);

// delete person2.age;

// console.log(person2);