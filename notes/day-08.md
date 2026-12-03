# Day 08 – Arrays and Loops

## 1. What I Learned

### Arrays
An array stores multiple values in a single variable.

```javascript
const courses = ["HTML", "CSS", "JavaScript", "Java", "Python"];
```

Key points:
- Array indexes start at `0`.
- `array.length` returns the number of items.
- The last item's index is `array.length - 1`.
- `push()` adds an item at the end.
- `pop()` removes the last item.
- `unshift()` adds an item at the beginning.
- `shift()` removes the first item.

### Loops
Loops repeat a block of code while a condition allows them to continue.

**For loop:** Useful when working with indexes.

```javascript
for (let i = 0; i < courses.length; i++) {
    console.log(`${i + 1}. ${courses[i]}`);
}
```

**For...of loop:** Useful when we need each item directly.

```javascript
for (const course of courses) {
    console.log(course);
}
```

**While loop:** Repeats as long as its condition is true.

```javascript
let count = 1;

while (count <= 3) {
    console.log(count);
    count++;
}
```

An infinite loop happens when the stopping condition never becomes false. Always make sure the loop can eventually stop.

## 2. Practical Exercises

### Exercise 1: Array Basics
- Created an array containing five course names.
- Accessed the first and last items.
- Changed the second item.
- Added items using `push()` and `unshift()`.
- Removed an item using `pop()`.
- Checked the array length after each change.

### Exercise 2: Printing Array Items
Used a `for` loop and template literals to print numbered course names.

```javascript
for (let i = 0; i < courses.length; i++) {
    console.log(`${i + 1}. ${courses[i]}`);
}
```

### Exercise 3: Sum and Highest Mark
Used a loop without `reduce()` or `Math.max()` to calculate the sum and find the highest mark.

```javascript
const marks = [72, 85, 40, 91, 58];

let sum = 0;
let highest = marks[0];

for (let i = 0; i < marks.length; i++) {
    sum += marks[i];

    if (marks[i] > highest) {
        highest = marks[i];
    }
}

console.log("Sum:", sum);
console.log("Highest mark:", highest);
```

**Output:**
- Sum: `346`
- Highest mark: `91`

## 3. Important Takeaways

1. Arrays help organize multiple values.
2. Indexes start at zero, not one.
3. Loops help avoid repeating the same code manually.
4. A `for` loop provides the index, while `for...of` provides the item.
5. Variables declared before a loop can store results and update during each iteration.
6. Always ensure loops have a way to stop.

## 4. Day 08 Summary

Today I learned how to store, access, modify, and process array items using loops. I also practiced calculating values from an array without relying on built-in helper methods.

**Next:** Continue practicing loops and learn how to use them with conditions and arrays in real JavaScript tasks.