//Exercise-1: Numbers
 const marks=[45, 67, 89, 90, 100, 234, 56, 78, 188, 99];

 const add=marks.map(mark =>{

 return mark+2});
 console.log(add);

 const passedMarks=marks.filter(mark=> {
    return mark>=50;
 });

 console.log(passedMarks);

 const foundMark=marks.find(mark=> {
    return mark===45;
 });

 console.log(foundMark);
 //Exercise-2: Objects
 const students = [
  { name: "Abel", score: 82 },
  { name: "Sara", score: 47 },
  { name: "Kebede", score: 64 },
];
//use map() to get an array of only thenames.

const studentNames = students.map(student => {
  return student.name;
});

console.log(studentNames);
 
const StudentsAbove60= students.filter(student => {
    return student.score>=60;
});
console.log(StudentsAbove60);
//pratice find() in objects
 const foundStudents=students.find(student=> {
    return student.name==="Sare";
 });
 //Exercise-3: Prediction Challenge
 console.log(foundStudents);
 console.log(marks.filter(m => m > 100));//234,188
 console.log(marks.find(m => m > 100));//234
 console.log(marks.map(m => m > 50));//[67, 89, 90, 100, 234, 56, 78, 188, 99]
