import * as main from "./main.js";
test("takes 'string' and returns 'String'", () => {
  expect(main.capitalize("string")).toBe("String");
});
test("takes 'string' and returns 'gnirts'", () => {
  expect(main.reverseString("string")).toBe("gnirts");
});
test("add 5 + 10", () => {
  const calc = main.calculator;
  expect(calc.add(5, 10)).toBe(15);
});
test(" subtract 5 - 10", () => {
  const calc = main.calculator;
  expect(calc.subtract(5, 10)).toBe(-5);
});
test(" divide 5 / 10", () => {
  const calc = main.calculator;
  expect(calc.divide(5, 10)).toBe(0.5);
});
test(" multiply 5 * 10", () => {
  const calc = main.calculator;
  expect(calc.multiply(5, 10)).toBe(50);
});
test("shift factor 3", () => {
  expect(main.caesarCipher("xyz", 3)).toBe("abc");
});
test("cypher mixed lettercase", () => {
  expect(main.caesarCipher("HeLLo", 3)).toBe("KhOOr");
});
test("cypher with punctuation", () => {
  expect(main.caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
test("turn array into object with avg, min, max & length", () => {
  const object = main.analyzeArray([1, 8, 3, 4, 2, 6]);
  expect(object).toEqual({ average: 4, min: 1, max: 8, length: 6 });
});
