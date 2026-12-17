const recipes = [
  {
    id: "apple-crumble", name: "Apple & Blackberry Crumble", category: "Dessert", emoji: "🍰",
    image: "photo-1563805042-7684c019e1cb", time: 50, rating: 4.9, difficulty: "Easy",
    description: "Warm, jammy berries tucked under a golden oat crumble. Best served with a scoop of vanilla ice cream.",
    ingredients: ["3 apples, peeled and sliced", "1 cup blackberries", "½ cup rolled oats", "⅓ cup cold butter", "⅓ cup brown sugar", "½ tsp cinnamon"],
  },
  {
    id: "banana-pancakes", name: "Banana Pancakes", category: "Dessert", emoji: "🍰",
    image: "photo-1528207776546-365bb710ee93", time: 20, rating: 4.8, difficulty: "Easy",
    description: "Fluffy golden pancakes with ripe banana in every bite. A slow-morning favorite that comes together fast.",
    ingredients: ["1 ripe banana", "1 cup all-purpose flour", "¾ cup milk", "1 egg", "1 tsp baking powder", "Maple syrup, to serve"],
  },
  {
    id: "bakewell-tart", name: "Rustic Bakewell Tart", category: "Dessert", emoji: "🍰",
    image: "photo-1488477181946-6428a0291777", time: 65, rating: 4.7, difficulty: "Medium",
    description: "A buttery almond filling, a little berry jam, and a crisp pastry shell make this a proper teatime treat.",
    ingredients: ["1 sheet shortcrust pastry", "½ cup raspberry jam", "¾ cup ground almonds", "½ cup softened butter", "½ cup caster sugar", "2 eggs"],
  },
  {
    id: "chicken-bowl", name: "Herby Chicken Bowl", category: "Chicken", emoji: "🍗",
    image: "photo-1546069901-ba9599a7e63c", time: 35, rating: 4.9, difficulty: "Easy",
    description: "Juicy herbed chicken, crunchy greens, and a bright lemon dressing in one colorful bowl.",
    ingredients: ["2 chicken breasts", "2 cups cooked grains", "1 cucumber, chopped", "1 cup cherry tomatoes", "2 tbsp olive oil", "Fresh herbs and lemon"],
  },
  {
    id: "beef-rice", name: "Ginger Beef Rice Bowl", category: "Beef", emoji: "🥩",
    image: "photo-1512058564366-18510be2db19", time: 30, rating: 4.8, difficulty: "Easy",
    description: "Savory, sticky ginger beef with crisp vegetables and fluffy rice. Weeknight comfort in half an hour.",
    ingredients: ["300g thinly sliced beef", "2 cups cooked rice", "1 tbsp fresh ginger", "2 tbsp soy sauce", "1 bell pepper", "2 spring onions"],
  },
  {
    id: "lamb-meatballs", name: "Spiced Lamb Meatballs", category: "Lamb", emoji: "🍖",
    image: "photo-1529042410759-befb1204b468", time: 40, rating: 4.7, difficulty: "Medium",
    description: "Tender, gently spiced lamb meatballs with a cool herby yogurt dip and warm flatbread.",
    ingredients: ["400g ground lamb", "½ small onion, grated", "1 tsp ground cumin", "½ cup Greek yogurt", "Fresh mint", "4 warm flatbreads"],
  },
  {
    id: "roasted-salmon", name: "Lemon Roasted Salmon", category: "Seafood", emoji: "🐟",
    image: "photo-1467003909585-2f8a72700288", time: 25, rating: 4.9, difficulty: "Easy",
    description: "Tender salmon with a bright lemon crust, ready in minutes and lovely alongside whatever greens you have.",
    ingredients: ["2 salmon fillets", "1 lemon, zested and sliced", "1 tbsp olive oil", "1 garlic clove", "Fresh dill", "Tender greens, to serve"],
  },
  {
    id: "tomato-pasta", name: "Creamy Tomato Pasta", category: "Pasta", emoji: "🍝",
    image: "photo-1473093295043-cdd812d0e601", time: 25, rating: 4.8, difficulty: "Easy",
    description: "A silky tomato sauce, plenty of parmesan, and a little basil. Simple pantry magic at its best.",
    ingredients: ["250g pasta", "1 cup cherry tomatoes", "¼ cup cream", "2 garlic cloves", "⅓ cup parmesan", "Fresh basil leaves"],
  },
  {
    id: "garden-salad", name: "Everyday Garden Salad", category: "Vegetarian", emoji: "🥗",
    image: "photo-1512621776951-a57141f2eefd", time: 15, rating: 4.6, difficulty: "Easy",
    description: "Crisp, colorful vegetables tossed with a punchy lemon dressing and crunchy toasted seeds.",
    ingredients: ["4 cups mixed greens", "1 cucumber", "1 cup cherry tomatoes", "2 tbsp toasted seeds", "2 tbsp olive oil", "1 lemon"],
  },
  {
    id: "veggie-tacos", name: "Roasted Veggie Tacos", category: "Miscellaneous", emoji: "🌮",
    image: "photo-1551504734-5ee1c4a1479b", time: 30, rating: 4.7, difficulty: "Easy",
    description: "Smoky roasted vegetables, creamy avocado, and a squeeze of lime, all wrapped up in a warm tortilla.",
    ingredients: ["6 small tortillas", "1 red bell pepper", "1 zucchini", "1 ripe avocado", "1 tsp smoked paprika", "1 lime"],
  },
  {
    id: "apple-french-toast", name: "Caramel Apple Toast", category: "Dessert", emoji: "🍰",
    image: "photo-1484723091739-30a097e8f929", time: 20, rating: 4.6, difficulty: "Easy",
    description: "Cinnamon-kissed apples piled over crisp, custardy toast for a little breakfast-meets-dessert moment.",
    ingredients: ["2 thick slices brioche", "1 apple, sliced", "1 egg", "¼ cup milk", "1 tsp cinnamon", "1 tbsp maple syrup"],
  },
  {
    id: "chicken-noodles", name: "Sesame Chicken Noodles", category: "Chicken", emoji: "🍗",
    image: "photo-1569718212165-3a8278d5f624", time: 25, rating: 4.8, difficulty: "Easy",
    description: "Glossy sesame noodles and tender chicken with a little crunch from fresh greens and toasted sesame.",
    ingredients: ["200g noodles", "200g cooked chicken", "1 tbsp sesame oil", "2 tbsp soy sauce", "1 carrot, shredded", "1 tbsp sesame seeds"],
  },
];

const categories = [
  { name: "All recipes", emoji: "🍽️" },
  { name: "Beef", emoji: "🥩" },
  { name: "Chicken", emoji: "🍗" },
  { name: "Dessert", emoji: "🍰" },
  { name: "Lamb", emoji: "🍖" },
  { name: "Seafood", emoji: "🐟" },
  { name: "Pasta", emoji: "🍝" },
  { name: "Vegetarian", emoji: "🥗" },
  { name: "Miscellaneous", emoji: "🌮" },
];

const grid = document.querySelector("#recipe-grid");
const categoryList = document.querySelector("#category-list");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const filterPanel = document.querySelector(".filter-panel");
const savedNav = document.querySelector("#saved-nav");
const savedCount = document.querySelector("#saved-count");
const dialog = document.querySelector("#recipe-dialog");
const toast = document.querySelector("#toast");

let activeCategory = "All recipes";
let savedOnly = false;
let servings = 2;
let activeRecipe = null;
let toastTimer;
const savedRecipes = new Set(JSON.parse(localStorage.getItem("homechef-saved") || "[]"));

function renderCategories() {
  categoryList.innerHTML = categories.map(({ name, emoji }) => {
    const total = name === "All recipes" ? recipes.length : recipes.filter((recipe) => recipe.category === name).length;
    return `<button class="category-button${activeCategory === name ? " active" : ""}" type="button" data-category="${name}" aria-pressed="${activeCategory === name}">
      <span class="category-emoji" aria-hidden="true">${emoji}</span><span>${name}</span><span class="category-total">${total}</span>
    </button>`;
  }).join("");
}

function visibleRecipes() {
  const query = searchInput.value.trim().toLowerCase();
  let matches = recipes.filter((recipe) => {
    const categoryMatch = activeCategory === "All recipes" || recipe.category === activeCategory;
    const savedMatch = !savedOnly || savedRecipes.has(recipe.id);
    const searchMatch = !query || `${recipe.name} ${recipe.category} ${recipe.description} ${recipe.ingredients.join(" ")}`.toLowerCase().includes(query);
    return categoryMatch && savedMatch && searchMatch;
  });
  if (sortSelect.value === "name") matches.sort((a, b) => a.name.localeCompare(b.name));
  if (sortSelect.value === "quickest") matches.sort((a, b) => a.time - b.time);
  return matches;
}

function renderRecipes() {
  const matches = visibleRecipes();
  resultsCount.innerHTML = `Showing <strong>${matches.length}</strong> ${matches.length === 1 ? "recipe" : "recipes"}${savedOnly ? " · your saved recipes" : ""}`;
  emptyState.hidden = matches.length > 0;
  grid.hidden = matches.length === 0;
  grid.innerHTML = matches.map((recipe) => `
    <article class="recipe-card" tabindex="0" role="button" aria-label="View ${recipe.name} recipe" data-recipe="${recipe.id}">
      <div class="card-image-wrap">
        <img class="card-image" src="https://images.unsplash.com/${recipe.image}?auto=format&fit=crop&w=700&q=80" alt="${recipe.name}" loading="lazy" />
        <span class="card-category">${recipe.emoji} ${recipe.category}</span>
        <button class="favorite-button${savedRecipes.has(recipe.id) ? " saved" : ""}" type="button" data-favorite="${recipe.id}" aria-label="${savedRecipes.has(recipe.id) ? "Remove from" : "Add to"} saved recipes" aria-pressed="${savedRecipes.has(recipe.id)}">${savedRecipes.has(recipe.id) ? "♥" : "♡"}</button>
      </div>
      <div class="card-copy">
        <div class="card-title-row"><h3>${recipe.name}</h3><span class="card-rating">★ ${recipe.rating}</span></div>
        <p class="card-description">${recipe.description}</p>
        <div class="card-meta"><span><span class="meta-symbol">◷</span>${recipe.time} min</span><span><span class="meta-symbol">♨</span>${recipe.difficulty}</span><span><span class="meta-symbol">♡</span>Made with love</span></div>
      </div>
    </article>
  `).join("");
}

function render() {
  renderCategories();
  renderRecipes();
  savedCount.textContent = savedRecipes.size;
  savedNav.setAttribute("aria-pressed", String(savedOnly));
  savedNav.classList.toggle("is-active", savedOnly);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

function toggleFavorite(id) {
  if (savedRecipes.has(id)) {
    savedRecipes.delete(id);
    showToast("Removed from your saved recipes");
  } else {
    savedRecipes.add(id);
    showToast("Saved for your next kitchen adventure");
  }
  localStorage.setItem("homechef-saved", JSON.stringify([...savedRecipes]));
  render();
}

function openRecipe(recipe) {
  activeRecipe = recipe;
  servings = 2;
  document.querySelector("#dialog-image").style.backgroundImage = `url("https://images.unsplash.com/${recipe.image}?auto=format&fit=crop&w=1000&q=85")`;
  document.querySelector("#dialog-category").textContent = `${recipe.emoji}  ${recipe.category.toUpperCase()} · A HOME CHEF FAVORITE`;
  document.querySelector("#dialog-title").textContent = recipe.name;
  document.querySelector("#dialog-description").textContent = recipe.description;
  document.querySelector("#dialog-stats").innerHTML = `<span class="dialog-stat">◷ &nbsp;${recipe.time} minutes</span><span class="dialog-stat">♨ &nbsp;${recipe.difficulty}</span><span class="dialog-stat">★ &nbsp;${recipe.rating} rating</span>`;
  updateIngredients();
  dialog.showModal();
}

function updateIngredients() {
  document.querySelector("#serving-count").textContent = servings;
  const amounts = { "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3 };
  document.querySelector("#ingredient-list").innerHTML = activeRecipe.ingredients.map((ingredient) => {
    const scaled = ingredient.replace(/^(½|¼|¾|⅓|⅔|\d+(?:\.\d+)?)(?=\s|$)/, (amount) => {
      const value = (amounts[amount] ?? Number(amount)) * servings / 2;
      return Number.isInteger(value) ? String(value) : Number(value.toFixed(2)).toString();
    });
    return `<li>${scaled}</li>`;
  }).join("");
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  render();
  filterPanel.classList.remove("open");
  document.querySelector("#mobile-filter").setAttribute("aria-expanded", "false");
});

grid.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    event.stopPropagation();
    toggleFavorite(favoriteButton.dataset.favorite);
    return;
  }
  const card = event.target.closest("[data-recipe]");
  if (card) openRecipe(recipes.find((recipe) => recipe.id === card.dataset.recipe));
});

grid.addEventListener("keydown", (event) => {
  if (event.target !== event.currentTarget && event.target.closest("button")) return;
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest("[data-recipe]");
  if (!card) return;
  event.preventDefault();
  openRecipe(recipes.find((recipe) => recipe.id === card.dataset.recipe));
});

searchInput.addEventListener("input", renderRecipes);
sortSelect.addEventListener("change", renderRecipes);
savedNav.addEventListener("click", () => {
  savedOnly = !savedOnly;
  render();
  if (savedOnly && savedRecipes.size === 0) showToast("Tap the heart on a recipe to save it");
  document.querySelector("#recipes").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#clear-filter").addEventListener("click", () => {
  activeCategory = "All recipes";
  searchInput.value = "";
  savedOnly = false;
  render();
});
document.querySelector("#empty-clear").addEventListener("click", () => {
  activeCategory = "All recipes";
  searchInput.value = "";
  savedOnly = false;
  render();
});
document.querySelector("#mobile-filter").addEventListener("click", (event) => {
  const isOpen = filterPanel.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});
document.querySelector("#surprise-button").addEventListener("click", () => {
  const pool = visibleRecipes();
  if (!pool.length) {
    showToast("Clear your filters to find a surprise");
    return;
  }
  openRecipe(pool[Math.floor(Math.random() * pool.length)]);
});
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector("#servings-minus").addEventListener("click", () => {
  servings = Math.max(1, servings - 1);
  updateIngredients();
});
document.querySelector("#servings-plus").addEventListener("click", () => {
  servings = Math.min(12, servings + 1);
  updateIngredients();
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

render();
