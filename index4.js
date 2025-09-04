"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Class continue:
class person {
    name;
    age;
    gender;
    constructor(name, age, gender) {
        this.name = name;
        this.age = age;
        this.gender = gender;
    }
    greet() {
        console.log(`Hello ${this.name}`);
    }
}
// Employee class: which includes all above person class proprties + it's own proeprties also
// So, will use extends keyword same as using is interface.
class employee extends person {
    salary;
    constructor(salary, name, age, gender) {
        super(name, age, gender); // calling person class constructor by using super and passing all their properties.
        this.salary = salary;
    }
    meet() {
        console.log(this.name); // accessible as name is public 
        // console.log(this.age) // error=> not accessible as age is private
        console.log(this.gender); // no error => protected is used
    }
    greet() {
        let message = (`Hey ${this.name}`);
        return message;
    }
}
const e1 = new employee(17999, "Rahul", 23, "male");
console.log(e1.greet()); // employee wala greet fn chalega, not person one, override ho jaayega.
console.log(e1.name); // accessible, no error
//console.log(e1.age): // not accessible as private
//console.log(e1.gender); // not accessible as protected
// Generic:template in fn:-
// In normal fn=. we have to define all the types using | union while callling a fn
//function value(a:(number|string|boolean|number[])):(number|string|boolean|number[]){
//    return a;
//};
// Using generic in fn give us power to not write fn in above messy way
/* generic have template which means all that type will be stored in the template acc to
the value which we passing while calling taht fn */
// Use generic: template in fn:-
function value(a) {
    return a;
}
/* <T>=> Template where type will be their inside it & change acc to our value,
and we are using it in a:T for variable type and :T for return type.
can write any letter in place of T.*/
console.log(value(10));
console.log(value("Rahul"));
console.log(value(true));
console.log(value([1, 2, 3]));
const h1 = {
    name: "Rahul",
    age: 21,
    id: 101
};
const h2 = {
    name: "Ajay",
    age: 22,
    id: "101"
};
console.log(h1, h2);
const H1 = {
    name: "Ajay",
    age: 24,
    id: 101,
    salary: 33580
};
const H2 = {
    name: "Vijay",
    age: 25,
    id: "102",
    salary: "34580"
};
console.log(H1, H2);
//# sourceMappingURL=index4.js.map