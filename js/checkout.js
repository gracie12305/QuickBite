
// QuickBite Checkout

const checkoutSummary = document.querySelector("#checkout-summary");
const checkoutTotal = document.querySelector("#checkout-total");


const checkoutMessage = document.querySelector("#checkout-message");
const cart = JSON.parse(localStorage.getItem("quickbite-cart")) || [];
console.log("Checkout cart:", cart);
function displayOrderSummary() {
    if (cart.length === 0) {
        checkoutSummary.innerHTML = "<p>Your cart is empty. Please add products before checkout.</p>";
        checkoutTotal.textContent = "0.00";
        return;
    }

    checkoutSummary.innerHTML = "";

    cart.forEach((item) => {
        const orderItem = document.createElement("p");

        orderItem.textContent =
            `${item.name} × ${item.quantity} - E${(item.price * item.quantity).toFixed(2)}`;

        checkoutSummary.appendChild(orderItem);
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    checkoutTotal.textContent = total.toFixed(2);
}

displayOrderSummary();


// Show delivery address when Delivery is selected
const orderMethod = document.querySelector("#order-method");
const addressContainer = document.querySelector("#address-container");
const deliveryAddress = document.querySelector("#delivery-address");

orderMethod.addEventListener("change", () => {
    if (orderMethod.value === "Delivery") {
        addressContainer.hidden = false;
        deliveryAddress.required = true;
    } else {
        addressContainer.hidden = true;
        deliveryAddress.required = false;
        deliveryAddress.value = "";
    }
});

// Process and save customer order
const checkoutForm = document.querySelector("#checkout-form");


checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    try {
        if (cart.length === 0) {
            alert("Your cart is empty. Please add products before ordering.");
            return;
        }

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        const order = {
            orderNumber: "QB" + Date.now(),
            customerName: document.querySelector("#customer-name").value,
            email: document.querySelector("#customer-email").value,
            phone: document.querySelector("#customer-phone").value,
            orderMethod: orderMethod.value,
            address: orderMethod.value === "Delivery"
                ? deliveryAddress.value
                : "Customer collection",
            items: [...cart],
            total: total,
            status: "Order Received",
            date: new Date().toLocaleString()
        };

        localStorage.setItem("quickbite-order", JSON.stringify(order));

        const orderHistory =
            JSON.parse(localStorage.getItem("quickbite-orders")) || [];

        orderHistory.push(order);

        localStorage.setItem("quickbite-orders", JSON.stringify(orderHistory));

        localStorage.removeItem("quickbite-cart");

        window.location.href = "confirmation.html";

    } catch (error) {
        console.error("Checkout error:", error);

        checkoutMessage.textContent =
            "Sorry! We couldn't process your order. Please try again.";

        checkoutMessage.className = "error-message";
    }
    
});
