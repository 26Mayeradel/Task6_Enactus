// Get student information from user input
let custName = String(prompt("Enter Name:"));
let product = String(prompt("Enter Product:"));
let price = Number(prompt("Enter Price:"));
let Quantity = Number(prompt("Enter Quantity:"));
let state = String(prompt("Enter state:"));
let total=price*Quantity;
let bonus=0;
if(Quantity>3){
    bonus=total*0.1;
}
document.getElementById("welc").innerHTML = "Welcome with you : ";
document.getElementById("name").innerHTML = custName;
document.getElementById("product").innerHTML ="Product : " +product;
document.getElementById("price").innerHTML = "Price: "+price;
document.getElementById("Quantity").innerHTML = "Quantity: "+Quantity;
document.getElementById("state").innerHTML = "State: "+state;
document.getElementById("totalprice").innerHTML = "Total price: "+total;

// operation

document.getElementById("op1").innerHTML = "Total Price = "+total;
document.getElementById("bonus").innerHTML = "Bonus Discount = "+bonus;

// Type of

console.log(typeof custName);
console.log(typeof price);
console.log(typeof Quantity);

// bonus 

if(total>=10000)
    document.getElementById("vip").innerHTML = "VIP Customer";
else
    document.getElementById("vip").style.display = "none";

if(state==="paid"&&total>5000)
    document.getElementById("orderST").innerHTML = "Priority Order";
else
    document.getElementById("orderST").innerHTML = "Regular Order";

// Button

document.getElementById("Click").addEventListener("click", function() {
    alert("Order is being processed!");
});
