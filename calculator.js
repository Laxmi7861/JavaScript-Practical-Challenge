
const calculatorName = "Smart Calculator";

let firstNumber = 20;
let secondNumber = 10;

// Subtraction
const subtract = function(a, b) {
    return a - b;
};

// Multiplication
const multiply = function(a, b) {
    return a * b;
};

// Division
const divide = function(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
};

// Addition called before declaration
var additionResult = add(firstNumber, secondNumber);

var subtractionResult = subtract(firstNumber, secondNumber);
var multiplicationResult = multiply(firstNumber, secondNumber);
var divisionResult = divide(firstNumber, secondNumber);

// Display results
console.log("Calculator:", calculatorName);

console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);

console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);

// Addition Function Declaration
function add(a, b) {
    return a + b;
}



