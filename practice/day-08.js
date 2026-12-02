/*
//Exercise 1: Array basics.

let courses = [
    "HTML",
    "CSS",
    "JavaScript",
    "Java",
    "Python"
];
console.log(courses[0]); // HTML
console.log(courses[courses.length-1]); // Python
courses[2] = "TypeScript";
console.log(courses[2]); // TypeScript
courses.push("PHP");
courses.unshift("C++");
courses.pop();

console.log(courses.length);
//Execise 2: Three loops, one job.

 for(let i=0; i<courses.length; i++){
     console.log(courses[i]);
 }
let courses = [
    "HTML",
    "CSS",
    "JavaScript",
    "Java",
    "Python"
];
 for(const course of courses){
     console.log(course);
 }
 let count=0;
 while(count<courses.length){
     console.log(courses[count]);
     count++;
 }
 //for loop to print each course with its position number.
  for(let i=0; i<courses.length; i++ ){
    console.log(`${i+i}.${courses[i]}`);
  }*/
  //Loops without helpers.
//summ of all idexes
const marks = [72, 85, 40, 91, 58];

let sum = 0;

for (let i = 0; i < marks.length; i++) {
    sum += marks[i];
}
console.log("Sum:", sum);
 //highest mark
 let highestMark = marks[0];
 for (let i = 1; i < marks.length; i++) {
     if (marks[i] > highestMark) {  
        highestMark = marks[i];
        }
    }
    console.log("Highest mark:", highestMark);