 let messages = [
  "hello world", 
  "Welcome",
  "Keep Learning"
 ];
 let index=0;

let button = document.getElementById("changeButton");
let paragraph = document.getElementById("message");
let input=document.getElementById("numberInput");
let button2=document.getElementById("calculateButton");
let paragraph2=document.getElementById("result");

button2.addEventListener("click", function(){
  let userInput = input.value;
  let number = Number(userInput);
  let double=number*2;
  paragraph2.textContent = "Double: " + double;

});

button.addEventListener("click", function(){
  paragraph.textContent=messages[index];
  index++;
  if(index===messages.length){
    index=0;
  }
  });
