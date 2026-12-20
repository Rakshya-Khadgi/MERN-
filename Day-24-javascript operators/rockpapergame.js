// rock>scissor, scissor>paper, paper>rock

let user1 = 'scissor'
let user2 = 'rock'

if (user1 === user2) {
    console.log("draw")
} else if (user1 === 'rock' && user2 === 'scissor') {
    console.log("user1")
} else if (user1 === 'scissor' && user2 === 'paper') {
    console.log("user1")
} else if (user1 === 'paper' && user2 === 'rock') {
    console.log("user1")
} else {
    console.log("user2")
}