export {} 

// Array of objects
interface people{name:string,age:number};
const arr:people[] = [{name:"rahul",age:24},{name:"ajay",age:25}];

// Someone asked this doubt in live lec:
// How can we write a Array of objects using 2 or more different name interfaces:
// (Same name interface auto merge ho jate h as we discussed)

interface person{name:string,age:number};
interface person1{gender:string,married:boolean};

const obj:(person | person1)[] = [{name:"Umar",age:23,gender:"male",married:false}];

// Functions => parameter type mandatory, return type optional to mention.
                          // return type
function calculate(a:number):number{
    console.log(a);
    return a+10;
}

console.log(calculate(5));

// If no return statement => void return type

function greet(name:string,marks:number):void{
    console.log(name,marks);
}
greet("Umar",75);

// default paramter
function meet1(name:string = "Umar"){
    console.log(name);
}
meet1(); // no need to pass paramter as we are using default paramter.
meet1("Sameer"); // If not want default paramter.

// optional paramter
function meet2(person?:string){
    console.log(person || "Mohan");
}
meet2("Sohan"); // isme pass kr diya para.
meet2() // isme nhi kra, as using ? => optional paramter, kro yha na kro mention para,
// but, saath me upar hume 

// Arrow fn
let sum = (a:number,b:number):number=>{
    return a+b
}
console.log(sum(2,3));

// Callback fn=> mandatory to mention para type and return type also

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

// Rest paramter:
function total(...arr:number[]){
    let sum:number = 0;
    arr.forEach((value:number)=>sum = sum+value); // foreach don't return anything, that's why not used return.
    console.log(sum);
};
total(3,7,15,44,71,111,786);







