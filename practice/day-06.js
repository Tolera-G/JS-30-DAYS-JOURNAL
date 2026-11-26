let button = document.getElementById("changeButton");
let paragraph = document.getElementById("message");

button.addEventListener("click", function(){
  paragraph.textContent="The text has changed";
});