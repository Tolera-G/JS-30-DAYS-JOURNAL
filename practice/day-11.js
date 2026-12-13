// Exercise 1: Get the sum using reduce()
const nums = [4, 8, 15, 16, 23, 42];
const sum = nums.reduce((acc, current) => {
  return acc + current;
}, 0);

console.log(sum); // 108
//Get the largest number using reduce()
const largest = nums.reduce((acc, current) => {
  return current > acc ? current : acc;
}, 0);

console.log(largest); // 42
//Exercise 2: Plain .sort() method
const numss=[100, 25, 9, 100, 3];
 numss.sort();
 console.log(numss);
 //Sort from smallest to largest
 numss.sort((a, b)=>a-b);
 console.log(numss);
//Sort from largest to smallest
nums.sort((a, b) => b - a);

console.log(nums);
//Make a sorted copy without changing the original
const number=[100,25,9,1000,3];
const sortedNums=number.slice().sort((a,b) => a-b);

console.log(sortedNums);
//some(): Is there any failing score?
const scores = [72, 55, 38, 90];
const hasFail=scores.some()(score=> score<50);
console.log(hasFail);
//every(); Are all scores passing?
const allPassing = scores.every(score => score >= 50);

console.log(allPassing); // false
//includes(): Does the array contain 90?
const hasNinety = scores.includes(90);

console.log(hasNinety); // true
//Task 4 — Test all three with an empty array
const emptyScores = [];

console.log(emptyScores.some(score => score < 50));
console.log(emptyScores.every(score => score >= 50));
console.log(emptyScores.includes(90));