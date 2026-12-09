
const mealContainer = document.querySelector("#meal-container");
const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");

function displayMeals(items) {
    mealContainer.innerHTML = "";

    if (items.length === 0) {
        mealContainer.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach((product) => {
        const mealCard = document.createElement("article");
        mealCard.classList.add("meal-card");

        mealCard.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="meal-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p class="product-price">E${product.price.toFixed(2)}</p>
        <button class="button add-to-cart" data-product-id="${product.id}" type="button">
            Add to Cart
        </button>
      </div>
    `;

        mealContainer.appendChild(mealCard);
    });
}

displayMeals(products);

// Search products by name
searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase();

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(searchTerm)
    );

    displayMeals(filteredProducts);
});

// Filter products by category
categoryFilter.addEventListener("change", () => {
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter((product) => {
        return selectedCategory === "" || product.category === selectedCategory;
    });

    displayMeals(filteredProducts);
});


// Populate category dropdown
const categories = [...new Set(products.map((product) => product.category))];

categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
});



// Add products to the shopping cart
mealContainer.addEventListener("click", (event) => {
    const button = event.target.closest(".add-to-cart");

    if (!button) return;

    const productId = Number(button.dataset.productId);

    const selectedProduct = products.find(
        (product) => product.id === productId
    );

    let cart = JSON.parse(localStorage.getItem("quickbite-cart")) || [];

    const existingItem = cart.find(
        (item) => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...selectedProduct,
            quantity: 1
        });
    }

    localStorage.setItem("quickbite-cart", JSON.stringify(cart));

    alert(`${selectedProduct.name} added to your cart!`);
});
