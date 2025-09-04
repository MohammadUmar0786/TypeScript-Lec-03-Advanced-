export{};
// Class continue:
class person {
    public name:string;
    private age:number;
    protected gender:string;

    constructor(name:string,age:number,gender:string){
        this.name = name;
        this.age = age;
        this.gender=gender;
    }
    greet():void{      
        console.log(`Hello ${this.name}`)
    }
}

// Employee class: which includes all above person class proprties + it's own proeprties also
// So, will use extends keyword same as using is interface.

class employee extends person {
    salary:number;

    constructor(salary:number,name:string,age:number,gender:string){
        super(name,age,gender);  // calling person class constructor by using super and passing all their properties.
        this.salary=salary
    }

    meet():void{
        console.log(this.name); // accessible as name is public 
       // console.log(this.age) // error=> not accessible as age is private
        console.log(this.gender); // no error => protected is used
    }
    greet():string{      
        let message = (`Hey ${this.name}`)
        return message
    }
}

const e1 = new employee(17999,"Rahul", 23, "male");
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

function value<T>(a:T):T{
    return a
}

/* <T>=> Template where type will be their inside it & change acc to our value, 
and we are using it in a:T for variable type and :T for return type.
can write any letter in place of T.*/

console.log(value(10));
console.log(value("Rahul"));
console.log(value(true));
console.log(value([1,2,3]));

// Generic in with interface(In obj):
// Example 01
interface human<T>{
    name:string,
    age:number,
    id:T
}

const h1:human<number> = {
    name:"Rahul",
    age:21,
    id:101
}

const h2:human<string> = {
    name:"Ajay",
    age:22,
    id:"101"
}

console.log(h1,h2);

// Example 02:can use multiple generics also:-

interface Human<T,U>{
    name:string,
    age:number,
    id:T,
    salary:U,
}

const H1:Human<number,number> = {
    name:"Ajay",
    age:24,
    id:101,
    salary:33580
}

const H2:Human<string,string> = {
    name:"Vijay",
    age:25,
    id:"102",
    salary:"34580"
}
console.log(H1,H2);