export {} 
// Let's continue that interface concept:

interface person {
    name:string,
    age:number,
    aadhar?:number   // ?=> To make this value optional
}

let p1:person = {
    name:"Rahul",
    age:21,
    // aadhar optional (Not mandatory)
}

// Utility type obj example:

interface BankCustomer {
    name:string,
    age:number,
    balance:number,
    gender:string,
    married:boolean
}

// Partial utility:To make all fields optional
const obj1:Partial<BankCustomer> = {
    name:"Umar",
    age:23,
    gender:"male"
} 
// Left balance & married filed, no error as we have used partial utility.

// Required utility: To make all field mandatory
const obj2:Required<BankCustomer> = {
    name:"Sameer",
    age:20,
    gender:"male",
    balance:78600,
    married:false
}  //If miss any filed to fill, then error occurs

// Readonly utility: can't change field(variable) value once filled + mandatory field all
const obj3:Readonly<BankCustomer> = {
    name:"Rohit",
    age:28,
    gender:"male",
    balance:78600,
    married:false
}

// Extend keyword --> Use with interface only:

interface human {
    name:string,
    age:number,
    gender:string
};

//Extend keyword use to inherit/extend property from a obj
interface employee extends human{
        id:number,
        salary:number,
        married:boolean
}
// Can make any number of obj using extends keyword
interface celebrity extends human{
    BankBalance:number,
    WhichMovie:string
}

const E1:employee = {   // Just uses normal interface without any utility,so all filed are mandatory.
    name:"Rahul",
    age:27,
    gender:"male",
    id:101,
    salary:30000,
    married:false
}
console.log(E1);

const C1:Partial<celebrity> = { // Uses partial utility in interface while making obj
    name:"Salman Khan",
    gender:"male",
    WhichMovie:"Bollywood"
}
console.log(C1);