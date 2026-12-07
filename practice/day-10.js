//Exercise-1: Numbers
 const marks=[45, 67, 89, 90, 100, 34, 56, 78, 88, 99];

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