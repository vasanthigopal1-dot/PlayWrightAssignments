let fruits = ["Apple", "Banana", "Mango"];

// push() - Add element at the end
fruits.push("Orange");
console.log("After push:", fruits);

// pop() - Remove last element
fruits.pop();
console.log("After pop:", fruits);

// shift() - Remove first element
fruits.shift();
console.log("After shift:", fruits);

// unshift() - Add element at beginning
fruits.unshift("Grapes");
console.log("After unshift:", fruits);

// includes() - Check whether element exists
console.log("Includes Mango:", fruits.includes("Mango"));

// indexOf() - Find element position
console.log("Index of Banana:", fruits.indexOf("Banana"));

// join() - Convert array into string
console.log("After join:", fruits.join(", "));

// reverse() - Reverse array
fruits.reverse();
console.log("After reverse:", fruits);

// sort() - Sort array alphabetically
fruits.sort();
console.log("After sort:", fruits);