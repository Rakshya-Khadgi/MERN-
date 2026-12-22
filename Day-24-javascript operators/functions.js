console.log("Functions in JavaScript");


//function  ->   breaking down into small modules to perform any specific tasks.
//resuable codes.

//Types of Function:
//1. function statement
//2. function expression
//3. Fat Arrow Function/Arrow Function



//Function Statement
//Multiplication
function mul(a, b) {
    console.log(a * b)
}
mul(4, 4)
mul(4, 9)
mul(0, 4)
mul(4, 6)
mul(5, 4)
mul(8, 4)
mul(4, 3)

//Addition
function add(a, b) {
    console.log(a + b)
}
add(4, 4)
add(4, 9)
add(0, 4)
add(5, 4)
add(0, 4)
add(5, 4)

//Function statement
function call() {
    console.log("function statement")
}
call()

//Function Expression


let hello = function() {
    console.log("Function Expression")
}
hello()


//Fat Arrow Function

let fn = () => {
    console.log("Arrow Function")
}
fn()

//Parameter and Arguments

//Declaring a function
let sum = (a, b) => { //(a,b)-> parameters
        console.log(a + b)
    }
    //calling the function
sum(4, 5) //(4,5)->arguments


let game = (user1, user2) => {
    if (user1 === user2) return "draw";
    else if (user1 === "rock" && user2 === "scissor") return "User1 won";
    else if (user1 === "scissor" && user2 === "paper") return "User1 won";
    else if (user1 === "paper" && user2 === "rock") return "User1 won";

    return "User2 won";
};

//Calling the function

let b = game("rock", "rock");
console.log(b)

//Can run multiple times
console.log(game("rock", "scissor"));
console.log(game("scissor", "scissor"));
console.log(game("paper", "scissor"));
console.log(game("rock", "paper"));
console.log(game("paper", "rock"));

//Write a function to find out whether the given number is odd or even.

let oddEven = (a) => {
    if (a % 2 === 0) return `${a} is a Even Number`
    return `${a} is a Odd Number`
}
console.log(oddEven(36))
console.log(oddEven(39))

//Rest and Spread  operators
//rest operator(...)  -> doesnot need to write multiple variable (can print multiple values using single variable)
let data = (...x) => {
    console.log(x)
}
data(1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 3, 5, 6, )


//to put some values outside
let data1 = (c, d, ...x) => {
    console.log(c, d, x)
}
data1(1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 3, 5, 6, )

// ... - > if it is inside function then -> (rest operator)
// ... -> if it is inside array/object then ->(spread operator)

//first class function
//higher order function
//pure and impure function
//closure
//lexical scoping
//IIFE(Immediately Invoked Function Expression)
let hello2 = (() => { //IIFE
        console.log("Hello from fat arrow function")
    })()
    //no need to call function separately

//function statement
let data2 = (function hello3() {
    console.log("From Hello3")
})()


//first order function -> yesto function jasma chai argument bata aro function paass hunxaa

let fn1 = (a) => {
    console.log(a)
    a()
}
fn1(() => {
    console.log("I am First Order Function")
})

//Higher Order Function  -> yesto function jasma chaii ya ta function return garxa ya ta argument bata function pass garxaa(either returns a function or pass a function through argument)

let fn2 = (a) => {
    return function hello() {
        console.log("I am from higher order function")
    }
}
fn2()()

//closure ->  main function vitra child function ra tyo child function le main function ko kunai variable access garxa vani tyo ho closure

let fn3 = () => {
    let a = 90

    return function child() {
        console.log(a)
    }
}
fn3()()

//hoisting in function
first()

function first() {
    console.log("Function Statement")
}


//Gives error


// second()
// let second = function() {
//     console.log("Function Expression")
// }


// third()
// let third = () => {
//     console.log("Arrow Function")
// }