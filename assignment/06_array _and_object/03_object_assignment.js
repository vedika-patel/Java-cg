// Section 1: What Is an Object?
//Q-1
let book={
    title:"The Alchemist",
    author:"Paulo Coelho",
    pages:197
}
console.log(book.title);
console.log(book.author);
console.log(book.pages);
//Q-2
let object={
    name:"John",
    age:30,
    isStudent:true
}
console.log(object.name);
console.log(object.age);
console.log(object.isStudent);
//Q-3
let person={
    firstName:"John",
    lastName:"Doe",
    age:25,
    fullName:function(){
        return this.firstName+" "+this.lastName;
    } 
}
console.log(person.fullName());
console.log(person.age);
//Q-4
let car={
    make:"Toyota",
    model:"Camry",
    year:2020,
    start:function(){
        console.log("Car started");
    },
    stop:function(){
        console.log("Car stopped");
    }
}
//Q-5
let student={
    name:"Alice",
    age:20,
    grade:"A"
}
//Section 2: Why Do We Need Objects?
//Q-1
let student={
    name:"John",
    age:20,
    city:"New York",
}
//Q-2
let book={
    name:"The Great Gatsby",
    price:10.99,
    availability:true
}
//Q-3
const person = {
    name: "John",
    age: 30,
    city: "New York"
};
console.log(person.name);
//Q-4
const person = {
    name: "John",
    age: 30, 
    city: "New York"
};
//Q-5
const person = {
    name: "John",
    age: 30, 
    city: "New York"
};
//Section 3: Creating Objects
//Q-1
const student={
    name:"vedika",
    age:19,
    course:"CSE", 
};
console.log(student)
//Q-2
const student=new Object();
student.name = "Vedika";
student.age = 17;
student.course = "Computer Science";
console.log(student)
//Q-3
function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}
let car1 = new Car("Toyota", "Fortuner");
let car2 = new Car("Tata", "Nexon");
console.log(car1);
console.log(car2);

