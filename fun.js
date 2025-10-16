// // //  order function // place callback function
// // function order(place){

// //     setTimeout(() => {
// //         place((wait)=>{
// //             setTimeout(() => {
// //               console.log("your order is placed")
// //         }, 2000);
// //             wait((dough)=>{
// //                 setTimeout(() => {
// //                        console.log("wait for 30 mint")  
// //                 }, 3000);
// //                 dough((topping)=>{
// //                     setTimeout(() => {
// //                           console.log("your pizza dough is ready.")
// //                     }, 4000);
// //                     topping((ready)=>{
// //                         setTimeout(() => {
// //                             console.log("Your pizza topping is ready")
// //                         }, 5000);
// //                         ready((deliver)=>{
// //                             setTimeout(() => {
// //                             console.log("your pizza is ready")   
// //                             }, 6000);
// //                             deliver(()=>{
// //                                 setTimeout(() => {
// //                                 console.log("pizza deliver to customer.")                                
// //                                 }, 7000);
// //                             })
// //                         })
// //                     })
// //                 })
// //             })
// //         })
// //     }, 1000);
// // }

// // order((step1)=>{
// //     console.log("Please place your order");
// //     step1((step2)=>{
// //         step2((step3)=>{
// //             step3((step4)=>{
// //                 step4((step5)=>{
// //                     step5((step6)=>{
// //                         step6((step7)=>{
// //                             step1(()=>{

// //                             })
// //                         })
// //                     })

// //                 })
// //             })

// //         })
// //     })
    
// // })






// // order(((step1)=>{
// //     console.log("please place your order");
// //     step1((step2)=>{
// //         step2((step3)=>{
// //             step3((step4)=>{
// //                 step4((step5)=>{
// //                     step5((step6)=>{
// //                         step6(()=>{
// //                         })
// //                     })
// //                 })
// //             })
// //         })

// //     })
    
// // }))


// function insertCard(card){
//     setTimeout(()=>{
//         card((pin)=>{
//             setTimeout(() => {
//                 console.log("pin entered");
//             }, 2000);
//             pin((amount)=>{
//                 setTimeout(() => {
//                     console.log("Amount selected");
//                 }, 3000);
//                 amount(()=>{
//                     setTimeout(() => {
//                         console.log("amount received");    
//                     }, 4000);
//                 })
//             })
//         })
    
//     })
// }

// insertCard((step1)=>{
//     setTimeout(() => {
//         console.log("card inserted");  
//     }, 1000);
//     step1((step2)=>{
//         step2((step3)=>{
//             step3(()=>{
//             })
//         })
//     })
// })

// let callback = function afterGreet() {
//     console.log("How are you?");   
// }

// callback()



// // function greet(name, callback) {
// //                          //P1 
// //     console.log("hello", name);

// //     callback();
// //     print()
// // }

// // function afterGreet() {
// //     console.log("How are you?");
    
// // }

// // greet("ayesha", afterGreet)


// // async function getUsers() {
// //   const res = await fetch("https://jsonplaceholder.typicode.com/users");
// //   const data = await res.json();
// //   console.log(data);
// // }
// // getUsers();

// // function factorial(n) {
// //   if (n === 0) return 1;
// //   return n * factorial(n - 1);
// // }
// // console.log(factorial(5)); // Output: 120

// // function sumArray(arr, index = 0) {
// //   if (index >= arr.length) return 0;
// //   return arr[index] + sumArray(arr, index + 1);
// // }
// // console.log(sumArray([1, 2, 3, 4])); // Output: 10



// async function welcome() {
//   setTimeout(() => {
//     console.log("welcome to ATM!");
//   }, 2000);
//   verifyPIN()
// }

// async function verifyPIN() {
  
//     setTimeout(() => {
//      console.log("Verifying PIN...");
//      setTimeout(()=>{
//       console.log("Verified PIN");
//      },4000)
//        balanceinfo()
//       }, 3000);
    
// }

// async function balanceinfo() {

//     setTimeout(() => {
//       console.log("Fetching Account Balance");
//       setTimeout(() => {
//         console.log("Balance $3000");
//       }, 6000);
//      receiveAmt()
//   }, 5000);
 
// }

// async function receiveAmt() {

//    setTimeout(() => {
    
//     console.log("collect your cash!!");
//     exitMessage()
//   }, 7000);

// }

// async function exitMessage() {
//   setTimeout(() => {
//     console.log("thankyu for using our ATM");
//   }, 8000);
// }

// //delay()
// welcome();



// function fetchUserData(userId) {
//   return new Promise((resolve, reject) => {
  
//     if (userId === 1) {
//       setTimeout(() => resolve({ name: "Ali", age: 30 }), 1000);
//     } else {
//       reject("User not found");
//     }
//   });
// }

// fetchUserData(Math.floor(Math.random()*2+1))
//   .then(data => console.log("User Data:", data))
//   .catch(error => console.error("Error:", error));








// function doubleNumber(num) {
//   return new Promise((resolve, reject) => {
//     if (typeof num !== "number") return reject("Input must be a number");
//     resolve(num * 2);
//   });
// }

// doubleNumber("tyu")
//   .then(result => {
//     console.log("First Result:", result);
//     return doubleNumber(result);
//   })
//   .then(finalResult => {
//     console.log("Final Result:", finalResult);
//   })
//   .catch(err => console.error("Error:", err));








// function getWeather(city) {
//   return new Promise((resolve, reject) => {
//     if (city.toLowerCase() === "karachi") {
//       resolve("Sunny, 34°C");
//     } else {
//       reject("Weather data not available for this city");
//     }
//   });
// }

// async function showWeather() {
//   try {
//     const weather = await getWeather("Lahore");
//     console.log("Weather:", weather);
//   } catch (error) {
//     console.error("Error:", error);
//   }
// }

// showWeather();













// function readFile(fileName) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (fileName.endsWith(".txt")) {
//         resolve("File content: Hello from the file!");
//       } else {
//         reject("Unsupported file type");
//       }
//     }, 1500);
//   });
// }

// readFile("data.json")
//   .then(content => console.log(content))
//   .catch(err => console.error("File Error:", err));

