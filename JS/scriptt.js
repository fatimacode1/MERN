// Problem 1 

let fName = "Fatima"; // string
let age = 21;  // number
let isStudent = true; // boolean
let favColor = "Black"; // string
let siblings = 2; // number

// Problem 2
console.log(typeof fName); // string
console.log(typeof age); // number
console.log(typeof isStudent); // boolean
console.log(typeof favoriteColor); // string
console.log(typeof siblings); // number

// Problem 3
let score;
console.log(score); // undefined
console.log(typeof score); // undefined

let winner = null;
console.log(winner); // null
console.log(typeof winner); // object

// undefined means variable is declared but no value
// null means and empty value

// Problem 4
let first = "Fatima";
let last = "Ahmed";
let fullname = first + " " + last;

console.log(fullname); // Fatima Ahmed

// Problem 5
//"53"
// string

let a = "5";
let b = 3;
let result = a + b;

console.log(result);        // "53"
console.log(typeof result); // string



// Problem 6 

let num1 = 45;
let num2 = 12;

console.log("Sum:", num1 + num2); // 57
console.log("Difference:", num1 - num2); // 33
console.log("Product:", num1 * num2); // 540
console.log("Quotient:", num1 / num2); // 3.75
console.log("Remainder:", num1 % num2); // 9

// Problem 7 
let celsius = 25;
let fahrenheit = (celsius * 9/5) + 32;

console.log("25°C is equal to " + fahrenheit + "°F");
// 25°C is equal to 77°F


// Problem 8 
let radius = 7;

let circumference = 2 * Math.PI * radius;
let area = Math.PI * radius * radius;

console.log("Circumference:", circumference.toFixed(2)); // 43.98
console.log("Area:", area.toFixed(2));                    // 153.94


