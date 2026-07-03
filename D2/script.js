const title = document.querySelector("#title");

title.classList.toggle("highlight");
console.log(title.classList.contains("highlight"));

const input = document.querySelector("#taskinp");
input.placeholder = "Type your task here.";

const list = document.querySelectorAll(".list");
console.log(list);
list.forEach(function(item){
    item.style.color = "purple";
    item.style.font = "20px";
    
});

const head = document.querySelectorAll(".head")
head.forEach(function(items){
    items.style.color = "red";
});

const form = document.querySelectorAll(".for");
form.forEach(function(ite){
ite.style.color="green";
});


const bot = document.querySelector("#bot");

bot.addEventListener("click", function(){
    title.classList.toggle("highlight")
});