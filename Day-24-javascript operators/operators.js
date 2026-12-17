console.log("Operators in JavaScript")

//1. Arithmetic operators
//2. Comparision operators
//3. Assignment operators
//4. Logical operators
//5. Unary Operators



//1. Arithmetic operators :
//+   Addition    (5+2=7)
//-   Subtraction   (5-2=3)
//*   Multiplication   (5*2=10)
//  /  Division       (5/2=2.5)
//  %   Modulo Division (5%2=1)
//**   Exponential/Power   (5**2=25)


//2. Comparision Operators:
// ==   Comparision/double is equal to
// ===  Strickly Comparision/tripple is equal to
// !=   not equal to
// !==  Strickly not equal to
// >    Less Than
// <    Greater Than
// >=   Less than and is equal to
// <=   Greater than and is equal to

a = 10
b = 10

console.log(a == b) //true

a = 20
b = 8

console.log(a == b) //false
console.log(9 % 2)
console.log(9 % 2 == 1) // true
console.log(9 % 2 == 0) //false

//== only checks value but === checks both value and type

//== (value matrai herxaa type herdainaa)
console.log(5 == '5') //true

//===(value ra type duitai herxaa)

console.log(5 === '5') //false


//!=

console.log(5 != 6)
    //(!= le string herdaina)
console.log(5 != '5')
    //(!== le string pani herxaa)
console.log(5 !== '5')

//>
console.log(5 > 6)
    //<
console.log(5 < 5)

//>=
console.log(5 >= 5)
    //<=
console.log(5 <= 5)





//3. Assignment Operators

// =  Assignment
// += Addition Assignment
// -= Subtraction Assignment
//  /=  Division Assignment
// %= Modulo Assignment
// *=  Multiplication Assignment

//Assignment means assigning any values to the variable.
//or putting the right hand side value in the left hand side.

let x = 10
    // x = x + 5
    //or
x += 5
console.log(x)

let z = 15
z *= 5
z = z % 2 //75%2
console.log(z)



//4. Logical operator
//&&   Logical AND  (if both conditions are true then it returns true otherwise false)
//||   Logical OR   (if any of the two conditions are true then it returns true otherwise false)
//!    Logical NOT  (Compliment i.e. true becames false and vice-versa)



let f = 10
let g = 20
    //&&
console.log(f == 10 && g == 20) //true  true
console.log(f == 10 && g == 2) //true  false

//  ||
console.log(f == 10 || g == 20) //true  true
console.log(f == 10 || g == 2) //true  false   (but in OR if one condition is true then it remains true)


//!

console.log(!true)
console.log(!!true)

console.log(!(g == 20))


let isAdmin = false
let loggedIn = true

//AND
if (isAdmin && loggedIn) {
    console.log("Access Granted")
} else {
    console.log("Access Denied")
} //Access Denied



//Or
if (isAdmin || loggedIn) {
    console.log("Access Granted")
} else {
    console.log("Access Denied")
} //Access Granted

//Write a program to check whether the given number is divisible by 5 and 11 or not

let num = 55

if (num % 5 == 0 && num % 11 == 0) {
    console.log("Number is divisible by 5 ")
} else {
    console.log("Number is not divisible by 5 ")

}


//5.Unary Operator

//++   increment
//--   decrement

// a++    (post increment)
// ++a    (pre increment)
// a--     (post decrement)
// --a     (pre decrement)


let p = 5
console.log(p)

//++p  (pre)
// console.log(++p) //aagadi nai number add garxaa(pre helps to increase the value by 1 before print.)//prints 6

//p++ (post)  (It prints the first and then increase the value of p by 1)

console.log(p++) //prints 5
    //p=5+1
console.log(p) //prints 6



let c = 20
c++
console.log(c)

let h = 30
console.log(h--)
console.log(h + 5)



let v = 5
let n = v--

    console.log(v, n)

let o = 5
let r = o++

    console.log(o, r)