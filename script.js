const CanteenName = "Rgukt Student Canteen";
let cart = [];
const gstRate = 5;
function addToCart(name, price) {
    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].quantity++;
            found = true;
            break;
        }
    }
    if (found == false) {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    alert(name + " added to cart!");
    displayCart();
}
function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");
    let discountElement = document.getElementById("discount");
    let gstElement = document.getElementById("gst");
    let finalElement = document.getElementById("finalTotal");
    let total = 0;
    cartItems.innerHTML = "";
    if (cart.length == 0) {
        cartItems.innerHTML =
        '<p class="empty-cart">Your cart is empty. Add something tasty!</p>';
    }
    for (let i = 0; i < cart.length; i++) {
        let itemTotal = cart[i].price * cart[i].quantity;
        total = total + itemTotal;
        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${cart[i].name} × ${cart[i].quantity}</span>
                <span>
                    ₹${itemTotal}
                    <button onclick="removeItem(${i})">Remove</button>
                </span>
            </div>
        `;
    }
    let discount = 0;
    if (total >= 200) {
        discount = total * 0.10;
    }
    let amount = total - discount;
    let gst = amount * gstRate / 100;
    let finalBill = amount + gst;
    totalElement.textContent = "₹" + total.toFixed(2);
    discountElement.textContent = "₹" + discount.toFixed(2);
    gstElement.textContent = "₹" + gst.toFixed(2);
    finalElement.textContent = "₹" + finalBill.toFixed(2);
}
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}
const calculateDiscount = (amount) => amount * 0.10;
function placeOrder() {
    if (cart.length == 0) {
        alert("Please add food items to your cart first.");
        return;
    }
    let answer = confirm("Do you want to place your order?");
    if (answer == true) {
        let customerName = prompt("Enter your name:");
        if (customerName == null || customerName == "") {
            alert("Please enter your name to place the order.");
            return;
        }
        document.getElementById("customer").textContent =
        "Customer Name: " + customerName;
        alert("Thank you " + customerName +
        "! Your order has been placed successfully.");
        cart = [];
        displayCart();
    }
}
