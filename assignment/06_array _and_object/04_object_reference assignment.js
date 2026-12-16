// //Section 1: Primitive Types vs Reference Types
// /// Q-1
// let a=14;
// let b=46;
// [a,b]=[b,a]
// console.log(a,b);
// //Q-2
// let firstString = "Hello, CodingGita";
// let secondString = firstString;
// secondString = "Updated string value";
// console.log("firstString:", firstString);   // "Hello, CodingGita"
// console.log("secondString:", secondString); // "Updated string value"
// //Q-3
// let a=true;
// let b=a;
// b=false;
// console.log(a);
// console.log(b);
// //Q-4
// let score = 50;
// let scoreCopy = score;
// scoreCopy = 85;
// console.log("score:", score);         // 50
// console.log("scoreCopy:", scoreCopy); // 85
// //Section 2: Objects Are Stored by Reference
// //Q-1
// const student1={
//     name:"vedika",
//     age:19,
// };
// const student2=student1;
// console.log(student1);
// console.log(student2);
// //Q-2
// let courseInfo = {
//   title: "JavaScript for Backend",
//   semester: 1,
//   enrolled: false
// };
// let refTwo = courseInfo;
// let refThree = refTwo;
// refThree.enrolled = true;
// console.log(courseInfo); // { title: 'JavaScript for Backend', semester: 1, enrolled: true }
// //Q-3
// var student = { name: "Vikram", age: 19 };
// var temp = student;
// console.log(temp);
// //Q-4
// const obj={
//     name:"vedika",
//     age:19,
//     city:"himmatnager"
// };
// const rear=obj;
// const refb=obj;
// obj.name="riya patel";
// obj.age=20,
// obj.city="HTM";
// console.log(obj);
// //Section 3: Copying Objects Does NOT Create a New Object
// //Q-1
// const obj={name:"evan",marks:90};
// const obj1=obj;
// obj1.marks=99;
// console.log(obj);
// console.log(obj1);
// //Q-2
// const originalUser = { name: "Riya", score: 80 };
// const aliasUser = originalUser;
// aliasUser.score = 95;
// console.log(originalUser); // { name: "Riya", score: 95 }
// console.log(aliasUser);    // { name: "Riya", score: 95 }
// //Q-3
// let studentA = { name: "Ananya", marks: 88 };
// let studentB = studentA; // Both point to the same object
// studentB = { name: "Ananya", marks: 96 }; // Re-assigns a brand new object to studentB
// console.log(studentA); // { name: "Ananya", marks: 88 }
// console.log(studentB); // { name: "Ananya", marks: 96 }
// //Q-4
// let num1 = 50;
// let num2 = num1;
// num2 = 90;
// console.log(num1); // 50
// console.log(num2); // 90
// //Section 4: Changes Through Any Reference Affect the Same Object
// //Q-1
// const student = { name: "Karan", marks: 72 };
// const ref1 = student;
// const ref2 = student;
// ref1.name = "Karan Patel";
// ref2.marks = 91;
// console.log(student); // { name: "Karan Patel", marks: 91 }
// //Q-2
// var s1 = { name: "Arvind", marks: 78 };
// var s2 = s1;
// // Change two different properties using the two different variables
// s1.name = "Arvind Sharma";
// s2.marks = 92;
// // Print the final object through both variables
// console.log(s1); // { name: "Arvind Sharma", marks: 92 }
// console.log(s2); // { name: "Arvind Sharma", marks: 92 }
// //Q-3
// let student = {
//     name: "Amit",
//     course: "Python",
//     marks: 80
// };
// let s1 = student;
// let s2 = student;
// let s3 = student;
// s1.name = "Vedika";
// s2.course = "JavaScript";
// s3.marks = 98;
// console.log(student);
// //Q-4
// let a = {
//     name: "Rahul",
//     marks: 80
// };
// let b = a;
// b.marks = 95;
// b = {
//     name: "Priya",
//     marks: 90
// };
// console.log(a);
// console.log(b);
// //Section 5: Real Life Example (CodingGita)
// //Q-1
// let profile = {
//     name: "Vedika",
//     course: "JavaScript",
//     marks: 85
// };
// let display = profile;
// display.marks = 95;
// console.log(profile);
// console.log(display);
// //Q-2
// let student = {
//     name: "Rahul",
//     course: "Python",
//     marks: 80
// };
// let dashboard = student;
// let result = student;
// dashboard.course = "JavaScript";
// result.marks = 95;
// console.log(student);
// //Q-3
// let profile = {
//     name: "Amit",
//     marks: 75
// };
// let ref1 = profile;
// let ref2 = profile;
// ref1.name = "Vedika";
// ref2.marks = 98;
// console.log(profile);
// //Q-4
// let student = {
//     name: "Priya",
//     marks: 70
// };
// let resultDisplay = student;
// resultDisplay.marks = 95;
// console.log(student);
// //Section 6: Arrays Behave the Same Way
// //Q-1
// let arr1 = [10, 20, 30];
// let arr2 = arr1;
// arr2.push(40);
// console.log(arr1);
// console.log(arr2);
// //Q-2
// let numbers = [10, 20, 30];
// let numbers2 = numbers;
// numbers2[0] = 100;
// console.log(numbers);
// ////Q-3
// let arr1 = [10, 20, 30];
// let arr2 = arr1;
// arr1.push(40);
// arr2.pop();
// console.log(arr1);
// console.log(arr2);
// //Q-4
// let a = [10, 20, 30];
// let b = a;
// a[0] = 100;
// b.push(40);
// console.log(a);
// //Section 7: How to Truly Copy an Object
// //Q-1
// let student1 = {
//     name: "Vedika",
//     marks: 85
// };
// let student2 = {
//     name: student1.name,
//     marks: student1.marks
// };
// student2.marks = 95;
// console.log(student1);
// console.log(student2);
// //Q-2
// let original = {
//     name: "Rahul",
//     age: 20,
//     course: "Python"
// };
// let copy = {
//     name: original.name,
//     age: original.age,
//     course: original.course
// };
// copy.name = "Amit";
// copy.course = "JavaScript";
// console.log(original);
// console.log(copy);
// //Q-3
// let original = {
//     name: "Vedika",
//     marks: 80
// };
// // Reference copy
// let ref = original;
// ref.marks = 90;
// /// Manual independent copy
// let copy = {
//     name: original.name,
//     marks: original.marks
// };
// copy.marks = 100;
// console.log(original);
// console.log(ref);
// console.log(copy);
// //Q-4
// function copyStudent(student) {
//     return {
//         name: student.name,
//         marks: student.marks
//     };
// }

// let original = {
//     name: "Rahul",
//     marks: 80
// };

// let newStudent = copyStudent(original);

// newStudent.marks = 100;

// console.log(original);
// console.log(newStudent);
// //Section 9: Common Mistakes
// //Q-1
// let a = {
//     name: "Rahul",
//     marks: 80
// };
// // Wrong: reference copy
// let b = a;
// b.marks = 95;
// console.log(a);
// console.log(b);
// // Correct: independent copy
// let c = {
//     name: a.name,
//     marks: a.marks
// };
// c.marks = 100;
// console.log(a);
// console.log(c);
// //Q-2
// let arr1 = [10, 20, 30];
// let arr2 = arr1;
// arr2.push(40);
// console.log("Reference:", arr1);
// // Independent copy
// let arr3 = [];
// for (let i = 0; i < arr1.length; i++) {
//     arr3.push(arr1[i]);
// }
// arr3.push(50);
// console.log("Original:", arr1);
// console.log("Copy:", arr3);
// //Q-3
// let obj1 = {
//     name: "Vedika",
//     age: 17
// };
// let obj2 = {
//     name: "Vedika",
//     age: 17
// };
// console.log(obj1 === obj2);
// //Q-4
// function updateStudent(student) {
//     student.marks = 100;
// }
// let student = {
//     name: "Vedika",
//     marks: 80
// };
// updateStudent(student);
// console.log(student);
