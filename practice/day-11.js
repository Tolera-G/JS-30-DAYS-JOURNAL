// Exercise 1: Get the sum using reduce()
const nums = [4, 8, 15, 16, 23, 42];
const sum = nums.reduce((acc, current) => {
  return acc + current;
}, 0);

console.log(sum); // 108