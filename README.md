# github-practice

A tiny string utilities library, used to practice the GitHub PR workflow.

## Functions

- `capitalize(str)` - capitalizes the first letter of a string.
- `reverse(str)` - reverses a string.
- `isPalindrome(str)` - checks whether a string is a palindrome, ignoring case and non-alphanumeric characters.

## Usage

```js
const { capitalize, reverse, isPalindrome } = require("./stringUtils");

capitalize("hello"); // "Hello"
reverse("hello"); // "olleh"
isPalindrome("A man a plan a canal Panama"); // true
```

## Testing

```
npm test
```
