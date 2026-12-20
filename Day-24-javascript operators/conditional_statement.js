console.log("Conditional Statement in JavaScript")

//if else
//if else if
//return statement/early return
//ternary operator ?
//switch
//break


//syntax
//if(condition is true){
//statement
//}else{
//statement(if condition is false)
//}

//1.if else
//example 1
let age = 3
if (age >= 18) {
    console.log("You are eligible to vote because your age is.", age)
} else {
    console.log("Your are not eligible to vote because your age is.", age)
}


//example 2
let num1 = 55

if (num1 % 5 == 0 && num1 % 11 == 0) {

    console.log(`${num1} can be divisible by 5 and 11`)
} else {
    console.log(`${num1} cannot be divisible by 5 and 11`)
}


//2.if else if

//90+  ->A+
//80+  ->A
// 70  -> B
//60 ->C

//Example 1


let marks = 68
if (marks >= 92) {
    console.log("A+")
} else if (marks >= 79) {
    console.log("A")
} else if (marks >= 69) {
    console.log("B")
} else if (marks >= 59) {
    console.log("C")
} else {
    console.log("Fail")
}

// Example using return statement

// let mark = 80
// if (mark >= 92) return console.log("A+")
// else
// if (mark >= 79) return console.log("A")
// else if (mark >= 69) return console.log("B")
// else if (mark >= 59) return console.log("C")
// return console.log("Fail")


//3. return/early return
//no need to write else part
let age1 = 50

if (age1 >= 18) return console.log(`You are eligible to vote because you age is ${age1}.`)
return console.log(`You are not eligible to vote because you age is ${age1}.`)

//return paxi ko code chaldainaa/output dekhaudainaa