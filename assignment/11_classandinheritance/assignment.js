////Q1. Debug the code & Guess the output
// class Laptop {
//     constructor(brand, ram) {
//         brand = brand;
//         ram = ram;
//     }
//     showSpecs() {
//         console.log(`Brand: ${this.brand}, RAM: ${this.ram}GB`);
//     }
// }
// const l1 = Laptop("HP", 16);
// l1.showSpecs();
////Ans:
// //Brand=HP,RAM:16
////Q-2
// class Temperature {
//     constructor(celsius) {
//         this.celsius = celsius;
//     }
//     toFahrenheit() {
//         return (this.celsius * 9/5) + 32;
//     }
// }
// const t = new Temperature(25);
// console.log(t.toFahrenheit());
////Ans:77
////Q-3
////example:
// class student{
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     }
//     info(){
//         console.log(`Student name is ${this.name}`);
//         console.log(`student age is ${this.age}`);
//     }
// }
// const s1=new student("vedika",19);
// const s2=new student("pal",20);
// console.log(s1.name);
// s1.info();
// s2.info();
////Q-4
// class MovieTicket{
//     constructor(movieName,seatNumber,price){
//         this.movieName=movieName;
//         this.seatNumber=seatNumber;
//         this.price=price;
//     }
//     printTicket(){
//           console.log(`Movie Name is ${this.movieName} & seatNumber is ${this.seatNumber} & ticket price is ${this.price}`);
//     }
// }
// t1=new MovieTicket("Ramayana",90,450);
// t2=new MovieTicket("Vir hanuman",70,500);
// t3=new MovieTicket("jeller2",30,900);
// t1.printTicket();
// t2.printTicket();
// t3.printTicket();
////Q-5
// class WaterBottle {
//     constructor(brand, capacityInLitres) {
//         this.brand = brand;
//         this.capacityInLitres = capacityInLitres;
//     }

//     isReusable() {
//         return this.capacityInLitres > 1;
//     }
// }
// let bottle1 = new WaterBottle("Milton", 2);
// let bottle2 = new WaterBottle("Cello", 0.5);
// console.log(bottle1.brand, bottle1.isReusable());
// console.log(bottle2.brand, bottle2.isReusable());
////2. What is Inheritance?
///Q1. Debug the code & Guess the output
// class Appliance {
//     constructor(name) {
//         this.name = name;
//     }
//     turnOn() {
//         console.log(`${this.name} is now ON`);
//     }
// }
// class Fan extends Appliance {
//     rotate() {
//         console.log(`${this.name} is rotating`);
//     }
// }
// const f = new Fan("Fan");
// f.turnOn();
// f.rotate();
////Q-2
// class Instrument {
//     constructor(type) {
//         this.type = type;
//     }
// }
// class Guitar extends Instrument {
//     play() {
//         console.log(`Playing the ${this.type}`);
//     }
// }
// const g = new Guitar("Acoustic");
// g.play();
////Q-3
////example
// Parent class
// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
//     introduce() {
//         console.log(`Name: ${this.name}`);
//         console.log(`Age: ${this.age}`);
//     }
// }
// class Student extends Person {
//     study() {
//         console.log(`${this.name} is studying`);
//     }
// }
// const s1 = new Student("Rahul", 21);
// s1.introduce();
// s1.study();
////Q-4
// class Furniture{
//     materialInfo(){
//         console.log("Made of wood")
//     }
// }
// class Chair extends Furniture{
//       hasArmrest(){
//         console.log("standess stel");
//       } 
// }
// const f1=new Chair();
// f1.materialInfo();
// f1.hasArmrest();
////Q-5
// Parent Class
// class Account {
//     constructor(username, email) {
//         this.username = username;
//         this.email = email;
//     }
// }
// class PremiumAccount extends Account {
//     constructor(username, email, subscriptionPlan) {
//         super(username, email);
//         this.subscriptionPlan = subscriptionPlan;
//     }
// }
// let user1 = new PremiumAccount(
//     "Vedika",
//     "vedika@gmail.com",
//     "Premium"
// );
// console.log("Username:", user1.username);
// console.log("Email:", user1.email);
// console.log("Subscription Plan:", user1.subscriptionPlan);
////4. Method Overriding
////Q-1
// class MediaPlayer {
//     play() {
//         console.log("Playing media...");
//     }
// }
// class VideoPlayer extends MediaPlayer {
//     play(){
//         console.log("Playing video with subtitles");
//     }
// }
// const v = new VideoPlayer();
// v.play();
////Q-2
// class NotificationService {
//     send(){
//         console.log("Sending notification");
//     }
// }
// class PushNotification extends NotificationService {
//     send(){
//         super.send;
//         console.log("Push notification delivered");
//     }
// }
// const n = new PushNotification();
// n.send();
////Q-3
////Example:
// class Animal {
//     sound() {
//         console.log("Animal makes a sound");
//     }
// }
// class Dog extends Animal {
//     sound() {
//         console.log("Dog barks");
//     }
// }
// const d1 = new Dog();
// d1.sound();
////Q-4
// class Transport{
//     move(){
//       console.log("hello gyes!");
//     }
// }
// class train extends Transport{
//      move(){
//         console.log("hello class!")
//      }
// }
// class Airplane extends Transport{
//     move(){
//         console.log("hello dued!")
//     }
// };
// const d1=new train();
// const d2=new Airplane();
// d1.move();
// d2.move();
////Q-5
// Parent Class
class Report {
    generate() {
        console.log("Generating Report...");
    }
}
class PDFReport extends Report {
    generate() {
        super.generate();
        console.log("PDF Report Generated");
    }
}
class ExcelReport extends Report {
    generate() {
        super.generate();
        console.log("Excel Report Generated");
    }
}
let pdf = new PDFReport();
let excel = new ExcelReport();
pdf.generate();
excel.generate();