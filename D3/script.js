/*console.log("Day 3");
const students = [
  "Ahmed",
  "Ali",
  "Ahsan",
  "Junaid",
  "Rafiq"  
];
console.log(students);
console.log("1st Student is:",students[0]);
console.log("2nd Student is:",students[1]);
console.log("3rd Student is:",students[2]);
console.log("Total Students are:",students.length);
students.push("Asif");
console.log(students);
//students.pop(2);
//console.log(students);
students[1]= "Talha";
console.log(students);

students[students.length-1]= "Tariq";
console.log(students);

students.shift();
console.log(students);
students.unshift("Zubair");
console.log(students);


*/

const students = [
    "Ahmed",
    "Usman",
    "Ali",
    "Sara"
];
students[0]="Muhammd Ahmed";
students.push("Hamza");
students.splice(1,1);
students.splice(2,1,"Bilal");
console.log(students);
