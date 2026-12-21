//Assignment - Spread(...) & Rest(...) operator in JS(ES6)
//Q-1
let a=[10,20,30];
let b=[...a,40];
console.log(b);
//Q-2
let frontend = ["HTML", "CSS"]
let backend = ["Node", "MongoDB"]
let fullStack=[...frontend,...backend];
console.log(fullStack);
//Q-3
let scores = [45, 67, 89, 32, 90]
let update=[0,...scores,100];
console.log(update);
let string="JavaScript";
let split=[...string];
console.log(split);
//Spread with Objects
//Q-1
let student = { name: "Arjun", age: 19 }
let object={...student};
console.log(object);
//Q-2
let personal = { name: "Krishna", city: "Ahmedabad" }
let academic = { branch: "CSE", year: 2 }
let combo={...personal,...academic};
console.log(combo);
//Q-3
let student = { name: "Jenil", age: 19 };
let updated = { ...student, age: 21, college: "CodingGita"};
console.log(updated);
/Spread in Function Calls
//Q-1
function sum(a, b, c) {
  return a + b + c;
}
let nums = [2,4,5];
console.log(sum(...nums));
//Q-2
console.log(Math.max(...[78, 92, 65, 88, 95]));  // 92
//Q-3
let student = {
  name: "Krishna",
  age: 18,
  branch: "CSE",
  city: "Ahmedabad"
};
let { name, ...details } = student;
console.log(name);     // Krishna
console.log(details);  // { age: 18, branch: "CSE", city: "Ahmedabad" }
//Rest in Array Destructuring
//Q-1
let arry=["HTML", "CSS", "JavaScript", "React"]
let [first,...rest]=arry;
console.log(first);
console.log(rest);
//Q-2
let colors=["Red", "Green", "Blue", "Yellow", "Purple"]
let [first,second,...newrest]=colors;
console.log(first);
console.log(second);
console.log(newrest);
//Q-3
let students=["Arjun", "Mahir", "Krishna", "Jenil", "Aryan", "Dev"]
let[monitore,vicMonitore,...rest]=students;
console.log(monitore);
function addStudents(...extraNames) {
  students.push(...extraNames);
  return students;
}
addStudents("Rohan", "Kabir");
console.log({ monitore, vicMonitore, students });
//Rest in Object Destructuring
//Q-1
let student = { name: "Arjun", age: 19, branch: "CSE" }
let{name,...detils}=student;
console.log(name);
console.log(detils);
//Q-2
let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 }
let{title,price,...info}=product;
console.log(title);
console.log(price);
console.log(info);
//Q-3
let user = { 
    name: "Krishna", 
    age: 20, 
    city: "Ahmedabad", 
    skills: ["HTML", "CSS", "JS"], 
    college: "CodingGita"
}
let{name,skills,...profile}=user;
console.log(name);
console.log(skills);
console.log(profile);
//In Function Parameters
//Q-1
function total(...nums) {
  let sum = 0;
  for (let n of nums) sum += n;
  return sum;
}
console.log(total(10, 20, 30, 40));  // 100
//Q-2
function showDetails(firstName, ...otherInfo) {
  console.log("First Name:", firstName);
  console.log("Other Info:", otherInfo);
}
showDetails("Arjun", 19, "CSE", "Ahmedabad");
showDetails("Mahir");
//Q-3
function calculateAverage(...marks) {
  if (marks.length === 0) {
    return 0;
  }
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  return total / marks.length;
}
console.log(calculateAverage());               // 0
console.log(calculateAverage(85));             // 85
console.log(calculateAverage(78, 92, 88, 95)); // 88.25