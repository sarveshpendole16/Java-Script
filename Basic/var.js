const accId = 468327;
let accName = "John Doe";
let accBalance = 1000.50;
let accCity = "New York";

console.table({ accId, accName, accBalance, accCity });

//accId = 123456; // This will throw an error because accId is a constant and cannot be reassigned.
accName = "Jane Smith"; // This will work because accName is a let variable and can be reassigned.
console.table({ accId, accName, accBalance, accCity });

/*
use only const for variables that should not be reassigned, and use let for variables that may need to be reassigned later.
not var beacuse var is function-scoped and can lead to unexpected behavior in larger codebases.
*/ 