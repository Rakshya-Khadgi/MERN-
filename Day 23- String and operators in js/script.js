console.log("String in JavaScript")

console.log('hello')


//String concatination
let a = "Reecha"
let b = "Shrestha"
let age = 16
let game = "football"

//Different variable and string
console.log("My First name is", a, "My Last Name is", b, "and My Current age is", age)



//Template literal(where we can wite both variable and string in same)

console.log(`I am ${age} years old..`)

console.log(`My Name is ${a} ${b}.I am ${age} years old and I like to play ${game} a lot..`)


//Indexing in String

let c = "Hello World"
    //To find index number
console.log(c[0])
console.log(c[1])
console.log(c[2])
console.log(c[3])
console.log(c[4])
console.log(c[5])
console.log(c[6])
console.log(c[7])
console.log(c[8])
console.log(c[9])
console.log(c[10])

//string Method
console.log(c.toUpperCase())


let d = "HOw ARE YoU"
console.log(d.toLowerCase())


//String Methods

//1.indexOf(shows in which position the string locate)
console.log(d.indexOf("R"))
console.log(d.indexOf("p")) //shows -1

//2.includes(shows the string is located or not)

console.log(d.includes("E"))
console.log(d.includes("y"))

//3.length(starts from 1 ,counts space too)(total lenght count garxaa )

console.log(d.length)

//4. replace(It replace the character/string)
//(yesle 1 st maa jun xaa teslai matrai replace garxaa)
console.log(c.replace("l", "T"))

//replaceall(yesle chai every repeated word lai replace garxaa)
console.log(c.replaceAll("l", "r"))

//Strings are immutablee(It doesnot change the original initialization)
console.log(c)
console.log(d)

//5.startsWith(shows from which character/string word starts..)
console.log(c.startsWith("H"))
console.log(c.startsWith("h"))

//6. endsWith(shows from which character/string word ends..)

console.log(c.endsWith("d"))
console.log(c.endsWith("D"))

//7.slice(Cuts the word (can give starts and end value(includes start value and doesnot inclue end value)))

console.log(d.slice(4, 12))


//8.split(it splits the words like in array)
//(gives (,) instead of string)
//a.
console.log(c.split(" "))
console.log(c.split("o"))
console.log(c.split("H"))

//b.
//First it splits in array and then finds the index
let first = "Sixth Semester"
console.log(first.split(" ")[0])
console.log(first.split(" "))
console.log(first.split(" ").join(" "))
console.log(first.split(" ").reverse())
console.log(first.split(" ").reverse().join(" "))



console.log(first.split("").reverse().join(" ")) //it reverse every letters(Excluded space)



//9. join(it joins the words)(it works in array not strings)


e = [1, 2, 3, 4, 5, 6]
console.log(e.join("and"))
console.log(e.reverse())


//10. trim(it removes the extra spaces)
//only the space of starting and ending 
let z = "    hello   world"
console.log(z.trim())


//11. charAt(It shows which character is located in particulat index)

console.log(z.charAt(5))

//String concatination

//+   -> it denotes about concatination and addition.
//where concatination helps to join any two strings and addition helps to add any two values/numbers.
//eg.:"1"+"1" = '11'
// 3+"1"   = '31'
//3+1=4

//From here we can see, if the operation contains any string then the '+' performs the concatination otherwise addition.

//-   ->it only denotes subtraction that means either there is number or string it subtracts the value.
//eg.:3-1 =2
//3-"1" = 2
//3-"-1" = 4