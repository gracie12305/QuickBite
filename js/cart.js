
// QuickBite Shopping Cart

let cart = JSON.parse(localStorage.getItem("quickbite-cart")) || [];

function saveCart() {
    localStorage.setItem("quickbite-cart", JSON.stringify(cart));
}

function displayCart() {
    const cartContainer = document.querySelector("#cart-container");
    const cartTotal = document.querySelector("#cart-total");

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is currently empty.</p>";
        cartTotal.textContent = "0.00";
        return;
    }

    cartContainer.innerHTML = "";

    cart.forEach((item) => {
        const cartItem = document.createElement("article");
        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>Price: E${item.price.toFixed(2)}</p>
        <div class="quantity-controls">
            <button class="quantity-btn" data-action="decrease" data-id="${item.id}">−</button>
            <span>${item.quantity}</span>
            <button class="quantity-btn" data-action="increase" data-id="${item.id}">+</button>
        </div>
        <button class="remove-btn" data-action="remove" data-id="${item.id}">
            Remove
        </button>
      </div>
    `;

        cartContainer.appendChild(cartItem);
    });


    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    cartTotal.textContent = total.toFixed(2);
}

displayCart();


const cartContainer = document.querySelector("#cart-container");

cartContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find((product) => product.id === productId);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    } else if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter((product) => product.id !== productId);
        }
    } else if (action === "remove") {
        cart = cart.filter((product) => product.id !== productId);
    }

    saveCart();
    displayCart();
});

// Clear all products from the shopping cart
const clearCartButton = document.querySelector("#clear-cart");

clearCartButton.addEventListener("click", () => {
    cart = [];

    saveCart();
    displayCart();
});

