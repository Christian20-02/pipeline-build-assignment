const validatePalindrome = require('./validatePalindrome');

test('simple palindrome: "level"', () => {
  expect(validatePalindrome("level")).toBe(true);
});

test('non-palindrome: "world"', () => {
  expect(validatePalindrome("world")).toBe(false);
});

test('palindrome with spaces/punctuation: "A man, a plan, a canal Panama"', () => {
  expect(validatePalindrome("A man, a plan, a canal Panama")).toBe(true);
});
