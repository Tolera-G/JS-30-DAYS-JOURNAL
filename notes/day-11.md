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

## 3. `sort()` — Understanding the Compare Function

The comparison function determines which element should come first.

```javascript
(a, b) => a - b
```

Its return values have three meanings:

| Return value | Meaning |
|---|---|
| Negative | Put `a` before `b` |
| Zero | Treat `a` and `b` as equal |
| Positive | Put `a` after `b` |

**Remember:**
- `a - b` → Ascending order (smallest to largest).
- `b - a` → Descending order (largest to smallest).

---

## 4. `slice()` vs `splice()`

Both methods work with portions of arrays, but they behave differently.

| Feature | `slice()` | `splice()` |
|---|---|---|
| Purpose | Extract a portion | Add, remove, or replace elements |
| Changes original array? | No | Yes |
| Returns | A new array | An array of removed elements |

### `slice()` example

```javascript
const fruits = ["Apple", "Mango", "Banana"];

const selected = fruits.slice(0, 2);

console.log(selected); // ["Apple", "Mango"]
console.log(fruits);   // Original unchanged
```

### `splice()` example

```javascript
const fruits = ["Apple", "Mango", "Banana"];

fruits.splice(1, 1);

console.log(fruits); // ["Apple", "Banana"]
```

**Remember:**
- `slice()` = Copy a portion without changing the original.
- `splice()` = Modify the original array.

---

