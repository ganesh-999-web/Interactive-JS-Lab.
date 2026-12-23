let cart = [];
function addToCart(name, price) {
    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].quantity++;
            found = true;
            break;
        }
    }
    if (found === false) {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    displayCart();
}
function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");
    let total = 0;
    cartItems.innerHTML = "";
    if (cart.length === 0) {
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
                    <button onclick="removeItem(${i})">
                        Remove
                    </button>
                </span>
            </div>
        `;
    }
    totalElement.textContent = "₹" + total;
}
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}
function placeOrder() {
    if (cart.length === 0) {
        alert("Please add food items to your cart first.");
        return;
    }
    let answer = confirm("Do you want to place your order?");
    if (answer === true) {
        alert("Your order has been placed successfully!");
        cart = [];
        displayCart();
    }
}

