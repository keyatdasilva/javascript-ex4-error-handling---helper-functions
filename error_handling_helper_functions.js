// TODO: Create a function that validates user input
function validateUserInput(name, age, email) {
  if (typeof name !== "string" || name.trim() === "") {
    throw new Error("Name must be a text and cannot be empty");
  }

  if (typeof age !== "number" || isNaN(age)) {
    throw new TypeError("Age must be a number");
  }
  if (age < 0 || age > 120) {
    throw new RangeError("Age must be between 0 and 120");
  }

  if (typeof email !== "string" || !email.includes("@") || !email.includes(".")) {
    throw new Error("Email is not valid");
  }

  return true;
}

function testValidation(name, age, email) {
  try {
    validateUserInput(name, age, email);
    console.log("Valid input for " + name);
  } catch (error) {
    console.log("Validation failed: " + error.message);
  } finally {
    console.log("Validation check done");
  }
}

testValidation("Hewat", 25, "hewat@email.com");
testValidation("", 25, "hewat@email.com");
testValidation("Hewat", "twenty", "hewat@email.com");
testValidation("Hewat", 200, "hewat@email.com");
testValidation("Hewat", 25, "not-an-email");

// TODO: Create a function that demonstrates multiple error types
function demonstrateErrors(type) {
  try {
    if (type === "reference") {
      console.log(someVariableThatDoesNotExist);
    } else if (type === "type") {
      let number = 5;
      number();
    } else if (type === "range") {
      let list = new Array(-1);
    } else if (type === "syntax") {
      JSON.parse("{ this is not json }");
    } else if (type === "custom") {
      throw new Error("This is my own custom error");
    } else {
      console.log("No error for: " + type);
    }
  } catch (error) {
    if (error instanceof ReferenceError) {
      console.log("ReferenceError caught: " + error.message);
    } else if (error instanceof TypeError) {
      console.log("TypeError caught: " + error.message);
    } else if (error instanceof RangeError) {
      console.log("RangeError caught: " + error.message);
    } else if (error instanceof SyntaxError) {
      console.log("SyntaxError caught: " + error.message);
    } else {
      console.log(error.name + " caught: " + error.message);
    }
  } finally {
    console.log("Finished the " + type + " test");
  }
}

demonstrateErrors("reference");
demonstrateErrors("type");
demonstrateErrors("range");
demonstrateErrors("syntax");
demonstrateErrors("custom");

// TODO: Create a collection of helper functions for string manipulation
function capitalize(text) {
  if (typeof text !== "string") {
    throw new TypeError("capitalize needs a string");
  }
  if (text === "") {
    return text;
  }
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

function reverseString(text) {
  if (typeof text !== "string") {
    throw new TypeError("reverseString needs a string");
  }
  return text.split("").reverse().join("");
}

function countVowels(text) {
  if (typeof text !== "string") {
    throw new TypeError("countVowels needs a string");
  }
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if ("aeiou".includes(text[i].toLowerCase())) {
      count++;
    }
  }
  return count;
}

function isPalindrome(text) {
  if (typeof text !== "string") {
    throw new TypeError("isPalindrome needs a string");
  }
  let cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === reverseString(cleaned);
}

function truncate(text, maxLength) {
  if (typeof text !== "string") {
    throw new TypeError("truncate needs a string");
  }
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength) + "...";
}

console.log(capitalize("jAVAscript"));
console.log(reverseString("hello"));
console.log(countVowels("Front-End Web Development"));
console.log(isPalindrome("Never odd or even"));
console.log(truncate("Error handling is useful", 14));

try {
  capitalize(123);
} catch (error) {
  console.log("String helper error: " + error.message);
}

// TODO: Create helper functions for array operations
function checkArray(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Input must be an array");
  }
  if (arr.length === 0) {
    throw new Error("Array cannot be empty");
  }
}

function sumArray(arr) {
  checkArray(arr);
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total = total + arr[i];
  }
  return total;
}

function averageArray(arr) {
  checkArray(arr);
  return sumArray(arr) / arr.length;
}

function findLargest(arr) {
  checkArray(arr);
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}

function removeDuplicates(arr) {
  checkArray(arr);
  return [...new Set(arr)];
}

function sortNumbers(arr) {
  checkArray(arr);
  return [...arr].sort(function (a, b) {
    return a - b;
  });
}

let numbers = [4, 8, 15, 16, 23, 42, 8, 4];
console.log("Sum: " + sumArray(numbers));
console.log("Average: " + averageArray(numbers));
console.log("Largest: " + findLargest(numbers));
console.log("No duplicates: " + removeDuplicates(numbers));
console.log("Sorted: " + sortNumbers(numbers));

try {
  sumArray("not an array");
} catch (error) {
  console.log("Array helper error: " + error.message);
}

try {
  findLargest([]);
} catch (error) {
  console.log("Array helper error: " + error.message);
}
