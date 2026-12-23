console.log("Array in JavaScript")

//Collection of similarta types
//reference data type
let a = [1, 2, 3, 45, 5, 6, 7]
    // console.log(a)

// let a1 = 10
// let b = a1

// b++
// console.log(a1, b)

//indexing
console.log(a[6])
console.log(a[3])

//Methods

a.pop() //remove items from the last of the array
a.push(20) //adds any value at the last of the array

a.unshift(400) //Add the value at the start of the value
a.shift() //removes item from the first of the array
a.slice(0, 3)
console.log(a.slice(0, 3))
a.splice(2, 2) //2 no. ko index bata 2 taa value delete garxaa
console.log(a)

a.splice(2, 1, 66) //2 no. ko index bata euta value del garea tesko thau  maa 66 placehunxaa
console.log(a)



//Make an array of the fruits items:

let fruit = ["apple", "kiwi", "banana", "mango", "grapes"]

//perform these operations:
//1. Make a whole another copy of this array
//2.remove the banana from array
//3. replace the kiwi with orange and watermelon

console.log(fruit)


fruit.slice()
console.log(fruit.slice()) //creates copy

fruit.splice(2, 1) //removes banana
console.log(fruit)

fruit.splice(1, 1, "orange", "watermelon") //replace kiwi with orange and watermelon
console.log(fruit)

fruit.reverse()
console.log(fruit) //reverse items



b = [2, 4, 6, 3, 1, 9]
b.sort(
    (a, b) => {
        // return a - b //prints in ascending order
        return b - a //prints in descending order
    }
)
console.log(b)


//Loops

//foreach
//for of

let arr = [23, 4, 5, 6, 7, , 8, 98]

arr.forEach((e) => {
    console.log(e)
})


for (const element of arr) {
    console.log(element)
}

//map,filter,reduce


//map -> original array teskai length ko naya array banauxa jasmaa aafno hisab le changes garna sakxam
let arr2 = [1, 2, 0, 4, 5, 8]
let double = arr2.map((e) => {
    return e * 2 //multiplied by 2
})
console.log(double)


let arr3 = [1, 2, 3, 4, 5]
let num = arr3.map((e) => {
    return e ** 2 //square(**)
        //or
        //return e*e
})
console.log(num)

//filter(filters data)

let filteredList = double.filter((e) => {
    return e > 3
})
console.log(filteredList)




const foodItems = [{
        category: "Pizza",
        name: "Margherita Pizza"
    },
    {
        category: "Pizza",
        name: "Pepperoni Pizza"
    },
    {
        category: "Burger",
        name: "Cheese Burger"
    },
    {
        category: "Burger",
        name: "Chicken Burger"
    },
    {
        category: "Pasta",
        name: "White Sauce Pasta"
    },
    {
        category: "Pasta",
        name: "Red Sauce Pasta"
    },
    {
        category: "Dessert",
        name: "Chocolate Cake"
    },
    {
        category: "Dessert",
        name: "Ice Cream"
    },
    {
        category: "Drinks",
        name: "Cold Coffee"
    },
    {
        category: "Drinks",
        name: "Lemonade"
    },
    {
        category: "Nepali Food",
        name: "Momo"
    },
    {
        category: "Nepali Food",
        name: "Dal Bhat"
    }
];

let food = foodItems.filter((e) => {
    // console.log(e.category)
    return e.category === "Nepali Food"
})

console.log(food)


//Program to filter odd/even number
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let even = numbers.filter((e) => {
    //return e % 2 === 0;
    return e % 2 !== 0;
});

console.log(even);

//Reduce

let num1 = [1, 3, 4, 2, 5, 7, 8, 5, 44, 3, 9]
let sum = num1.reduce((acc, e) => {
    return acc * e
}, acc = 1)
console.log(sum)

//find  (doesnot return duplicate)

let arr4 = [

    { id: 1, value: "hello" },
    { id: 2, value: "hi" },
    { id: 3, value: "good" },
    { id: 1, value: "nice" },


]

let findOne = arr4.find((e) => { //try using filter instead of filter(which returns every duplicate value)

    return e.id == 1
})
console.log(findOne)


//some  (returns boolean values)
//array vitra euta le matraii condition true garxaa vanii answer true hunxaa(if any of the elements satisfy the condition true then the some returns the true otherwise false)
let arr5 = [1, 2, 3, 44, 666, 7]

let item = arr5.some((e) => {
    return e > 600
})
console.log(item)

//every
//all condition needs to be satisfied
let arr6 = [1, 2, 3, 44, 666, 7]

let items = arr6.every((e) => {
    return e > 600
})
console.log(items)


//destructing in array

let arr7 = [1, 5, 66, 33, 888, 4, 3, 9]
let [a1, b1, c] = arr7
console.log(a1, b1, c)


//spread operator ...

// let a2 = 22
// let b2 = a2

// b2++
// console.log(a2, b2)



// let arr8 = [1, 2, 3, 4, 5]
// let arr9 = arr8
// arr9.pop()
// console.log(arr8, arr9)




let arr8 = [1, 2, 3, 4, 5]
let arr9 = [...arr8] //copying value
arr9.pop()
console.log(arr8, arr9)



let a3 = [1, 2, 3]
let b3 = [4, 5, 6]


let c3 = console.log(...a3, ...b3)
    // console.log(c3)