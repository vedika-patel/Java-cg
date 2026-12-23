////Section A: Conceptual Questions (Write answers in your own words)
////Q-1
//// example:for sycn
// console.log("Program started");
// let start = Date.now();
// while (Date.now() - start<3) {
//   console.log("Task completed")
// }
// console.log("Program ended");
///examle: for Ansycn
// console.log("start");
// setTimeout(()=>{
//     console.log("End")
// },3000);
// console.log("load...")
/////Q-2
////blocking behaviour is  load the website .
////Q-3
/////becuse of asynchronous is the real life ATM mechin related
// console.log("process started");
// setTimeout(()=>{
//     console.log("process completed")
// },5000);
// console.log("loding documents..");
////Q-4
// console.log("A");
// setTimeout(() => {
//   console.log("B");
// }, 0);
// console.log("C");
// setTimeout(() => {
//   console.log("D");
// }, 1000);
// console.log("E");
////A-C-E-B-D
////Q-5
////Ans=start-end-timeout-2--timeout-1;
// console.log("Start");

// setTimeout(() => {
//   console.log("Timeout 1");
// }, 2000);

// setTimeout(() => {
//   console.log("Timeout 2");
// }, 1000);

// console.log("End");
////Q-6
// function message(){
//     console.log("Program Started");
//     console.log("Step 1 completed");
//     console.log("Step 2 completed");
//     console.log("Program Ended");
    
// };
// message();
////Q-7
// console.log("Process Started");
// let time=Date.now();
// while(Date.now()-time<4000){
//      console.log("loading...")
// }
// console.log("Process Ended");
////Q-8
// console.log("Order Placed")
// setTimeout(()=>{
//    console.log("Food is being prepared")
// },2000);
// setTimeout(()=>{
//     console.log("Food is ready")
// },3000);
// console.log("You can continue browsing")
////Q-9
// let count=1;
// let timer=setInterval(() => {
//     console.log(count)
//     if(count==8){
//         clearInterval(timer)
//     }
//     count++;
// },1000);
////Q-10
// 1. Normal (synchronous) function
// function runSyncTask() {
//   console.log("Sync: Starting combined practice program.");
// }
// runSyncTask();
// // 2. One-time delayed execution with setTimeout
// setTimeout(() => {
//   console.log("Timeout: Runs once after 2 seconds.");
// }, 2000);
// // 3. Repeating execution with setInterval (stops after 3 runs)
// let count = 0;
// const intervalId = setInterval(() => {
//   count++;
//   console.log(`Interval: Execution ${count} of 3`);

//   if (count === 3) {
//     clearInterval(intervalId);
//     console.log("Interval: Stopped after 3 executions.");
//   }
// }, 1000);
////Q-11
// console.log("Checking result...");
// setTimeout(()=>{
//     console.log("Result fetched successfully")
// },3000);
// setTimeout(()=>{
// console.log("Marks: 85/100")
// },1000);
// console.log("Please wait while we fetch your result");