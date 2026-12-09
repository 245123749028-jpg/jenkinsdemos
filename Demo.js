const fs = require("fs");

console.log("Node JS Executed");

let a = 10, b = 20;
console.log("Add=" + (a + b));

fs.writeFileSync("demo.txt", "Hello from Node.js");

console.log("File created successfully");
