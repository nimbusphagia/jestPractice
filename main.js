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

function getAlphabet() {
  return Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i));
}

function caesarCipher(str, sf) {
  const alph = getAlphabet();
  const splitString = str.split("");
  const encryptedArr = splitString.map((x) => {
    if (!/^[a-zA-Z]$/.test(x)) {
      return x;
    } else {
      const i = alph.indexOf(x.toLowerCase());
      const shifted = alph[(i + sf + 26) % 26];
      if (x === x.toUpperCase()) {
        return shifted.toUpperCase();
      } else {
        return shifted;
      }
    }
  });
  return encryptedArr.join("");
}
function analyzeArray(numArr) {
  return {
    average: numArr.reduce((sum, n) => sum + n, 0) / numArr.length,
    min: Math.min(...numArr),
    max: Math.max(...numArr),
    length: numArr.length,
  };
}
export { capitalize, reverseString, calculator, caesarCipher, analyzeArray };
