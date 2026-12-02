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

console.log(courses.length);*/
//Execise 2: Three loops, one job.
let courses = [
    "HTML",
    "CSS",
    "JavaScript",
    "Java",
    "Python"
];
 for(let i=0; i<courses.length; i++){
     console.log(courses[i]);
 }