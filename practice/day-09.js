let student={
    maqaa:"john",
    age:20,
    sex:"male"
}
student.department="SE";
student["university"]="Jimma University";
student.age=93;
delete student.maqaa;
console.log(student);
console.log("email" in student);
//Object referencing
let user = {
  name: "Tolera"
};
let admin=user;
admin.name="Abeni";
console.log(user.name);
//Comparing Objects
let first= {
    score: 100
};
let second= first;

let third={
    score: 100
};

console.log(first===second);
console.log(first===third);