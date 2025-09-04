// Classes --> Use to create object
class Person{
    name:string;
    age:number;

    constructor(n:string,a:number){  // Can use same name & age also instead of n & a
        this.name = n;
        this.age = a;
    }

    // Can also write fn in class (No need to mention "function" in class):
    greet():void{      
        console.log(`Hello ${this.name}`)
    }

}
const obj1 = new Person("Rohit",27);
const obj2 = new Person("Rahul",28);
console.log(obj1);
console.log(obj2);
obj1.greet();

// Public, privated & protected keywords in class in TS (In Js there in only public):

class Human {

    public name:string;
    private age:number;
    protected gender:string;

    constructor(name:string,age:number,gender:string){
        this.name = name;
        this.age = age;
        this.gender=gender;
    }

//   private meet():number{
//        this.age = this.age+10; 
//        return this.age// change proeprty inside class only
//    }

    public meet2():number{
        this.age = this.age+10; 
        return this.age// change proeprty inside class only
    }
}
const h1 = new Human("Umar",20,"male");
console.log(h1.name); // Public is accessible outide the class
//console.log(h1.age); // erro=> private not accessible outide the class
//console.log(h1.gender); // error => protected  also not accessible outide the class
//console.log(h1.meet()); // private fn, can't accessible
console.log(h1.meet2()) // public fn, accessible
