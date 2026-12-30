const CanteenName = "Rgukt student canteen";
alert("Welcome to Rgukt student canteen");
let foodItems = [];
const gst = 5;
gsap.from("#heading",{
    opacity: 0,
    duration:5
});
AOS.init();
function animateBill(amount) {
    let count = new CountUp.CountUp(
        "finalTotal",
        amount,
        {
            prefix: "₹",
            decimals: 2,
            duration: 1
        }
    );
    count.start();
}
let add = document.querySelectorAll(".add");
for (let i = 0; i < add.length; i++) {
    add[i].addEventListener("click", function() {
        let foodName = add[i].getAttribute("data-name");
        let foodPrice = Number(add[i].getAttribute("data-price"));
        addFood(foodName, foodPrice);
    });
}
function addFood(name, price) {
    let check = 0;
    for (let i = 0; i < foodItems.length; i++) {
        if (foodItems[i].name == name) {
            foodItems[i].quantity++;
            check = 1;
        }
    }
    if (check == 0) {
        foodItems.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    alert(name + " added successfully");
    showCart();
}
function showCart() {
    let output = document.getElementById("cart-items");
    let totalPrice = 0;
    output.innerHTML = "";
    if (foodItems.length == 0) {
        output.innerHTML = "<p>Your cart is empty.</p>";
    }
    for (let i = 0; i < foodItems.length; i++) {
        let price = foodItems[i].price * foodItems[i].quantity;
        totalPrice = totalPrice + price;
        output.innerHTML +=
        "<div class='cart-item'>" +
        "<span>" + foodItems[i].name + " x " +
        foodItems[i].quantity + "</span>" +
        "<span>₹" + price +
        " <button class='remove' data-index='" + i +
        "'>Remove</button></span></div>";
    }
    let cut = 0;
    if (totalPrice >= 200) {
        cut = totalPrice * 10 / 100;
    }
    let amount = totalPrice - cut;
    let tax = amount * gst / 100;
    let billAmount = amount + tax;
    document.getElementById("total").innerHTML =
    "₹" + totalPrice.toFixed(2);
    document.getElementById("discount").innerHTML =
    "₹" + cut.toFixed(2);
    document.getElementById("gst").innerHTML =
    "₹" + tax.toFixed(2);
    animateBill(billAmount);
}
document.getElementById("cart-items").addEventListener("click", function(event) {
    if (event.target.className == "remove") {
        let position = Number(event.target.getAttribute("data-index"));
        foodItems.splice(position, 1);
        showCart();
    }
});
document.getElementById("order").addEventListener("click", function() {
    if (foodItems.length == 0) {
        alert("Please select food items first.");

    } else {
        let choice = confirm("Do you want to place the order?");
        if (choice == true) {
            let person = prompt("Enter your name:");
            if (person == null || person.trim() == "") {
                alert("Please enter your name.");

            } else {
                document.getElementById("customer").innerHTML =
                "Customer Name: " + person;
                alert("Thank you " + person + "! Order placed successfully.");
                foodItems = [];
                showCart();
            }
        }
    }
});
