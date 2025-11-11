// Q1 - Alert to show welcome message
alert("Welcome to my website");

// Q2 - Variable for storing name
var myName = "Imam Bux";
alert(myName);

// Q3 - Addition of two numbers
var num1 = parseInt(prompt("Enter a number:"));
var num2 = parseInt(prompt("Enter another number:"));
var sum1 = num1 + num2;
console.log("The sum of these two numbers is: " + sum1);

// Q4 - Legal and Illegal Variable Names
// Legal variable names
var firstName = "Imam"; // camelCase is allowed
var firstname = "Imam"; // all lowercase letters are allowed
var FIRSTNAME = "Imam"; // all uppercase letters are allowed
var name1 = "Imam"; // numbers can be used in between or end but not at the start
var useralert = "Imam"; // can use names similar to functions
var first$name = "Imam"; // $ is allowed
var first_name = "Imam"; // underscores are allowed

// Illegal variable names (examples commented out)
// var 1name = "Imam";      // you can't use number in the beginning
// var first name = "Imam"; // space is not allowed in the variable name
// var first-name = "Imam"; // you are not allowed to use mathematical operators in variable names
// var first&name = "Imam"; // you are not allowed to use special characters in variable names
// var (firstname) = "Imam"; // variables shouldn't be wrapped within brackets

// Q5 - Math expressions
var number1 = parseInt(prompt("Enter 1st number:"));
var number2 = parseInt(prompt("Enter 2nd number:"));

var sum = number1 + number2;
var difference = number1 - number2;
var product = number1 * number2;
var quotient = number1 / number2;

alert(
    "Sum: " + sum +
    " | Difference: " + difference +
    " | Product: " + product +
    " | Quotient: " + quotient
);

// Q6a - Check if a number is even or odd
var numberCheck = parseInt(prompt("Enter a number:"));
if (numberCheck % 2 === 0) {
    alert("Even");
} else {
    alert("Odd");
}

// Q6b - Pre/Post Increment & Decrement
var numIncrement = 5;
console.log("Initial number: " + numIncrement);

console.log("Post-increment (numIncrement++): " + numIncrement++); // shows 5, then increments to 6
console.log("After post-increment: " + numIncrement);

console.log("Pre-increment (++numIncrement): " + ++numIncrement); // increments first, then shows 7
console.log("After pre-increment: " + numIncrement);

console.log("Post-decrement (numIncrement--): " + numIncrement--); // shows 7, then decrements to 6
console.log("After post-decrement: " + numIncrement);

console.log("Pre-decrement (--numIncrement): " + --numIncrement); // decrements first, then shows 5
console.log("After pre-decrement: " + numIncrement);

// Q7 - Concatenating Text Strings
var firstNameInput = prompt("Enter your first name:"); // changed variable name to avoid reuse
var lastNameInput = prompt("Enter your last name:");
alert("Welcome " + firstNameInput + " " + lastNameInput);

// Q8 - Prompt for favorite color
var favColor = prompt("Enter your favourite color:");
alert(favColor + " is a really beautiful color!");

// Q9 - If statement: check number
var numCheck = parseInt(prompt("Enter a number:")); // changed variable name to avoid reuse
if (numCheck > 10) {
    alert("This number is greater than 10!");
} else {
    alert("This number is 10 or less!");
}

// Q10 - Comparison operators
var five = "5";
if (five == 5) {
    console.log("true"); // == just checks the value not the data type so this code will run although the var is string and we are comparing it to a number but still the code will run because the values are same
}
if (five === 5) {
    console.log("also true"); // === just the value and also the data types so this block of code won't run because the values are same but the data types are different that is the var is in string data type and we are comparing to an integer value
}

// Q11 - Grade Calculator
var marks = parseInt(prompt("Enter your marks out of 100:"));
if (marks >= 80) {
    alert("A Grade");
} else if (marks >= 60) {
    alert("B Grade");
} else if (marks >= 40) {
    alert("C Grade");
} else {
    alert("Fail");
}

// Q12 - Simple Calculator
var number1Input = parseInt(prompt("Enter first number:"));
var operator = prompt("Enter operator (+, -, *, /, %, ^):");
var number2Input = parseInt(prompt("Enter second number:"));

if (operator == "+") {
    alert(number1Input + number2Input);
} else if (operator == "-") {
    alert(number1Input - number2Input);
} else if (operator == "*") {
    alert(number1Input * number2Input);
} else if (operator == "/") {
    alert(number1Input / number2Input);
} else if (operator == "%") {
    alert(number1Input % number2Input);
} else if (operator == "^") {
    alert(Math.pow(number1Input, number2Input));
} else {
    alert("Invalid operator!");
}