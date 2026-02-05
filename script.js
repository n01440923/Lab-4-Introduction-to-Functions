// Step 1 (Bonus included): greet function with a default name
function greet(name = "there") {
  return "Hello " + name;
}

// Step 2: Invoke greet and log result
console.log(greet("Karen"));
console.log(greet()); // bonus: no name passed


// Step 3: addNumbers function
function addNumbers(num1, num2) {
  return num1 + num2;
}

console.log("Sum:", addNumbers(5, 7));


// Step 4: Local and Global scope
let x = 10; // global

function changeValue() {
  let x = 99; // local
  console.log("Inside function, local x:", x);
}

console.log("Outside function, global x:", x);
changeValue();
console.log("After function call, global x still:", x);


// Step 5: Closure function
function outerFunction() {
  let count = 0;

  return function () {
    count = count + 1;
    return count;
  };
}

const counter = outerFunction();
console.log("Counter:", counter());
console.log("Counter:", counter());
console.log("Counter:", counter());


// Bonus: Another closure with different behaviour
function makeMultiplier() {
  let multiplier = 2;

  return function (number) {
    return number * multiplier;
  };
}

const doubleIt = makeMultiplier();
console.log("Double 4:", doubleIt(4));
console.log("Double 10:", doubleIt(10));