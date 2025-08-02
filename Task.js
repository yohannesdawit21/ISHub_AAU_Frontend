//Part 1: Type Coercion and Comparison

console.log('5' + 7);      // Answer: __57_____
console.log(Boolean(0));    // Answer: ___False____
console.log('10' - '2');    // Answer: ___8____
console.log('5' == 5);      // Answer: ____True___
console.log('5' === 5);     // Answer: ____False___
console.log(Boolean(''));    // Answer: __False_____
console.log('5' + true);    // Answer: ____5true___
console.log('5' * 2);       // Answer: ___10____
console.log(0 == false);     // Answer: ____True___
console.log(Boolean(NaN));   // Answer: ___False____


//Part 2: Conditional Checks 

let num = 7
if (num  > 0) {
    console.log("the number is Postive")
}
else if(num < 0) {
    console.log("the number is Negative")
}else{
    console.log("the number is Zero")
}



let age = 20
if (age >= 18) {
    console.log("You are eligible to vote")
}   
else if(age < 18) {
    console.log("You are not eligible to vote")
}
else{
    console.log("Invalid Input")
}

//Part 3: Loop Exercises

//Task 1: Factorial of a Number
let n = 5;
let factorial1= 1;

for (let i = 1; i <= n; i++) {
    factorial1*= i;
}

console.log("Factorial of", n, "is= ", factorial1);

//Task 2: Fibonacci Sequence

let count = 10;
let a = 0, b = 1;
let sequence = "";

for (let i = 0; i < count; i++) {
    sequence += a + ", ";
    let next = a + b;
    a = b;
    b = next;
}

console.log("First", count, "Fibonacci numbers:", sequence.slice(0, -2));


//Task 3: Find Prime Numbers
let limit = 30;
let primes = "";

for (let num = 2; num <= limit; num++) {
    let isPrime = true;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        primes += num + ", ";
    }
}

console.log("Prime numbers up to", limit, "are:", primes.slice(0, -2));

//Part 4: Function Tasks
//Task 1: Calculate Average of Two Numbers

function average(a, b) {
    if (typeof a !== "number" || typeof b !== "number") {
        throw new Error("Both inputs must be numbers.");
    }
    return (a + b) / 2;
}

try {
    console.log("Average:", average(10, 20));
} catch (error) {
    console.error(error.message);
}

//Task 2: Calculate Factorial

const factorial = (n) => {
    if (typeof n !== "number" || n < 0 || !Number.isInteger(n)) {
        throw new Error("Input must be a non-negative integer.");
    }

    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
};
try {
    console.log("Factorial:", factorial(5));
} catch (error) {
    console.error(error.message);
}

//Task 3: Find Prime Numbers
const isPrime = function(n) {
    if (typeof n !== "number" || n < 2 || !Number.isInteger(n)) {
        throw new Error("Input must be a positive integer greater than 1.");
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
};
try {
    console.log("Is Prime?", isPrime(17));  
    console.log("Is Prime?", isPrime(18));  
} catch (error) {
    console.error(error.message);
}

//Part 5: Array Operations

// Original array
let numbers = [5, 12, 8, 130, 44];

// 1. forEach() - Print each number
console.log("1. forEach:");
numbers.forEach(num => console.log(num));

// 2. map() - Create new array with each number squared
let squares = numbers.map(num => num * num);
console.log("2. map (squares):", squares);

// 3. filter() - Create new array with only odd numbers
let oddNumbers = numbers.filter(num => num % 2 !== 0);
console.log("3. filter (odd numbers):", oddNumbers);

// 4. reduce() - Find the sum of the numbers
let sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("4. reduce (sum):", sum);

// 5. find() - Get the first number greater than 10
let firstGreaterThan10 = numbers.find(num => num > 10);
console.log("5. find (first > 10):", firstGreaterThan10);

// 6. findIndex() - Get index of first even number
let firstEvenIndex = numbers.findIndex(num => num % 2 === 0);
console.log("6. findIndex (first even):", firstEvenIndex);

// 7. includes() - Check if a specific number is present
let has130 = numbers.includes(130);
console.log("7. includes (130?):", has130);

// 8. slice() - Get subarray of first three elements
let firstThree = numbers.slice(0, 3);
console.log("8. slice (first three):", firstThree);

// 9. splice() - Remove last number and add new number (e.g., 99)
let removed = numbers.splice(numbers.length - 1, 1, 99); // remove last, add 99
console.log("9. splice (removed last, added 99):", numbers, "| Removed:", removed);

// 10. sort() - Sort numbers in ascending order
let sorted = [...numbers].sort((a, b) => a - b); // spread to avoid modifying original
console.log("10. sort (ascending):", sorted);

// 11. join() - Create string of all numbers separated by commas
let joined = numbers.join(", ");
console.log("11. join (comma-separated):", joined);
