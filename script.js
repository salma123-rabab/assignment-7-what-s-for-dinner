// 1. Array of Recipe Objects
const recipes = [
  {
    id: 1,
    title: "Mediterranean Quinoa Bowl",
    subtitle: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.5,
    reviewsCount: 156,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    prepTime: 20,
    cookTime: 35,
    servings: 2,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing"
    ],
    instructions: [
      "Rinse quinoa well under cold water and cook according to package instructions.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "18g",
      carbs: "58g",
      fat: "20g",
      fiber: "10g",
      sodium: "540mg"
    },
    chefTips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein"
    ]
  },
  {
    id: 2,
    title: "Lemon Herb Grilled Salmon",
    subtitle: "Flaky baked salmon with garlic, lemon, and fresh dill",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.8,
    reviewsCount: 210,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "2 salmon fillets",
      "2 tbsp olive oil",
      "1 lemon, sliced",
      "3 cloves garlic, minced",
      "Fresh dill, chopped",
      "Salt and black pepper"
    ],
    instructions: [
      "Preheat oven to 200°C (400°F) and line a baking sheet.",
      "Mix olive oil, minced garlic, lemon juice, salt, pepper, and dill.",
      "Brush salmon fillets with the herb mixture and top with lemon slices.",
      "Bake for 12–15 minutes until salmon flakes easily with a fork.",
      "Serve warm with roasted vegetables or brown rice."
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "36g",
      carbs: "4g",
      fat: "28g",
      fiber: "1g",
      sodium: "390mg"
    },
    chefTips: [
      "Pat salmon dry before seasoning for better texture",
      "Avoid overcooking so the fish stays juicy",
      "Pair with steamed broccoli or asparagus"
    ]
  },
  {
    id: 3,
    title: "Chicken Stir-Fry",
    subtitle: "Quick and healthy stir-fry with colorful vegetables",
    difficulty: "Easy",
    cuisine: "Asian",
    rating: 4.5,
    reviewsCount: 324,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated"
    ],
    instructions: [
      "Heat sesame oil in a wok or large skillet over high heat.",
      "Sear sliced chicken breast until golden and cooked through, then set aside.",
      "Add garlic, ginger, carrots, and broccoli; stir-fry for 4 minutes.",
      "Toss in bell peppers, soy sauce, and oyster sauce, then return chicken to the pan.",
      "Stir everything together for 2 minutes until glossy and serve hot."
    ],
    nutrition: {
      calories: "395 kcal",
      protein: "40g",
      carbs: "18g",
      fat: "16g",
      fiber: "5g",
      sodium: "640mg"
    },
    chefTips: [
      "Slice chicken evenly so it cooks quickly and stays tender",
      "Keep vegetables crisp by cooking over high heat",
      "Serve over steamed jasmine or brown rice"
    ]
  },
  {
    id: 4,
    title: "Shakshuka Skillet",
    subtitle: "Poached eggs in spiced tomato and bell pepper sauce",
    difficulty: "Easy",
    cuisine: "Middle Eastern",
    rating: 4.9,
    reviewsCount: 312,
    image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=900&q=80",
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    ingredients: [
      "4 large eggs",
      "4 ripe tomatoes, chopped",
      "1 red bell pepper, diced",
      "1 small onion, finely chopped",
      "1 tsp cumin and 1 tsp paprika",
      "2 tbsp olive oil and fresh cilantro"
    ],
    instructions: [
      "Sauté onion and bell pepper in olive oil until softened.",
      "Stir in garlic, cumin, and paprika for 30 seconds until fragrant.",
      "Add chopped tomatoes and simmer for 10 minutes until thickened.",
      "Make 4 small wells in the sauce and crack an egg into each.",
      "Cover and cook for 5–8 minutes until egg whites are set; garnish with cilantro."
    ],
    nutrition: {
      calories: "340 kcal",
      protein: "16g",
      carbs: "22g",
      fat: "21g",
      fiber: "6g",
      sodium: "430mg"
    },
    chefTips: [
      "Simmer the sauce first so the eggs don't sink too deep",
      "Keep yolks slightly runny for rich dipping",
      "Top with crumbled feta if desired"
    ]
  },
  {
    id: 5,
    title: "Greek Chicken Salad Bowl",
    subtitle: "Crisp cucumber, tomatoes, olives, feta, and herb-marinated chicken",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.6,
    reviewsCount: 128,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    prepTime: 15,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "250g grilled chicken breast, cubed",
      "1 cucumber, chopped",
      "1.5 cups cherry tomatoes, halved",
      "1/3 cup Kalamata olives",
      "60g feta cheese",
      "2 tbsp olive oil, oregano, and lemon juice"
    ],
    instructions: [
      "Season chicken with oregano, salt, and pepper, then grill or pan-sear.",
      "Chop cucumber, tomatoes, and red onion into a large bowl.",
      "Whisk olive oil, lemon juice, and dried oregano to make the dressing.",
      "Add cubed chicken, olives, and feta over the vegetables.",
      "Drizzle dressing right before serving and toss gently."
    ],
    nutrition: {
      calories: "445 kcal",
      protein: "38g",
      carbs: "15g",
      fat: "26g",
      fiber: "4g",
      sodium: "680mg"
    },
    chefTips: [
      "Let grilled chicken rest for 5 minutes before slicing",
      "Add dressing just before eating to keep vegetables crisp",
      "Use dried Greek oregano for authentic flavor"
    ]
  },
  {
    id: 6,
    title: "Tuna Avocado Lettuce Wraps",
    subtitle: "Light and creamy tuna salad wrapped in crisp romaine leaves",
    difficulty: "Easy",
    cuisine: "Healthy",
    rating: 4.4,
    reviewsCount: 94,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80",
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    ingredients: [
      "2 cans tuna in water, drained",
      "1 ripe avocado, mashed",
      "1 tbsp Greek yogurt or olive oil",
      "1 tbsp lemon juice",
      "6 large romaine lettuce leaves",
      "Diced celery and black pepper"
    ],
    instructions: [
      "Drain tuna thoroughly and place in a mixing bowl.",
      "Mash avocado with lemon juice, Greek yogurt, diced celery, salt, and pepper.",
      "Fold the tuna into the avocado mixture until evenly combined.",
      "Spoon the mixture onto sturdy romaine lettuce leaves.",
      "Roll or fold and serve immediately."
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "34g",
      carbs: "11g",
      fat: "15g",
      fiber: "7g",
      sodium: "410mg"
    },
    chefTips: [
      "Choose wide, flexible romaine leaves so they don't crack",
      "Add lemon juice right away to prevent avocado browning",
      "Great low-carb dinner option with zero cooking time"
    ]
  },
  {
    id: 7,
    title: "Spicy Chickpea & Spinach Curry",
    subtitle: "Warm tomato and coconut curry with chickpeas and baby spinach",
    difficulty: "Medium",
    cuisine: "Indian",
    rating: 4.7,
    reviewsCount: 173,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    prepTime: 15,
    cookTime: 35,
    servings: 3,
    ingredients: [
      "2 cups cooked chickpeas",
      "3 cups fresh baby spinach",
      "1/2 cup light coconut milk",
      "1 cup crushed tomatoes",
      "1 onion, 2 cloves garlic, and ginger",
      "Curry powder, garam masala, and turmeric"
    ],
    instructions: [
      "Sauté chopped onion, garlic, and ginger until golden.",
      "Add curry powder, turmeric, and garam masala; toast for 30 seconds.",
      "Pour in crushed tomatoes and chickpeas; simmer for 20 minutes.",
      "Stir in coconut milk and cook for another 10 minutes.",
      "Fold in baby spinach until wilted and serve warm."
    ],
    nutrition: {
      calories: "375 kcal",
      protein: "15g",
      carbs: "44g",
      fat: "15g",
      fiber: "11g",
      sodium: "460mg"
    },
    chefTips: [
      "Simmering longer deepens the spice flavor",
      "Add spinach at the very end so it wilts gently",
      "Taste and adjust salt after adding coconut milk"
    ]
  },
  {
    id: 8,
    title: "Herb Roasted Chicken & Sweet Potatoes",
    subtitle: "Sheet-pan roasted chicken thighs with caramelized sweet potato cubes",
    difficulty: "Easy",
    cuisine: "Comfort",
    rating: 4.8,
    reviewsCount: 225,
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80",
    prepTime: 15,
    cookTime: 35,
    servings: 2,
    ingredients: [
      "3 boneless skinless chicken thighs",
      "2 medium sweet potatoes, cubed",
      "2 tbsp olive oil",
      "1 tsp smoked paprika and dried rosemary",
      "Garlic powder, salt, and black pepper"
    ],
    instructions: [
      "Preheat oven to 210°C (410°F).",
      "Toss sweet potato cubes with half the olive oil, salt, and pepper on a tray.",
      "Season chicken thighs with remaining oil, smoked paprika, rosemary, and garlic powder.",
      "Place chicken alongside sweet potatoes and roast for 30–35 minutes.",
      "Flip halfway through so both chicken and potatoes brown evenly."
    ],
    nutrition: {
      calories: "495 kcal",
      protein: "35g",
      carbs: "42g",
      fat: "20g",
      fiber: "6g",
      sodium: "490mg"
    },
    chefTips: [
      "Cut sweet potatoes into uniform cubes for even roasting",
      "Line the pan with parchment paper for easy cleanup",
      "Check that chicken reaches 75°C (165°F) internal temperature"
    ]
  },
  {
    id: 9,
    title: "Pesto Zucchini & Cherry Tomato Pasta",
    subtitle: "Al dente pasta tossed with basil pesto, sweet tomatoes, and parmesan",
    difficulty: "Easy",
    cuisine: "Italian",
    rating: 4.6,
    reviewsCount: 141,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "180g whole-wheat or protein pasta",
      "1 medium zucchini, diced",
      "1 cup cherry tomatoes, halved",
      "3 tbsp basil pesto",
      "2 tbsp grated parmesan cheese",
      "1 tbsp olive oil"
    ],
    instructions: [
      "Boil pasta in salted water until al dente; reserve 1/4 cup pasta water.",
      "Sauté diced zucchini and cherry tomatoes in olive oil for 5 minutes.",
      "Drain pasta and add it to the skillet with the vegetables.",
      "Remove from heat, stir in pesto and a splash of pasta water for glossiness.",
      "Top with grated parmesan and serve immediately."
    ],
    nutrition: {
      calories: "460 kcal",
      protein: "21g",
      carbs: "54g",
      fat: "18g",
      fiber: "7g",
      sodium: "380mg"
    },
    chefTips: [
      "Reserve pasta water to loosen the pesto sauce smoothly",
      "Stir pesto off direct high heat to preserve fresh basil aroma",
      "Add grilled shrimp or chicken for extra protein"
    ]
  },
  {
    id: 10,
    title: "Baked Cod with Lemon & Olives",
    subtitle: "Tender white fish baked with cherry tomatoes, olives, and capers",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.5,
    reviewsCount: 112,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80",
    prepTime: 10,
    cookTime: 18,
    servings: 2,
    ingredients: [
      "2 cod fillets",
      "1 cup cherry tomatoes",
      "1/4 cup pitted olives, sliced",
      "1 tbsp capers",
      "2 tbsp olive oil and lemon juice",
      "Fresh parsley and garlic"
    ],
    instructions: [
      "Preheat oven to 195°C (385°F) and lightly oil a baking dish.",
      "Place cod fillets in the dish and surround with cherry tomatoes, olives, and capers.",
      "Drizzle with olive oil, lemon juice, and minced garlic; season lightly.",
      "Bake for 15–18 minutes until cod is opaque and flakes easily.",
      "Garnish with fresh parsley and serve with side greens."
    ],
    nutrition: {
      calories: "350 kcal",
      protein: "32g",
      carbs: "9g",
      fat: "20g",
      fiber: "2g",
      sodium: "590mg"
    },
    chefTips: [
      "Olives and capers are salty, so go light on added salt",
      "Cod cooks quickly—check at the 15-minute mark",
      "Serve with lemon wedges for brightness"
    ]
  }
];

// State Variables
let currentRecipeIndex = 0;
let activeTab = "ingredients";

// DOM Elements
const tabPanel = document.getElementById("tab-panel");
const tabButtons = document.querySelectorAll(".tab-btn");
const randomBtn = document.getElementById("random-btn");

// 2. Pick a random recipe (avoids repeating the same recipe twice in a row)
function pickRandomRecipe() {
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * recipes.length);
  } while (newIndex === currentRecipeIndex && recipes.length > 1);

  currentRecipeIndex = newIndex;
  activeTab = "ingredients";
  updateActiveTabUI();
  renderRecipe(recipes[currentRecipeIndex]);
}

// 3. Render main recipe details
function renderRecipe(recipe) {
  document.getElementById("recipe-rating").textContent = recipe.rating;
  document.getElementById("recipe-reviews").textContent = `(${recipe.reviewsCount} reviews)`;
  document.getElementById("recipe-image").src = recipe.image;
  document.getElementById("recipe-image").alt = recipe.title;
  document.getElementById("prep-time").textContent = `${recipe.prepTime} min`;
  document.getElementById("cook-time").textContent = `${recipe.cookTime} min`;
  document.getElementById("servings").textContent = `${recipe.servings} people`;

  document.getElementById("badge-difficulty").textContent = recipe.difficulty;
  document.getElementById("badge-cuisine").textContent = recipe.cuisine;
  document.getElementById("recipe-title").textContent = recipe.title;
  document.getElementById("recipe-subtitle").textContent = recipe.subtitle;

  // Show warning if total time > 45 minutes
  const warningBox = document.getElementById("extended-warning");
  if (recipe.prepTime + recipe.cookTime > 45) {
    warningBox.classList.remove("hidden");
  } else {
    warningBox.classList.add("hidden");
  }

  renderTabContent(recipe);
}

// 4. Render active tab content
function renderTabContent(recipe) {
  if (activeTab === "ingredients") {
    const itemsHTML = recipe.ingredients
      .map(
        (item, idx) => `
        <li>
          <span class="step-circle">${idx + 1}</span>
          <span>${item}</span>
        </li>`
      )
      .join("");

    tabPanel.innerHTML = `
      <div class="cream-box">
        <ul class="numbered-list">${itemsHTML}</ul>
      </div>
    `;
  } else if (activeTab === "instructions") {
    const stepsHTML = recipe.instructions
      .map(
        (step, idx) => `
        <li>
          <span class="step-circle">${idx + 1}</span>
          <span>${step}</span>
        </li>`
      )
      .join("");

    tabPanel.innerHTML = `
      <ul class="numbered-list instructions-list">${stepsHTML}</ul>
    `;
  } else if (activeTab === "nutrition") {
    const n = recipe.nutrition;
    tabPanel.innerHTML = `
      <div class="nutrition-grid">
        <div class="nutri-card">
          <span class="nutri-label">🔥 Calories</span>
          <span class="nutri-value">${n.calories}</span>
        </div>
        <div class="nutri-card">
          <span class="nutri-label">💪 Protein</span>
          <span class="nutri-value">${n.protein}</span>
        </div>
        <div class="nutri-card">
          <span class="nutri-label">🌾 Carbohydrates</span>
          <span class="nutri-value">${n.carbs}</span>
        </div>
        <div class="nutri-card">
          <span class="nutri-label">💧 Fat</span>
          <span class="nutri-value">${n.fat}</span>
        </div>
        <div class="nutri-card">
          <span class="nutri-label">🌱 Fiber</span>
          <span class="nutri-value">${n.fiber}</span>
        </div>
        <div class="nutri-card">
          <span class="nutri-label">🧂 Sodium</span>
          <span class="nutri-value">${n.sodium}</span>
        </div>
      </div>
    `;
  } else if (activeTab === "tips") {
    const tipsHTML = recipe.chefTips
      .map(
        (tip) => `
        <div class="tip-card">
          <span>✅</span>
          <span>${tip}</span>
        </div>`
      )
      .join("");

    tabPanel.innerHTML = `<div class="tips-list">${tipsHTML}</div>`;
  }
}

function updateActiveTabUI() {
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === activeTab);
  });
}

// Event Listeners
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeTab = btn.dataset.tab;
    updateActiveTabUI();
    renderTabContent(recipes[currentRecipeIndex]);
  });
});

randomBtn.addEventListener("click", pickRandomRecipe);

// Initialize on page load
renderRecipe(recipes[currentRecipeIndex]);