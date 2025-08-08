const gienArray = ['67', '34', '89', '112', '45'];

console.log("Given array:", gienArray);

// This program finds the maximum value in an array of numbers.
// It converts the array elements to numbers, sorts them in descending order, and returns the first element as the maximum value.
// It also handles invalid inputs gracefully.
function findMax(arr) {
    if (arr.length === 0 || !Array.isArray(arr)) {
        return "Invalid input. Please provide a non-empty array.";
    }
    const sortedArray = arr.map(Number).sort((a,b) => b -a );
    return sortedArray[0];
}

console.log("Maximum value in the array:", findMax(gienArray));

// This program finds the maximum value in an array of numbers using a loop.
function findMaxLoop(arr) {
    if (arr.length === 0 || !Array.isArray(arr)) {
        return "Invalid input. Please provide a non-empty array.";
    }
    let max = Number(arr[0]);
    for (let i = 1; i < arr.length; i++) {
        const num = Number(arr[i]);
        if (num > max) {
            max = num;
        }
    }
    return max;
}
console.log("Maximum value in the array using loop:", findMaxLoop(gienArray));

// This program finds the maximum value in an array of numbers using math.max

function findMaxMath(arr) {
    if (arr.length === 0 || !Array.isArray(arr)) {
        return "Invalid input. Please provide a non-empty array.";
    }
    return Math.max(...arr.map(Number));
}

console.log("Maximum value in the array using Math.max:", findMaxMath(gienArray));

// This program finds the maximum value in an array of numbers using the reduce method.
// It checks for valid input and returns the maximum value found in the array.
function findMaxByReduce(arr) {
    if (arr.length === 0 || !Array.isArray(arr)) {
        return "Invalid input. Please provide a non-empty array.";
    }
    return arr. reduce((max, current) => {
        const num = Number(current);
        return num > max ? num: max;
    }, Number(arr[0]));
}

console.log("Maximum value in the array using reduce:", findMaxByReduce(gienArray));