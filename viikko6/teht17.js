// A: Ask for 2 numbers, print out the bigger one.
/*function taskA() {
    let a = parseFloat(prompt("Enter the first number: "));
    let b = parseFloat(prompt("Enter the second number: "));

    if (a > b) {
        return a;
    }
    if (b > a) {
        return b;
    }
    return "The two numbers are equal!";
}*/

// The taskA function did not work ("ReferenceError: prompt is not defined"), though it was in the examples, so let's go with an alternative*
// *I admit to asking AI for an alternative, but *only* for an alternative way to prompt the user for input; the code is still 100% hand written and only lines 19, 20, and the rl.question... syntax are from AI.

// Setup Node.js readline
/*const readline = require('readline');
const rl = readline.createInterface ({ input: process.stdin, output: process.stdout});

let a = rl.question('Give a number', (answer1) => {
    return answer1;
});
let b = rl.question('Give a number', (answer2) => {
    return answer2;
});

if (answer1 > answer2) 
    console.log(answer1);
if (answer2 > answer1)
    console.log(answer2);

Ihan sama luovutan, ei tää toimi.*/

//Turha kai tuota B-kohtaakaan on yrittää, kun ongelma oli se etten saa syötettä toimimaan.