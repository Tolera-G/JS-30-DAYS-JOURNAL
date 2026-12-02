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
 }*/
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
  }