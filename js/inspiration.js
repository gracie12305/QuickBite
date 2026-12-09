
// QuickBite - Meal Inspiration API

const inspirationContainer = document.querySelector("#inspiration-container");
const inspirationSearch = document.querySelector("#inspiration-search");
const searchButton = document.querySelector("#search-meals");

// Fetch meals from TheMealDB
async function fetchMeals(searchTerm = "chicken") {
    inspirationContainer.innerHTML = "<p>Finding delicious meals...</p>";

    try {
        const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`
        );

        if (!response.ok) {
            throw new Error("Unable to retrieve meals.");
        }

        const data = await response.json();

        displayInspiration(data.meals || []);

    } catch (error) {
        console.error("Meal API error:", error);
        inspirationContainer.innerHTML =
            "<p>Sorry! We couldn't load meal inspiration. Please try again.</p>";
    }
}

// Display meals on the page
function displayInspiration(meals) {
    inspirationContainer.innerHTML = "";

    if (meals.length === 0) {
        inspirationContainer.innerHTML =
            "<p>No meals found. Try another search.</p>";
        return;
    }

    meals.forEach((meal) => {
        const mealCard = document.createElement("article");
        mealCard.classList.add("meal-card");

        mealCard.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="meal-info">
                <h3>${meal.strMeal}</h3>
                <p>Category: ${meal.strCategory || "Various"}</p>
                <p>Origin: ${meal.strArea || "International"}</p>
                <a href="${meal.strSource || meal.strYoutube || `https://www.themealdb.com/meal/${meal.idMeal}`}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="button">
                   View Recipe
                </a>
            </div>
        `;

        inspirationContainer.appendChild(mealCard);
    });
}

// Search button event
searchButton.addEventListener("click", () => {
    const searchTerm = inspirationSearch.value.trim();

    if (searchTerm) {
        fetchMeals(searchTerm);
    } else {
        fetchMeals("chicken");
    }
});

// Load meals when the page opens
fetchMeals();

// Fetch food categories from TheMealDB
const categoriesContainer = document.querySelector("#api-categories");

async function fetchCategories() {
    try {
        const response = await fetch(
            "https://www.themealdb.com/api/json/v1/1/categories.php"
        );

        if (!response.ok) {
            throw new Error("Unable to load food categories.");
        }

        const data = await response.json();

        categoriesContainer.innerHTML = "";

        data.categories.forEach((category) => {
            const button = document.createElement("button");

            button.classList.add("button");
            button.textContent = category.strCategory;
            button.type = "button";

            button.addEventListener("click", () => {
                fetchMealsByCategory(category.strCategory);
            });

            categoriesContainer.appendChild(button);
        });

    } catch (error) {
        console.error("Category API error:", error);
        categoriesContainer.innerHTML =
            "<p>Sorry! Food categories could not be loaded.</p>";
    }
}

// Load categories when the page opens
fetchCategories();


// Fetch meals by selected category
async function fetchMealsByCategory(category) {
    inspirationContainer.innerHTML = "<p>Finding delicious meals...</p>";

    try {
        const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`
        );

        if (!response.ok) {
            throw new Error("Unable to filter meals.");
        }

        const data = await response.json();
        displayInspiration(data.meals || []);

    } catch (error) {
        console.error("Category filtering error:", error);
        inspirationContainer.innerHTML =
            "<p>Sorry! We couldn't load meals in this category.</p>";
    }
}
