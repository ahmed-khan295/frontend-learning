const task = document.createElement("li");
task.textContent = "NEXT";

const unorder = document.querySelector("#unorder");
unorder.appendChild(task);

const e1 =document.createElement("li");
e1.textContent="CPP";
const e2 =document.createElement("li");
e2.textContent="C-SHARP";
const e3 =document.createElement("li");
e3.textContent="ANGULAR";

unorder.appendChild(e1);
unorder.appendChild(e2);
unorder.appendChild(e3);

const tasklist = document.querySelector("#tasklist");
const tasks = [
"LEARN HTML",
"LEARN PYTHON",
"LEARN CPP"
];
tasks.forEach(function(task){
    const l1= document.createElement("li");
    l1.textContent =task;
    tasklist.appendChild(l1)
});
