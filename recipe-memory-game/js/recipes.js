const recipesContainer = document.getElementById("recipesContainer");
const recipeSearch = document.getElementById("recipeSearch");
const categoryFilter = document.getElementById("categoryFilter");
const recipeModal = document.getElementById("recipeModal");
const recipeModalBody = document.getElementById("recipeModalBody");
const recipeModalClose = document.getElementById("recipeModalClose");

let allRecipes = [];

async function loadRecipes() {
  try {
    const response = await fetch("data/recipes.json");

    if (!response.ok) {
      throw new Error("Не вдалося завантажити data/recipes.json");
    }

    allRecipes = await response.json();
  } catch (error) {
    allRecipes = fallbackRecipes;
  }

  fillCategoryFilter(allRecipes);
  renderRecipes(allRecipes);
}

function fillCategoryFilter(recipes) {
  const categories = [...new Set(recipes.map(function (recipe) {
    return recipe.category;
  }))];

  categoryFilter.innerHTML = '<option value="all">Усі категорії</option>';

  categories.forEach(function (category) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function renderRecipes(recipes) {
  recipesContainer.innerHTML = "";

  if (recipes.length === 0) {
    recipesContainer.innerHTML = `<p class="empty-text">Рецептів не знайдено.</p>`;
    return;
  }

  recipes.forEach(function (recipe) {
    const card = document.createElement("article");
    card.classList.add("recipe-card");

    card.innerHTML = `
      <img class="recipe-image" src="${recipe.image}" alt="${recipe.title}" />
      <div class="recipe-content">
        <div class="recipe-top">
          <span class="recipe-category">${recipe.category}</span>
          <span class="recipe-time">⏱ ${recipe.time}</span>
        </div>
        <h2>${recipe.title}</h2>
        <p>${recipe.description}</p>
        <div class="recipe-meta">👥 ${recipe.servings}</div>
        <button class="recipe-details-btn" type="button" data-id="${recipe.id}">Детальніше</button>
      </div>
    `;

    recipesContainer.appendChild(card);
  });
}

function filterRecipes() {
  const searchText = recipeSearch.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  const filteredRecipes = allRecipes.filter(function (recipe) {
    const matchesSearch = recipe.title.toLowerCase().includes(searchText) ||
      recipe.description.toLowerCase().includes(searchText) ||
      recipe.ingredients.join(" ").toLowerCase().includes(searchText);

    const matchesCategory = selectedCategory === "all" || recipe.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  renderRecipes(filteredRecipes);
}

function openRecipeModal(recipeId) {
  const recipe = allRecipes.find(function (item) {
    return String(item.id) === String(recipeId);
  });

  if (!recipe) {
    return;
  }

  recipeModalBody.innerHTML = `
    <img class="modal-recipe-image" src="${recipe.image}" alt="${recipe.title}" />
    <div class="modal-recipe-content">
      <div class="recipe-top">
        <span class="recipe-category">${recipe.category}</span>
        <span class="recipe-time">⏱ ${recipe.time}</span>
      </div>
      <h2>${recipe.title}</h2>
      <p>${recipe.description}</p>
      <div class="recipe-meta">👥 ${recipe.servings}</div>

      <h3>Інгредієнти:</h3>
      <ul class="ingredients-list">
        ${recipe.ingredients.map(function (ingredient) {
          return `<li>${ingredient}</li>`;
        }).join("")}
      </ul>

      <h3>Приготування:</h3>
      <ol class="steps-list">
        ${recipe.steps.map(function (step) {
          return `<li>${step}</li>`;
        }).join("")}
      </ol>
    </div>
  `;

  recipeModal.classList.add("modal-open");
  document.body.classList.add("no-scroll");
}

function closeRecipeModal() {
  recipeModal.classList.remove("modal-open");
  document.body.classList.remove("no-scroll");
}

function setupRecipeEvents() {
  recipeSearch.addEventListener("input", filterRecipes);
  categoryFilter.addEventListener("change", filterRecipes);

  recipesContainer.addEventListener("click", function (event) {
    const detailsButton = event.target.closest(".recipe-details-btn");

    if (detailsButton) {
      openRecipeModal(detailsButton.dataset.id);
    }
  });

  recipeModalClose.addEventListener("click", closeRecipeModal);

  recipeModal.addEventListener("click", function (event) {
    if (event.target === recipeModal) {
      closeRecipeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && recipeModal.classList.contains("modal-open")) {
      closeRecipeModal();
    }
  });
}
