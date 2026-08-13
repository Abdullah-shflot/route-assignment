//Q1
const a = "123";
const b = 7;
console.log(Number(a) + b); //130


//Q2
let myNumber = 0;
if (!myNumber) {
  console.log("Invalid"); //Invalid
}


//Q3
for (let i = 1; i < 10; i++) {
  if (i % 2 === 0) {
   console.log(i); // 1 3 5 7 9
  }

}


//Q4
const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // [2, 4]



//Q5
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const mergedArray = [...arr1, ...arr2];
console.log(mergedArray); // [1, 2, 3, 4, 5, 6]


//Q6
let dayNumber = 2;
switch (dayNumber) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break; 
}
// Monday

//Q7
const strings = ["a", "ab", "abc"];
const lengths = strings.map(str => str.length);
console.log(lengths);
// [1, 2, 3]

//Q8
function checkDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  }
}
console.log(checkDivisible(15)); // Divisible by both


//Q9
const square = (num) => num * num;
console.log(square(5)); // 25


//Q10
function formatPerson(obj) {
  const { name, age } = obj;
  return name + " is " + age + " years old";
}
const person = { name: "John", age: 25 };
console.log(formatPerson(person)); // John is 25 years old


//Q11
function sum(...numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}
console.log(sum(1, 2, 3, 4, 5)); // 15


//Q12
function myPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
myPromise().then((message) => console.log(message)); // Success


//Q13
function findLargest(arr) {
  return Math.max(...arr);
}
console.log(findLargest([1, 3, 7, 2, 4])); // 7


//Q14
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys({ name: "John", age: 30 })); // ["name", "age"]


//Q15
function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords("The quick brown fox")); // ["The", "quick", "brown", "fox"]



/*
Part 2: Essay Questions

1. What is the difference between forEach and for...of? When would you use each?
- forEach is an array method. We cannot use 'break' or 'continue' inside it.
- for...of is a simple loop. We can stop it anytime using 'break'.
- I use forEach when I want to loop over all items without stopping, and for...of when I might need to stop early.

2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.
- Hoisting means JavaScript moves variables and functions to the top of the code before running it.
- TDZ is the time where a 'let' or 'const' variable is hoisted, but we cannot use it yet because it doesn't have a value.
Example:
console.log(a); // undefined (hoisted)
var a = 5;

console.log(b); // Error! (TDZ)
let b = 10;

3. What are the main differences between == and ===?
- == checks only the value. It changes the data type automatically.
- === checks both the value and the data type.
Example: 5 == "5" is true, but 5 === "5" is false.

4. Explain how try-catch works and why it is important in async operations.
- 'try' runs the code, and if there is an error, 'catch' handles it so the program doesn't crash.
- It is important in async operations (like fetching data from an API) because servers can fail or the internet might disconnect, so we need to catch the error safely.

5. What’s the difference between type conversion and coercion? Provide examples of each.
- Conversion: When we change the data type manually.
Example: Number("10") + 5; // 15

- Coercion: When JavaScript changes the data type automatically for us.
Example: "10" + 5; // "105"
*/