// 1. Outputting to the console
console.log("Hello, World!");

// 2. Variables & Data Types
const siteName = "My Website"; // String (cannot be reassigned)
let userScore = 10;            // Number (can be changed)
let isLoggedIn = true;         // Boolean

// 3. Arrays (Lists) & Objects (Key-Value pairs)
const colors = ["red", "green", "blue"];
const user = {
  name: "Alex",
  age: 25
};

// 4. Functions
function greetUser(name) {
  return `Welcome back, ${name}!`;
}
console.log(greetUser(user.name)); // Output: Welcome back, Alex!

// 5. Conditionals (If / Else)
if (userScore >= 10) {
  console.log("You passed!");
} else {
  console.log("Try again.");
}

// 6. Loops
for (let i = 0; i < colors.length; i++) {
  console.log("Color:", colors[i]);
}

