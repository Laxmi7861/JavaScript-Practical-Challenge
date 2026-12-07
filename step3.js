var result1 = 30;
let result2 = 10;
const result3 = 200;

console.log(result1, result2, result3);

result1 = 50;
result2 = 20;

console.log("After reassignment:");
console.log(result1, result2, result3);

// var can be redeclared
var result1 = 60;

// let and const cannot be redeclared
// let result2 = 40;

// const cannot be reassigned
// result3 = 500;