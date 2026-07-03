console.log("Welcome to Javascript")



const hmbtn = document.getElementById("hm-btn");
hmbtn.addEventListener("click", function(){
alert("Welcome to our Page.")
});
hmbtn.innerHTML="CLICK HERE"


const homewell = document.getElementById("homewell");
homewell.textContent = "WELCOME THE HOMEPAGE";
homewell.style.color="purple";
homewell.style.fontSize="29px";

const headcolor = document.getElementById("headcolor");
headcolor.style.color="green"

const button = document.getElementById("str-btn"); // Select the button
const about = document.getElementById("about");   // Select the About section

button.addEventListener("click", function () {
 event.preventDefault();
    alert("Frontend Engineering Journey Started 🚀");

    setTimeout(function () {
        about.style.display = "none"; // Hide the About section
    }, 3000);

});