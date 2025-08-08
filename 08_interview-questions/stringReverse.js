const string = "Hello world!";

// Function to reverse a string
// This function takes a string as input and returns the reversed string.
const reverseString = (str) => {
    if (str === null || str.length === 0) {
        return "";
    }
    return str.split("").reverse().join("");
}

console.log("Original string:", string);
console.log("Reversed string:", reverseString(string));

// Function to reverse a string using a loop
// This function iterates through the string in reverse order and constructs the reversed string.

const reverseStringLoop = (str) => {
    if (str === null || str.length === 0) {
        return "";
    }
    let reversed = "";
    for ( let i = str.length -1; i >=0; i--){
        reversed += str[i];
    }
    return reversed;
}

console.log("Reversed string using loop:", reverseStringLoop(string));


//Get the longest substring without repeating characters
// This function finds the longest substring without repeating characters in a given string.
function getLongestSubString (givStr) {
    let start = 0;
    let maxLength = 0;
    let longString = '';
    let charSet = new Set();
    
    for ( let end = 0; end < givStr.length; end++){
        //a 
        let currentString = givStr[end];
        if(charSet.has(currentString)) {
            charSet.delete(currentString);
            start ++;
        }
        
        charSet.add(currentString);
        
        let textLength = end - start +1;
        
        if(textLength > maxLength) {
            maxLength = textLength;
            longString = givStr.substring(start, end +1);
        }
        
    }
    return { longString, length: maxLength }
}

console.log(getLongestSubString("abcabcdefgg"));

// Get the common prefix string from an array of strings
function getCommonPrefixString(givArr) {
    let prefix = '';
    if (givArr.length === 0) return '';
    
    for (let i = 0; i < givArr[0].length; i++) {
        const char = givArr[0][i];
        
        for (let j = 1; j < givArr.length; j++) {
            if (char !== givArr[j][i]) {
                return prefix;
            }
        }
        prefix += char;
    }
    return prefix;
}

console.log(getCommonPrefixString(["premium", "premier", "premix"]));

//word reverse
const givString = "Edit and Run your Javascript code using JS Online Compiler";

function reverseWord(givStr) {
    const wordsArr = [];
    let currentWord = '';

    for (let i = 0; i < givStr.length; i++) {
        if (givStr[i] === ' ') {
            wordsArr.push(currentWord);
            currentWord = '';
        } else {
            currentWord += givStr[i];
        }
    }

    // Push the last word (very important!)
    if (currentWord.length > 0) {
        wordsArr.push(currentWord);
    }

    // Debug: check word array
    // console.log(wordsArr);

    let finalWord = '';
    for (let i = wordsArr.length - 1; i >= 0; i--) {
        finalWord += wordsArr[i];
        if (i > 0) finalWord += ' ';
    }

    console.log(finalWord);
}

reverseWord(givString);
