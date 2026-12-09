
// QuickBite Order Confirmation

const order = JSON.parse(localStorage.getItem("quickbite-order"));

const orderNumber = document.querySelector("#order-number");
const orderTotal = document.querySelector("#order-total");

if (order) {
    orderNumber.textContent = order.orderNumber;
    orderTotal.textContent = order.total.toFixed(2);
} else {
    orderNumber.textContent = "Unavailable";
    orderTotal.textContent = "0.00";
}

// QuickBite Celebration Confetti
function launchConfetti() {
    const colors = [
        "#F97316",
        "#16A34A",
        "#FFD700",
        "#EF4444",
        "#3B82F6",
        "#A855F7",
        "#EC4899"
    ];

    for (let i = 0; i < 120; i++) {
        const confetti = document.createElement("div");

        confetti.classList.add("confetti-piece");

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.setProperty(
            "--fall-duration",
            (Math.random() * 3 + 2) + "s"
        );

        confetti.style.animationDelay = Math.random() * 2 + "s";

        document.body.appendChild(confetti);

        confetti.addEventListener("animationend", () => {
            confetti.remove();
        });
    }
}

launchConfetti();
