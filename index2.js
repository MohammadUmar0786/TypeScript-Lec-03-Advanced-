"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
;
const arr = [{ name: "rahul", age: 24 }, { name: "ajay", age: 25 }];
;
;
const obj = [{ name: "Umar", age: 23, gender: "male", married: false }];
// Functions => parameter type mandatory, return type optional to mention.
// return type
function calculate(a) {
    console.log(a);
    return a + 10;
}
console.log(calculate(5));
// If no return statement => void return type
function greet(name, marks) {
    console.log(name, marks);
}
greet("Umar", 75);
// default paramter
function meet1(name = "Umar") {
    console.log(name);
}
meet1(); // no need to pass paramter as we are using default paramter.
meet1("Sameer"); // If not want default paramter.
// optional paramter
function meet2(person) {
    console.log(person || "Mohan");
}
meet2("Sohan"); // isme pass kr diya para.
meet2(); // isme nhi kra, as using ? => optional paramter, kro yha na kro mention para,
// but, saath me upar hume 
// Arrow fn
let sum = (a, b) => {
    return a + b;
};
console.log(sum(2, 3));
// Callback fn=> mandatory to mention para type and return type also
// Way 1 => callback as parameter:(type callback) => return type
function placeOrder(num, callback) {
    const amount = num + 10;
    callback(amount);
}
placeOrder(20, (amount) => {
    console.log(amount);
});
function OrderPlace(num, callback) {
    const multi = num * 10;
    callback(multi);
}
;
OrderPlace(10, (multi) => {
    console.log(multi);
});
// Rest paramter:
//Way 01
function total(...arr) {
    let sum = 0;
    arr.forEach((value) => sum = sum + value); // foreach don't return anything, that's why not used return.
    console.log(sum);
}
;
total(3, 7, 15, 44, 71, 111, 786);
//# sourceMappingURL=index2.js.map