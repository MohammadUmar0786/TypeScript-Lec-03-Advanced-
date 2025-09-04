"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let p1 = {
    name: "Rahul",
    age: 21,
    // aadhar optional (Not mandatory)
};
// Partial utility:To make all fields optional
const obj1 = {
    name: "Umar",
    age: 23,
    gender: "male"
};
// Left balance & married filed, no error as we have used partial utility.
// Required utility: To make all field mandatory
const obj2 = {
    name: "Sameer",
    age: 20,
    gender: "male",
    balance: 78600,
    married: false
}; //If miss any filed to fill, then error occurs
// Readonly utility: can't change field(variable) value once filled + mandatory field all
const obj3 = {
    name: "Rohit",
    age: 28,
    gender: "male",
    balance: 78600,
    married: false
};
;
const E1 = {
    name: "Rahul",
    age: 27,
    gender: "male",
    id: 101,
    salary: 30000,
    married: false
};
console.log(E1);
const C1 = {
    name: "Salman Khan",
    gender: "male",
    WhichMovie: "Bollywood"
};
console.log(C1);
//# sourceMappingURL=index.js.map