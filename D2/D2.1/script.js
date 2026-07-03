const change = document.querySelector("#change");
const b1 = document.querySelector("#b1");
b1.addEventListener("click", function(){
change.classList.add("red-theme")
change.classList.remove("blue-theme")
});

const b2 = document.querySelector("#b2");
b2.addEventListener("click", function(){
change.classList.remove("red-theme")
change.classList.add("blue-theme")
});