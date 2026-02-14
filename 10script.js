function reverseString(string) {
 let result = ''
 for (let i = string.length -1; i >= 0; i--) {
  result += string[i]
 }
 return result
}

console.log(reverseString('hello'));

// Count Characters: Create a function that counts the number of characters in a string.

function countCharacter(param) {
 return param.length
}
// console.log(countCharacter('sadio'));

// Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.
function capitalizeWords(str) {
  let words = str.split(' ');
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  }
  return words.join(' ');
}

console.log(capitalizeWords('je suis malade'));

//Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.

function Maximum(array) {
  let max = 0
  for(let i = 0 ; i < array.length ; i++) {
    if( max <= array[i]) {
      max = array[i]
    }
  }
  return max ;
}
console.log(Maximum([1, 200000, 20, 1000, ]));

function Minimum(array) {
  let min = 0
  for(let i = 0 ; i < array.length; i++) {
    if( min >= array[i]) {
      min = array[i]
    }
  }
  return min;
}
console.log(Minimum([-1, 200, -5, 40]));

//Sum of Array: Create a function that calculates the sum of all elements in an array.

function sumOfELements(array) {
  let sum = 0 ;
  for(let i = 0 ; i < array.length; i++) {
    sum += array[i];
  }
  return sum;
}
console.log(sumOfELements([100, 200, -300]));



 function filterArray(arr, condition)  {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (condition(arr[i])) {
      result.push(arr[i]);
    }
  }
  return result;
};

console.log(filterArray([1, 2 , 3, 4, 6], num => num / 2 === 3));

/*filterArray([1, 2, 3, 4], num => num % 2 === 0 )

// i=0: condition(1) → false → on garde pas
// i=1: condition(2) → true → push(2) → result = [2]
// i=2: condition(3) → false → on garde pas  
// i=3: condition(4) → true → push(4) → result = [2, 4]

// retourne [2, 4] */

// Mathematical functions
//Factorial: Write a function to calculate the factorial of a given number.

function factorielle(num) {
  let result = 1;
  for (let i = 2; i <= num; i++) {
    result = result * i;
  }
  return result;
}
console.log(factorielle(4));

//Prime Number Check: Create a function to check if a number is prime or not.
function checkPrimeNumber(num) {
  if(num < 2) return `${num} n'est pas un nombre premier`;
  for(let i = 2 ; i <  num; i++) {
    if(num % i === 0) return `${num} n'est pas un nombre premier`
     } 
  return `${num} est un nombre premier`
}
console.log(checkPrimeNumber(15));

//Implement a function to generate the Fibonacci sequence up to a given number of terms.

function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  
  let fib = [0, 1];
  for (let i = 2; i <= n; i++) {
    fib.push(fib[i-1] + fib[i-2]);
  }
  return fib;
}

console.log(fibonacci(5));