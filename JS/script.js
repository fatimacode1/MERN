//PART - A | Variable Declaration and Data Types

// Problem 1 - Create Variables

let fName = "Fatima";
let age = 20;
let isStudent = true;
let favColor = "Black";
let siblings = 2;

//Problem 2 - Type Checking
console.log(typeof fName); //string
console.log(typeof age); //number
console.log(typeof isStudent); //boolean
console.log(typeof favColor); //string
console.log( typeof siblings); //number

//Problem 3 - Undefined vs Null

let score;
console.log(score); //undefined (light) 
console.log( typeof score); //undefined

let winner = null;
console.log(winner); //null
console.log(typeof winner); //object

// undefined means the variable is declared but no value is assigned to it.
// null means the variable is intentionally set to no value.

// Problem 4 - Strings

let firstName = "Fatima";
let lastName = "Ahmed";
let fullName = firstName + " " + lastName;
console.log(fullName);

// Problem 5 - Type Conversion
// Prediction 
// 53
// string

let a = "5";
let b = 3;
let result = a + b;
console.log(result); //53
console.log(typeof result); //string

// This happened because "5" is a string.
// When + is used with a string, JavaScript converts 3 to a string and performs string concatenation.
// ---------------------------------------------------
// + is a special operator, if either value is a string, it performs string concatenation, unlike other operators which perform numeric operations if possible.

// + is a special operator in JavaScript.
// It performs addition when both values are numbers,
// and string concatenation when either value is a string.
// ----------------------------------------------------


// PART - B - ARITHMETIC OPERATIONS

// Problem 6 - Basic Calculator

let num1 = 45;
let num2 = 12;

console.log( num1 + num2); //57
console.log( num1 - num2); //33
console.log( num1 * num2); //540
console.log( num1 / num2); //3.75
console.log( num1 % num2); //9

// Problem 7 - Temperature Converter

let celsius = 25;
let fahrenheit = (celsius * 9/5) + 32

console.log(`25°C is equal to ${fahrenheit} °F`); //77 °F

// Problem 8 - Circle Calculations

let radius = 7;


let circumference = 2 * Math.PI * radius;
let area = Math.PI * radius * radius;

console.log(circumference.toFixed(2));
console.log(area.toFixed(2));


// Problem - 9 - Shopping Bill

let notebooks = 3 * 45;
let pens = 2 * 15;
let backpack = 850;

let subtotal = notebooks + pens + backpack;
let discount = subtotal * 0.10;
let finalTotal = subtotal - discount;

console.log(subtotal);
console.log(discount);
console.log(finalTotal);

// Problem 10 - Even or Odd

let number = 17;
if (number % 2 === 0) {
    console.log(`${number} is even`);
    
} else {
    console.log(`${number} is odd`);
    //17 is odd
}

// PART - C | OPERATOR PRECEDENCE

// Problem  11 - Predict Output

//BODMAS - BRACKET OF DIVISION MULTIPLICATION ADDITION SUBTRACTION

// (a) 

// prediction - 20
/// actual output - 20 

let resul1 = 10 + 5 * 2;
console.log(resul1);

// (b)

// prediction - 30
/// actual output - 30

let result2 = (10 + 5) * 2;
console.log(result2);

// (c)

// prediction - 35
// did multiply by mistake instead of plus
/// actual output - 11 

let result3 = 20/4 + 3 * 2;
console.log(result3);

// (d)

// prediction - 13
/// actual output - 13

let result4 = 2 ** 3 + 5;
console.log(result4);


// (e)

// prediction - 9.2
// forgot bracket is given the first priority
/// actual output - 6

let result5 = (8 + 2) / 5 * 3;
console.log(result5);

// Problem 12 - Fix the Expression 

let result6 = (10 + 20) * 5 / 3;

// Problem 13 - Formula 

let finalResult = ((15 + 5) * 3 - 10) / 4;
console.log(finalResult);

//Part D - Assignment Operators

//Problem 14 BanK Account

let balance = 5000;
console.log(balance);

balance += 15000;
console.log(balance);

balance -= 8000;
console.log(balance);

balance += 5000;
console.log(balance);

balance -= 3000;
console.log(balance);

// Problem 15 - Compound Interest























