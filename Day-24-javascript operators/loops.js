console.log("Loops in JS");
//for loop   -> normal one
//while
//do-while

//for in
//for of


//1.for loop   -> (when to stop)      kaa samma gayera rokini
//starting;ending;increment/decrement

for (let i = 1; i <= 100; i++) {
    console.log(i)
}


for (let i = 1; i <= 100; i++) {
    console.log("Have a good day!")
}


for (let i = 1; i <= 100; i++) {
    console.log(i, "Outstanding")
}


//Calculate the sum of all numbers from 1 to 100.
let sum = 0
for (let i = 1; i <= 100; i++) {
    sum = sum + i
}
console.log(sum)

//Print all even numbers between 1 and 50.


for (let i = 1; i <= 50; i++) {
    if (i % 2 == 0) {
        console.log(i)
    }
}
////Print all odd numbers between 1 and 50.

for (let i = 1; i <= 50; i++) {
    if (i % 2 != 0) {
        console.log(i)
    }
}

//2.while  ->  kaile samma jani/loop chalni
//Syntax:

// while (condition) {
//     //statement
// }


//infinite loop
// while (true) {
//     console.log("hello")
// }


let i = 1
while (i !== 10) {
    console.log(i)
    i++
}

//Palindrome

let sum1 = 0
let div
let mod
let num9 = 123 //try using 121
let copy = num9

while (num9 !== 0) {
    mod = num9 % 10
    sum1 = (sum1 * 10) + mod
    num9 = Math.floor(num9 / 10)
}
console.log(sum1)
if (sum1 == copy) {
    console.log("The number is palindrome");

} else {
    console.log("The number is not palindrome");

}