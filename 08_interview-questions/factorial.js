/*
This program calculates the factorial of a given number using recursion.
It prompts the user for a number and then computes the factorial recursively.
*/

const factorial = (n) => {
    switch (true) {
        case n < 0:
            return "Factorial is not defined for negative numbers.";
        case n === 0 || n === 1:
            return 1;
        case n > 1:
            console.log(`Calculating factorial of ${n}`);
            return n * factorial(n - 1);
        default:
            return "Invalid input.";
    }
    /*
    if( n <0 ) {
        return "Factorial is not defined for negative numbers.";
    }
    if( n === 0 || n === 1 ) {
        return 1;
    }
    if( n > 1 ) {
        console.log(`Calculating factorial of ${n}`);
        return n * factorial(n-1);
    }
    */
}

function factorialLoop(n) {
    if (n < 0) {
        return "Factorial is not defined for negative numbers.";
    }
    let result = 1;
    for (let i=2; i <=n; i++) {
        result *= i;
    }
    return result;
}

console.log("Enter a number to calculate its factorial:", factorial(5));
console.log("Enter a number to calculate its factorial using loop:", factorial(5));
