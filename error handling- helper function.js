// TODO: Create a function that validates user input
function validateInput(input) {
    if (input === "") {
        return "Input cannot be empty";
    }

    if (typeof input !== "string") {
        return "Input must be text";
    }

    return "Input is valid";
}

console.log(validateInput("Lizwa"));
console.log(validateInput(""));
console.log(validateInput(123));function showErrors() {}

// TODO: Create a function that demonstrates multiple error types
try {
    let name = undefined
    console.log(name.toUpperCase());
    } catch (error) {
    console.log("Error: " + error.message);

try {
    let number = 10;
    number.toUpperCase();
    } catch (error) {
    console.log("Error: " + error.message);
    }
}

showErrors();

// TODO: Create a collection of helper functions for string manipulation
function makeUpperCase(text) {
    return text.toUpperCase();
}

function makeLowerCase(text) {
    return text.toLowerCase();
}

function reverseString(text) {
    return text.split("").reverse().join("");
}

console.log(makeUpperCase("hello"));
console.log(makeLowerCase("HELLO"));
console.log(reverseString("hello"));

// TODO: Create helper functions for array operations 
function getTotal(numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    return total;
}

function getLargest(numbers) {
    return Math.max(...numbers);
}

function getSmallest(numbers){
    return Math.min(...numbers);
}

console.log(getTotal([1, 2, 3, 4, 5]));
console.log(getLargest([1, 2, 3, 4, 5]));
console.log(getSmallest([1, 2, 3, 4, 5]));