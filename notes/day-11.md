# JavaScript Array Methods — Quick Revision Notes

## 1. `reduce()` — Callback Parameters

`reduce()` takes a callback function and an initial value.

The callback has two main parameters:

- **Accumulator (`acc`)**: Stores the accumulated result from previous iterations.
- **Current Value (`currentValue`)**: The current array element being processed.

The callback must **return the updated accumulator** so it can be used in the next iteration.

```javascript
const numbers = [10, 20, 30];

const total = numbers.reduce((acc, currentValue) => {
  return acc + currentValue;
}, 0);

console.log(total); // 60
```

**Remember:** The initial value (`0`) is the starting accumulator.

---

## 2. `sort()` — Why Numbers Sometimes Sort Incorrectly

By default, `sort()` converts array elements into strings and compares them alphabetically (lexicographically), rather than numerically.

For example:

```javascript
const numbers = [10, 9, 100];

numbers.sort();

console.log(numbers);
// [10, 100, 9]
```

This happens because string comparison considers the characters from left to right.

**Solution:** Provide a comparison function.

```javascript
numbers.sort((a, b) => a - b);

console.log(numbers);
// [9, 10, 100]
```

For descending order:

```javascript
numbers.sort((a, b) => b - a);
```

---
