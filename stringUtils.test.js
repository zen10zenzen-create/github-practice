const { capitalize, reverse, isPalindrome } = require("./stringUtils");

test("capitalize capitalizes the first letter", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("capitalize handles empty string", () => {
  expect(capitalize("")).toBe("");
});

test("reverse reverses a string", () => {
  expect(reverse("hello")).toBe("olleh");
});

test("isPalindrome detects a palindrome", () => {
  expect(isPalindrome("A man a plan a canal Panama")).toBe(true);
});

test("isPalindrome rejects a non-palindrome", () => {
  expect(isPalindrome("hello")).toBe(false);
});
