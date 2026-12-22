
const recipes = [
    {
        id: 1,
        name: "Masala Dosa",
        category: "Breakfast",
        time: 25,
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500",
        ingredients: ["rice", "potato", "onion", "spices"],
        instructions: "Prepare potato masala. Spread dosa batter on a hot pan. Add masala and cook until crispy."
    },
    {
        id: 2,
        name: "Vegetable Biryani",
        category: "Lunch",
        time: 40,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500",
        ingredients: ["rice", "carrot", "beans", "onion", "spices"],
        instructions: "Cook vegetables with spices. Add soaked rice and water. Cook until rice is soft."
    },
    {
        id: 3,
        name: "Paneer Butter Masala",
        category: "Dinner",
        time: 30,
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500",
        ingredients: ["paneer", "tomato", "butter", "cream", "spices"],
        instructions: "Prepare tomato gravy with butter and spices. Add paneer and cream. Simmer and serve."
    },
    {
        id: 4,
        name: "Chocolate Cake",
        category: "Dessert",
        time: 50,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
        ingredients: ["flour", "sugar", "cocoa", "milk", "butter"],
        instructions: "Mix ingredients into a smooth batter. Bake until completely cooked."
    },
    {
        id: 5,
        name: "Idli Sambar",
        category: "Breakfast",
        time: 30,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500",
        ingredients: ["rice", "dal", "tomato", "vegetables"],
        instructions: "Steam idlis until soft. Prepare sambar using cooked dal, vegetables and spices."
    },
    {
        id: 6,
        name: "Veg Fried Rice",
        category: "Lunch",
        time: 20,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500",
        ingredients: ["rice", "carrot", "beans", "capsicum", "soy sauce"],
        instructions: "Stir-fry vegetables. Add cooked rice and soy sauce. Mix well and serve hot."
    }
];

let currentUser = localStorage.getItem("currentUser");

function getFavorites() {
    return JSON.parse(
        localStorage.getItem("favorites_" + currentUser) || "[]"
    );
}

function updateDashboard() {
    document.getElementById("recipeCount").textContent = recipes.length;
    document.getElementById("favoriteCount").textContent =
        getFavorites().length;

    document.getElementById("welcome").textContent =
        currentUser ? "Welcome, " + currentUser : "Welcome, Guest";
}

function showAuth() {
    document.getElementById("authSection").style.display = "block";
}

function hideAuth() {
    document.getElementById("authSection").style.display = "none";
}

function register() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Please enter username and password");
        return;
    }

    if (localStorage.getItem("user_" + username)) {
        alert("Username already exists!");
        return;
    }

    localStorage.setItem("user_" + username, password);

    document.getElementById("authMessage").textContent =
        "Registration successful! Please login.";
}

function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const savedPassword = localStorage.getItem("user_" + username);

    if (savedPassword && savedPassword === password) {
        currentUser = username;

        localStorage.setItem("currentUser", username);

        alert("Login successful!");

        hideAuth();
        updateDashboard();
        displayRecipes(recipes);
    } else {
        alert("Invalid username or password!");
    }
}

function logout() {
    localStorage.removeItem("currentUser");
    currentUser = null;

    updateDashboard();
    displayRecipes(recipes);

    alert("Logged out successfully!");
}

function displayRecipes(data) {
    const container = document.getElementById("recipeContainer");
    const favorites = getFavorites();

    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = "<p>No recipes found!</p>";
        return;
    }

    data.forEach(recipe => {
        const isFavorite = favorites.includes(recipe.id);

        container.innerHTML += `
            <div class="recipe-card">
                <img src="${recipe.image}" alt="${recipe.name}">
                <h3>${recipe.name}</h3>
                <p>Category: ${recipe.category}</p>
                <p>Cooking Time: ${recipe.time} minutes</p>

                <button onclick="showDetails(${recipe.id})">
                    View Recipe
                </button>

                <button onclick="toggleFavorite(${recipe.id})">
                    ${isFavorite ? "❤️ Saved" : "🤍 Favourite"}
                </button>
            </div>
        `;
    });
}

function searchRecipes() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const category = document.getElementById("category").value;
    const ingredients = document.getElementById("ingredientInput")
        .value.toLowerCase()
        .split(",")
        .map(item => item.trim())
        .filter(Boolean);

    const maxTime = document.getElementById("timeFilter").value;

    const filtered = recipes.filter(recipe => {
        const nameMatch = recipe.name.toLowerCase().includes(search);

        const categoryMatch =
            category === "All" || recipe.category === category;

        const ingredientMatch = ingredients.every(item =>
            recipe.ingredients.some(ingredient =>
                ingredient.includes(item)
            )
        );

        const timeMatch =
            maxTime === "All" || recipe.time <= Number(maxTime);

        return nameMatch && categoryMatch &&
               ingredientMatch && timeMatch;
    });

    document.getElementById("recipeDetails").style.display = "none";

    displayRecipes(filtered);
}

function toggleFavorite(id) {
    if (!currentUser) {
        alert("Please login to save favourite recipes!");
        showAuth();
        return;
    }

    let favorites = getFavorites();

    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem(
        "favorites_" + currentUser,
        JSON.stringify(favorites)
    );

    updateDashboard();
    displayRecipes(recipes);
}

function showFavorites() {
    if (!currentUser) {
        alert("Please login to view favourites!");
        showAuth();
        return;
    }

    const favorites = getFavorites();

    const favoriteRecipes = recipes.filter(recipe =>
        favorites.includes(recipe.id)
    );

    displayRecipes(favoriteRecipes);
}

function showDetails(id) {
    const recipe = recipes.find(item => item.id === id);

    const details = document.getElementById("recipeDetails");

    details.innerHTML = `
        <h2>${recipe.name}</h2>
        <p><b>Category:</b> ${recipe.category}</p>
        <p><b>Cooking Time:</b> ${recipe.time} minutes</p>

        <h3>Ingredients</h3>

        <ul>
            ${recipe.ingredients.map(item =>
                `<li>${item}</li>`
            ).join("")}
        </ul>

        <h3>Cooking Instructions</h3>

        <p>${recipe.instructions}</p>

        <button onclick="closeDetails()">Close Recipe</button>
    `;

    details.style.display = "block";

    details.scrollIntoView({ behavior: "smooth" });
}

function closeDetails() {
    document.getElementById("recipeDetails").style.display = "none";
}

updateDashboard();
displayRecipes(recipes);
