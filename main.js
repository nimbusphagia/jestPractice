//A capitalize function that takes a string and returns it with the first character capitalized.
function capitalize(str) {
  const arr = str.split("");
  arr[0] = arr[0].toUpperCase();
  return arr.join("");
}
//A reverseString function that takes a string and returns it reversed.
function reverseString(str) {
  const arr = str.split("");
  const reversed = [];
  arr.forEach((i) => reversed.unshift(i));
  return reversed.join("");
}
//A calculator object that contains functions for the basic operations:
//add, subtract, divide, and multiply. Each of these functions should take two numbers and return the correct calculation.
const calculator = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
  divide(a, b) {
    return a / b;
  },
  multiply(a, b) {
    return a * b;
  },
};
export { capitalize, reverseString, calculator };
