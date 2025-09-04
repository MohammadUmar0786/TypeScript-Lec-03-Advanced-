<!-- Interface optional keyword-->
=> We can make any field optional also in a object using interface.
=> ? symbol use before defining type of any variable to make that variable filed optional
=> Example:
interface Person {
    name:string,
    age:number,
    aadhar?:number
}

const obj1:Person = {
    name:"Rohit",
    age:27,
    // Aadhar is optional to use
}

<!-- Utility Types for Objects using Interfaces -->
1. Partial<Person> => All properties of obj becomes optional to use
2. Required<Person> => All properties are mandatory to fill
3. Readonly<Person> => The all peroperties can be only read, can't change value of them (write option is not available) + all field mandatory to fill

<!-- Extend Kewyord -->
=> Use with interface only to inherit a obj property and use in another obj.

interface human {
    name:string,
    age:number,
    gender:string
};

interface employee extends human{
        id:number,
        salary:number,
        married:boolean
}

<!-- Array of objects -->
Example:
interface people{name:string,age:number}; 
const arr:people[] = [{name:"rahul",age:24},{name:"ajay",age:25}] => arr having people type obj

<!-- How to use different name interface here in Array of objects -->
interface person{name:string,age:number};
interface person1{gender:string,married:boolean};

const obj:(person | person1)[] = [{name:"Umar",age:23,gender:"male",married:false}];

<!-- Function -->
=> Mandatory to mention parameter or argument type in fn, otherwise
it treat as "any type", and we know that any type is danger for us as it behaves like same as in js.
=> Optional to mention return type

=> Example:
function calculate(a:number):number{
    console.log(a);
    return a+10;
}
console.log(calculate(5));

=> If no return statement => void return type

function greet(name:string,marks:number):void{
    console.log(name,marks);
}
greet("Umar",75);

<!-- Paramters in function -->

# default paramter:
function meet1(name:string = "Umar"){
    console.log(name);
}
meet1(); // no need to pass paramter as we are using default paramter.
meet1("Sameer"); // If not want default paramter.

# optional paramter:
function meet2(person?:string){
    console.log(person || "Mohan");
}
meet2("Sohan"); // pass para value
meet2() // not apss any vale as we using optional para

# Arrow function:
let sum = (a:number,b:number):number=>{
    return a+b
}
console.log(sum(2,3));

# Callback function=> mandatory to mention para. type and return type also

// Way 1 => callback as parameter:(type callback) => return type
function placeOrder(num:number,callback:(amount:number)=>void):void{
    const amount = num+10;
    callback(amount);
}

placeOrder(20,(amount)=>{
    console.log(amount)
})

// Way 2=> write type of callback para separate and then just use it direct
// (Same way in which we are defining obj fields)

type chill = (amount:number) => void    // just writing type of callback para in chill variable.
function OrderPlace(num:number,callback:chill){ 

    const multi = num*10;
    callback(multi);
};
OrderPlace(10, (multi)=>{
    console.log(multi)
});

# Rest paramter:
function total(...arr:number[]){
    let sum:number = 0;
    arr.forEach((value:number)=>sum = sum+value); // foreach don't return anything, that's why not used return.
    console.log(sum);
};
total(3,7,15,44,71,111,786);

<!-- Classes -->
=> A blueprint of an object
=> Use as same as we are using interface to define type of an object, here we also define type of values on an object
=> "Constructor" is used to assign value of varaible according to instance created in class by using "this" keyword, means value initlize krne ka kaam krta h in short bole toh.
=> "This" keyword is used to point instance of class, means variable type ko point krta h ki apni values iss instance jo bna h class m iss type ki hogi.

# Syntax: 
// Class create
class class_name {
    variable:variable_type;
    variable:variable_type;

   // Constructor create inside class
    Constructor(parameter1:type, para2..:type){
        this.variable = para1;
        this.variable = para2;

    } 
}
// Object create part:
const obj1 = new Person("Rohit",27);
const obj2 = new Person("Rahul",28);
console.log(obj1);
console.log(obj2);

<!-- New Keyword -->
=> New keyword se jo bhi banta h wo object h aur unko humesa heap m memory allocate hoti h, other things jo let, var, const keyword ki help se created hue unn sabko stack m memory milegi.

<!-- Private, public & protected keywords -->
=> These keywords will mention before any variable name in class while decalring their type & fn name also to make them private, public & protected acc to need.
=> Private means, those variable or fn will not be access directly outside that class.
=> Protected same as private.
=> Public means those can be access outside the class also.
=> In ts  we have all these keywords private, protected and public.
=> But, In js we have only public and private (private also introduced in 2022).

=> Use or importance of these keywords => To prevent accidentally changes in those variable or fn values outside the class.
=> To ensure important data to not be change accidentally.
=> People mostly same to protect from hacking but this is not the actuall reason.
=> If want to change the properties value then we can chnage it from inside that class itself, we can make a fn in that class and chnage the value inside it and return it and then just call that fn to access the changed value.

<!-- Diff btw private and protected -->
=> Private keyword properties or fn can not be accessible outside that class and also to any it's child inhertied class also, means no one can access them.
=> But, using protected we can access those proeprties, fn in there child class but not outside that parent or child class.
=> Hence, this is the major difference.

=> If there are same fn in parent and child and if we call the fn using obj which is created through child class then that fn will print, not parent one,
let fn name meet() in both class, so child one first check this fn in itself, if there is no meet fn there, then it will check that fn in parent class. otherwise if both have same fn then child one fn will override that parent one fn.
=> All public parent class properties can be only accessible using child class obj.

<!-- Inheritance in class -->
=> A child class can also inherit properties from parent class by using "extends" keyword same as we 
are doing in innterfaces.
=> "super" keyword is used to call the constructor of parent
=> super.method() is used to call parent class method or fn also from child class

<!-- Generic function => template -->
=> Syntax:
function fn_name<Template>(parameter:<Template>):<Template in return type>{
    return paramter;
}

Example:
function calculate<t>(a:<t>):<t>{
    return a;
}

console.log(calculate(10));
console.log(calculate("Rohit")); // no error
console.log(calculate(true));  // no error
console.log(calculate([1,2,3])); // no error

=> In general we write a fn in the following way:

function calculate(a:(number|string|boolean|array)):(number|string|boolean|array){
    retrun a;
}

=> This above genral normal way is not messy, and we have to mention each type, which is
also difficult to mention and not looks clean.
=> Hence, we have used generic way to create fn which uses a template. template is nothing it 
takes type inside it and chnage it according to value given and that template type will be
used in paramter type and return type. In this way we have not to mention each type separatly
and code also looks clean.

<!-- Generic in Interfaces (In obj) -->
=> We can use generic with interface also while craeting obj and their properties.
=> Means, we have to just mention <T> for template with interface and with that property which we want to treat as generic template.
=> Now, that property can be of any type while craeting obj as we have used <T>

For Example:
=> interface Person<T>{
    name:string,
    age:number,
    id:T
}

const obj1:Person<number>{
    name:"umar",
    age:23,
    id:101
}

const obj2:Person<string>{
    name:"rahul",
    age:25,
    id:"101"
}

<!-- We can use multiple generics also -->

For example:

interface Person<T,U>{
    name:string,
    age:number,
    id:T,
    salary:U
}

const obj1:Person<number,string>{
    name:"sameer",
    age:20,
    id:101,
    salary:50000
}

const obj2:Person<number,string>{
    name:"tarif",
    age:40,
    id:"102",
    salary:"70000"
}

<!-- THE END OF TYPESCRIPT -->






