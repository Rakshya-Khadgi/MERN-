//4. ternary operator
//return -> return statement returns the code and doesnot execute further code.



//prompt -> string hooo   (parseInt le string lai integer maa convert garxa)



// let age2 = parseInt(prompt("Enter any number"))
// console.log(typeof(age2))
// let result = (age2 >= 18) ? `${age2} You can vote` :
//     `${age2} You cannot vote`
// console.log(result)


//5. switch statement
let day = 9
switch (day) {
    case 1:
        console.log("Sunday")
        break
    case 2:
        console.log("Monday")
        break
    case 3:
        console.log("Tuesday")
        break
    case 4:
        console.log("Wednesday")
        break
    case 5:
        console.log("Thursday")
        break
    case 6:
        console.log("Friday")
        break
    case 6:
        console.log("Friday")
        break
    case 7:
        console.log("Saturday")
        break

    default:
        console.log("Invalid Option")
}


//Make a calculator
//num1
//op ->+-*/
//num2


// //To show every calculation remove break.. or  give a new case
// let num1 = 90
// let op = '='
//     // let op = '-'
//     // let op = '*'
//     // let op = '/'
// let num2 = 60
//     //switch vitra jun lekhxam case ma tesko value rakhna parxa
// switch (op) {
//     case '+':
//         let sum = num1 + num2
//         console.log(sum)
//         break;
//     case '-':
//         let sub = num1 - num2
//         console.log(sub)
//         break;
//     case '*':
//         let mul = num1 * num2
//         console.log(mul)
//         break;
//     case '/':
//         let div = num1 / num2
//         console.log(div)
//         break;

//     case '=':
//         let sum1 = num1 + num2
//         let sub1 = num1 - num2
//         let mul1 = num1 * num2
//         let div1 = num1 / num2
//         console.log(sum1)
//         console.log(sub1)
//         console.log(mul1)
//         console.log(div1)

//         break;


//     default:
//         console.log("Invalid Operation")

// }






// //To show every calculation remove break../ or  give a new case



// let num1 = parseInt(prompt("Enter number 1"))
// let op = prompt("Enter your operator")
// let op = '-'
// let op = '*'
// let op = '/'
// let num2 = parseInt(prompt("Enter number 2"))
//switch vitra jun lekhxam case ma tesko value rakhna parxa
switch (op) {
    case '+':
        let sum = num1 + num2
        console.log(sum)
            // break;
    case '-':
        let sub = num1 - num2
        console.log(sub)
            // break;
    case '*':
        let mul = num1 * num2
        console.log(mul)
            // break;
    case '/':
        let div = num1 / num2
        console.log(div)
            // break;

    case '=':
        let sum1 = num1 + num2
        let sub1 = num1 - num2
        let mul1 = num1 * num2
        let div1 = num1 / num2
        console.log(sum1)
        console.log(sub1)
        console.log(mul1)
        console.log(div1)

        break;



    default:
        console.log("Invalid Operator")

}