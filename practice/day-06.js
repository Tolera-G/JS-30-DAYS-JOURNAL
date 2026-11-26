 let messages = [
  "hello world", 
  "Welcome",
  "Keep Learning"
 ];
 let index=0;

let button = document.getElementById("changeButton");
let paragraph = document.querySelector("#message");

button.addEventListener("click", function(){
  paragraph.textContent=messages[index];
  index++;
  if(index===messages.length){
    index=0;
  }
  });
