// ///Q-1
// studentName="vedika";
// studentAge=19;
// isStudent=true;
// console.log(studentName)
// console.log(studentAge)
// console.log(isStudent)
// ///Q-2
// let a = 45;
// let b = "JavaScript";
// let c = false;
// let d = null;
// console.log(typeof(a));
// console.log(typeof(b));
// console.log(typeof(c));
// console.log(typeof(d));
// ///Q-3
// let a=15;
// let b=3;
// let c=a*b;
// console.log("Area of the rectangel:",c);
// console.log(typeOf(c));
// ///Q-4
// let score = 50;
// score+=25;
// score-=10;
// console.log(score)
// //Q-5
// let profile={
//    name:"vedika",
//    age:19,
//    city:"Ahemdabad",
//    isStudent:true
// }
// console.log(profile.name);
// console.log(profile.city);
// console.log(typeof(profile))
// //Q-6
// let firstValue;
// let secondValue = null;
// console.log(firstValue);
// console.log(secondValue)
// console.log(typeof(firstValue));
// console.log(typeof(secondValue));
// console.log(firstValue==secondValue);
// console.log(firstValue===secondValue);
// //Q-7
// const marks = [72, 85, 90, 68, 95];
// console.log(marks[0]);
// console.log(marks[4]);
// console.log(marks.length);
// console.log(typeof(marks));
// //Q-8
// function calculateTotal(a,b){
//        return a+b;
// }
// console.log(calculateTotal(125,275));
// console.log(typeof(calculateTotal(125,275)));
// //Q-9
// let name = "Asha";
// let userAge = 17;
// let con = 10;
// console.log(name);
// console.log(userAge);
// console.log(con);
// ///Q-10
// const product = {
//     name: "Laptop",
//     price: 45000,
//     inStock: true,
//     category: "Electronics"
// };
// const products = ["Laptop", "Mouse", "Keyboard"];
// console.log(product.price);
// console.log(product.inStock);
// console.log(products[1]);
// console.log(typeof product);
// console.log(typeof products);
// //Q-11
// const student = {
//     name: "Rahul",
//     maths: 80,
//     science: 70,
//     english: 90
// };
// console.log(student.name);
// console.log(student.maths+student.science+student.english);
// console.log((student.maths+student.science+student.english)/3);
// console.log(typeof(student.maths+student.science+student.english))
// //Q-12
// console.log(typeof 100n);
// console.log(typeof Symbol("key"));
// console.log(typeof []);
// console.log(typeof {});
// console.log(typeof function(){});
// //Q-13
// const id1 = Symbol("userId");
// const id2 = Symbol("userId");
// console.log(id1 === id2);
// const user = {
//     [id1]: "Vedika"
// };
// console.log(user[id1]);
// //Q-14
// const num1 = 12345678901234567890n;
// const num2 = 98765432109876543210n;
// const add=num1+num2;
// console.log(add);
// console.log(typeof(add));
// //Q-15
// const dashboard = {
//     userName: "Vedika",
//     isLoggedIn: true,
//     points: 500,
//     nickname: null,
//     skills: ["HTML", "CSS", "JavaScript"]
// };
// console.log(dashboard.name);
// console.log(dashboard.isLoggedIn);
// console.log(dashboard.points);
// console.log(dashboard.nickname);
// console.log(dashboard.skills[0]);
// console.log(dashboard.skills.length);
// ///Operetesr practice
// //Q-1
// let notbook=3;
// let pen=2;
// let priceNotbook=40;
// let perPenPrice=10;
// let totalprice=(notbook*priceNotbook)+(pen*perPenPrice);
// console.log(totalprice);
// //Q-2
// let chocklet=29;
// let children=4;
// let divi=chocklet%children;
// console.log(divi);
// //Q-3
// const side =8;
// const Area=side**2;
// console.log(Area);
// //Q-4
// let wallet=500
// wallet+=100;
// wallet-=175;
// console.log(wallet);
// //Q-5
// let marks=65;
// console.log(marks>=40);
// ///Q-6
// let  a = 25;
// let b="25";
// console.log(a == b);
// console.log(a != b);
// console.log(a !== b);
// //Q-7
// const isLoggedIn = true;
// const hasPermission = false;
// console.log(isLoggedIn||hasPermission);
// console.log(isLoggedIn&&hasPermission);
// //Q-8
// const bill=960;
// const friend=4;
// const result=bill/friend;
// console.log(result);
// console.log(result<300);
// //Q-9
// let count=10;
// console.log(count++);
// console.log(++count);
// console.log(count--);
// //Q-10
// const str="250";
// const num=50;
// const result=Number(str)+num;
// console.log(result);
// //Q-11
// let isMember = true;
// let hasCoupon = false;
// let purchaseAmount = 600;
// let isEligibleForDiscount =
//     (isMember || hasCoupon) && purchaseAmount >= 500;
// console.log("Eligible for Discount:", isEligibleForDiscount);
// //Q-12
// let number = 47;
// let isEven = number % 2 === 0;
// let isGreaterThanZero = number > 0;
// let isLessThan100 = number < 100;
// console.log("Is Even:", isEven);
// console.log("Greater than 0:", isGreaterThanZero);
// console.log("Less than 100:", isLessThan100);
// //Q-13
// console.log("5" + 3);
// console.log("5" - 3);
// console.log(10 % 0);
// console.log(2 ** -2);
// console.log(NaN === NaN);
// //Q-14
// let marks = 82;
// let attendance = 90;
// let hasDisciplinaryIssue = false;
// let isEligible =
//     marks >= 75 &&
//     attendance >= 80 &&!hasDisciplinaryIssue;
// console.log("Is Eligible:", isEligible);
// //Q-15
// function calculate(a, b, operator) {
//     if (typeof a !== "number" || typeof b !== "number") {
//         return "Error: Both inputs must be numbers.";
//     }
//     switch (operator) {
//         case "+":
//             return a + b;
//         case "-":
//             return a - b;
//         case "*":
//             return a * b;
//         case "/":
//             return a / b;
//         case "%":
//             return a % b;
//         case "**":
//             return a ** b;
//         default:
//             return "Error: Unsupported operator.";
//     }
// }
// console.log(calculate(10, 5, "+"));
// console.log(calculate(10, 5, "*"));
// console.log(calculate(10, 3, "%"));
// console.log(calculate(2, 3, "**"));
// console.log(calculate("10", 5, "+"));
// console.log(calculate(10, 5, "&"));
// ///Topics covered: if, if...else, if...else if...else, nested if, switch, and ternary operato
// //Q-1
// let number=90;
// if(number%2==0){
//     console.log("Even",number);
// }else{
//      console.log("Odd",number);
// }
// //Q-2
// let tempreture=35;
// if(tempreture>30){
//     console.log("Hot Weather")
// }
// //Q-3
// let age=19;
// if(age>=18){
//     console.log("Eligible to vote");
// }else{
//     console.log("Not Eligible to vote");
// }
// //Q-4
// let num=0;
// if(num>0){
//     console.log("positive number");
// }else if(num<0){
//     console.log("negative number");
// }else{
//     console.log("Zero");
// }
// ////Q-5
// let day=5;
// switch(day){
//     case 1:
//        console.log("monday");
//        break
//     case 2:
//         console.log("tuesday");
//         break
//     case 3:
//         console.log("wednesday");
//         break
//     case 4:
//         console.log("thrusday");
//         break
//     case 5:
//         console.log("friday");
//         break
//     case 6:
//         console.log("satursday");
//         break
//     case 7:
//         console.log("sunday");                    
// }
// ///Q-6
// let marks=99;
// if(marks>=90){
//     console.log("Gread A")
// }else if(marks>=75){
//     console.log("Gread B")
// }else if(marks>=50){
//     console.log("Gread C")
// }else{
//     console.log("Gread F")
// }
// //Q-7
// let age=19;
// if(age>=60){
//     console.log("ticket price is 150");
// }else if(age>12){
//     console.log("ticket price is 200");
// }else{
//      console.log("ticket price is 100");
// }
// //Q-8
// let num=55
// if(num>0){
//     if(num%5==0){
//         console.log("number is positive and divied by 5")
//     };
// }
// //Q-9
// let month=10;
// switch(month){
//     case 1:
//         console.log("January");
//         break
//     case 2:
//         console.log("february");
//         break
//     case 3:
//         console.log("march");
//         break
//     case 4:
//         console.log("April");
//         break 
//     case 5:
//         console.log("May");
//         break 
//     case 6:
//         console.log("June");
//         break 
//     case 7:
//         console.log("july");
//         break 
//     case 8:
//         console.log("August");
//         break
//     case 9:
//         console.log("septmber");
//         break
//     case 10:
//         console.log("octomber");
//         break
//     case 11:
//         console.log("November");
//         break
//     case 12:
//         console.log("december");
//         break    
// }
//Q-10
// let num1 = 25;
// let num2 = 15;
// let smaller = (num1 < num2) ? num1 : num2;
// console.log("Smaller number:", smaller);
////Q-11
// let a=90;
// let b=99;
// let c=100;
// if(a>b&a>c){
//     console.log("lagest number A:",a)
// }else if(b>a&b>c){
//      console.log("lagest number B:",b)
// }else{
//      console.log("lagest number C:",c)
// }
///Q-12
// let isLoggedin=true;
// let isAdmin=true;
// if(isLoggedin){
//     if(isAdmin){
//         console.log("login sucess fully!")
//     }else{
//         console.log("not login sucess fully!")
//     }
// }
////Q-13
// let marks=90;
// if(marks>=35){
//       if(marks>=90){
//         console.log("Excellent")
//       }
//       else if(marks>70){
//         console.log("Good")
//       }
// }else{
//     console.log("Failed")
// }
////Q-14
// let a = 10;
// let b = 0;
// let operator = '/';

// switch (operator) {
//   case '+':
//     console.log(a + b);
//     break;
//   case '-':
//     console.log(a - b);
//     break;
//   case '*':
//     console.log(a * b);
//     break;
//   case '/':
//     if (b === 0) {
//       console.log("Cannot divide by zero");
//     } else {
//       console.log(a / b);
//     }
//     break;
//   default:
//     console.log("Invalid operator");
// }