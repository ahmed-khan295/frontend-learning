function intro(name, age){
    console.log(`My name is ${name}`);
    console.log("I am "+ age + " years old");
}

intro("Muhammad Ahmed Khan", 22);

function mul(a, b){
    return a * b;


}
const result = mul(8, 5);
console.log(result);  

const laptop={
brand:"Dell",
model:"2025",
price:"12000"
}

function showlaptop(laptop){
console.log(laptop.brand);
}
showlaptop(laptop);

const mul = (c, d)=> {
return c * d;
};

console.log(mul(3,8));

const welcome = (name) =>{
    console.log(`My name is ${name}`);
}
welcome("Muhammad Ahmed Khan");

const skills = [
    "HTML",
    "CSS",
    "JS"
]

skills.forEach(skill =>{
console.log(skill);
});