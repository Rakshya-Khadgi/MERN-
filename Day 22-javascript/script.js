// Methods to print in JS
// 1.
console.log("this is the 1St day of js")
console.log("hey! there")


// 2.
// alert("this is alert message...")


// for comment(ctrl + /)

// data types in js:
//number,string,boolean,object,null,undefined

// Example
// to see which datatype (typeof)
console.log(123) //number
console.log(typeof(123))


console.log("This is String") //string
console.log(typeof("This is String"))

console.log(true) //boolean
console.log(false) //boolean
console.log(typeof(false))


console.log({ //object
    "name": "rakshya",
    "age": "20",
})

console.log(typeof({
    "name": "rakshya",
    "age": "20",
}))



// repl
// r- read
//e->evaluate
//p->print
//l->loop


//Variable->
//1. It is just like a container that holds the value or data in it.
// 2.  It is the chunks of the memory location that stores the data or value.

// to print multiple times
let a = "Hello this is the first js day, and we are learning about the variable in js."

console.log(a)
console.log(a)
console.log(a)
console.log(a)
console.log(a)

//(Shift+alt+downarrow  ->  too paste down)
let b = 10
console.log(b)
console.log(b)
console.log(b)
console.log(b)
console.log(b)
console.log(b)
console.log(b)


// second word 1st letter capital(camelcase)
// should not be white space
let firstNameAndLast = "rakshya"
console.log(firstNameAndLast)

// Rules for naming variable names;

// 1. variable name should not start with any number   (eg:1hello,3b)
// 2. variable names should not contains any special characters   (eg: @,#,*,%,$ etc)
// 3. variable name can starts with alphabet or underscores.  (eg:hello,_hi,_box)
// 4. white spaces are not valid while declaring variable.  (eg:first name, last name)



// let,var,const  -> to declare variable
var x = 123
let y = 20
const z = 30

//To update existing valuee(only for let and var not const)
x = 10
y = 9

// Constant value cannot be changed
const pi = 3.14
console.log(pi)

// Here (,) gives the extra space in between whereas (+) doesnot gives the extra space.
console.log("var->", x)
console.log("let->" + y)
console.log("const->", z)

// var a = 20  -> re-declare variable is allowed in var
//let b = 30 ->re-declare variable is not allowed in let



//var use garera 2 choti eutai variable use garnaa pauxaa   (eg: var a=20, var a=20)
//let use garera 2 choti eutai variable use garnaa paudaina   (eg: let a=20, let a=20)


//declaration and initialization

let hello //declaration
hello = 10 //initialization


//Functional and block Scope

//var -> functional scope
//let,const ->block scope {}

//block scope
let num = 200

{
    let num = 100
    console.log(num)
}
console.log(num)


function sum() {
    {
        var sum1 = 10;
        console.log("Inside Block :", sum1)

    }
    console.log("Outside Block :", sum1)

}
sum();
// console.log("Outside Function :", sum1)

//Hoisting

console.log(good)
var good = 300 //hoisted

console.log(good1)
let good1 = 500 //not hoisted







//var,let,const difference

//var -> 1. re-declare variable is allowed in var
//2. Functional scope
//3. hoisted

//let -> 1. re-declare variable is not allowed inlet
//2. Block Scope
//3. not hoisted


//const ->1.It doesnot allow to change data/value
//2. Block scope
//3. not hoisted