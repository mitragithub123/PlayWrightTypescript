// Var allows re-declaration
// Let and const don't allow re-declaration
var city="BBSR";
var city="CTC";
console.log(city); // CTC
// This is the problem in re-declaration
// So we don't use var (No type safety)

let country="India";
//let country="Russia"; // Not allowed

const planet="Earth";
//const planet="Mars"; // Not allowed
