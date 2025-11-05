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
