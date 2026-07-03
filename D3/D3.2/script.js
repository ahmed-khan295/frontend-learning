

//make an object and curd its details
/*const laptop={
    brand : "Dell",
    mode: "Latitude",
    ram:"16gb",
    price:"15000"
}

console.log(laptop.brand);
console.log(laptop.ram);
laptop.price="17000";
console.log(laptop.price);
laptop.color="Black";
delete laptop.mode;
console.log(laptop);
*/
const laptops = [
    {
        brand: "Dell",
        ram: "16GB",
        price: 180000
    },
    {
        brand: "HP",
        ram: "8GB",
        price: 150000
    },
    {
        brand: "Lenovo",
        ram: "32GB",
        price: 250000
    }
];


laptops.forEach(function(laptop){

    console.log(laptop);

});

for(i=0; i<laptops.length; i++){
    console.log(laptops[i]);
}