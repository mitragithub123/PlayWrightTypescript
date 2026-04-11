// Hoisting: Variable access before initialization
// var: Not defined
// let, const: Not initialized

//console.log(a); //Variable 'a' is used before being assigned.
var a = 10;
console.log(a);

// console.log(b); //Block-scoped variable 'b' used before its declaration.
let b = 10;
console.log(b);

// console.log(c); //Block-scoped variable 'c' used before its declaration.
let c = 10;
console.log(c);
