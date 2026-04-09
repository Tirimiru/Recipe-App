import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import './App.css';

// ============================================
// SAMPLE DATA - Generated with GitHub Copilot
// ============================================

const initialRecipes = [
  {
    id: 1,
    title: "Spaghetti Carbonara",
    category: "Italian",
    cuisine: "Italian",
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: 4,
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop",
    description: "A classic Italian pasta dish made with eggs, cheese, pancetta, and black pepper. Creamy, rich, and absolutely delicious.",
    ingredients: [
      "200g spaghetti",
      "100g pancetta or guanciale",
      "3 large eggs",
      "50g Pecorino Romano cheese",
      "50g Parmesan cheese",
      "2 cloves garlic",
      "Salt and black pepper",
      "Fresh parsley for garnish"
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package instructions.",
      "While pasta cooks, dice pancetta into small cubes. Grate both cheeses.",
      "In a bowl, whisk eggs with grated cheeses and plenty of black pepper.",
      "Heat a pan over medium heat. Cook pancetta until crispy (about 5-7 minutes).",
      "Drain pasta, reserving 1 cup of pasta water.",
      "Remove pan from heat. Add hot pasta to the pan with pancetta.",
      "Pour egg mixture over pasta, stirring quickly to create a creamy sauce.",
      "Add pasta water gradually if needed. Serve immediately with extra cheese and parsley."
    ],
    tips: "Don't use cream! The creamy texture comes from eggs and cheese. Work quickly off the heat to avoid scrambling the eggs."
  },
  {
    id: 2,
    title: "Chicken Tikka Masala",
    category: "Indian",
    cuisine: "Indian",
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "30 mins",
    servings: 4,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop",
    description: "Tender grilled chicken pieces in a rich, creamy tomato-based curry sauce. A beloved Indian restaurant classic.",
    ingredients: [
      "500g chicken breast",
      "1 cup yogurt",
      "2 tbsp ginger-garlic paste",
      "2 tsp garam masala",
      "1 tsp turmeric",
      "1 tsp cumin",
      "1 can tomato puree",
      "1 cup heavy cream",
      "2 tbsp butter",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Marinate chicken in yogurt, ginger-garlic paste, and spices for 2 hours.",
      "Grill or pan-sear chicken until charred. Cut into bite-sized pieces.",
      "In a pan, melt butter and sauté onions until golden.",
      "Add tomato puree and cook for 5 minutes.",
      "Stir in cream and spices. Simmer for 10 minutes.",
      "Add grilled chicken to the sauce. Simmer for another 5 minutes.",
      "Garnish with cilantro and serve with naan or rice."
    ],
    tips: "For best results, marinate chicken overnight. The char from grilling adds authentic flavor."
  },
  {
    id: 3,
    title: "Avocado Toast",
    category: "Breakfast",
    cuisine: "Healthy",
    difficulty: "Easy",
    prepTime: "5 mins",
    cookTime: "5 mins",
    servings: 2,
    image: "https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=400&h=300&fit=crop",
    description: "Simple, healthy, and delicious avocado toast topped with poached eggs and red pepper flakes.",
    ingredients: [
      "2 slices sourdough bread",
      "2 ripe avocados",
      "2 eggs",
      "1 lemon",
      "Red pepper flakes",
      "Salt and pepper",
      "Olive oil",
      "Fresh chives"
    ],
    instructions: [
      "Toast bread slices until golden and crisp.",
      "Mash avocados in a bowl with lemon juice, salt, and pepper.",
      "Spread mashed avocado generously on toast.",
      "Poach eggs in simmering water for 3-4 minutes.",
      "Place poached eggs on top of avocado.",
      "Sprinkle with red pepper flakes and fresh chives.",
      "Drizzle with olive oil and serve immediately."
    ],
    tips: "Use slightly under-ripe avocados for easier mashing. Add a pinch of salt to poaching water."
  },
  {
    id: 4,
    title: "Homemade Pizza",
    category: "Italian",
    cuisine: "Italian",
    difficulty: "Medium",
    prepTime: "60 mins",
    cookTime: "15 mins",
    servings: 4,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
    description: "Crispy, cheesy homemade pizza with your favorite toppings. Better than delivery!",
    ingredients: [
      "2 cups flour",
      "1 tsp yeast",
      "1 tsp salt",
      "1 tbsp olive oil",
      "3/4 cup warm water",
      "1 cup tomato sauce",
      "2 cups mozzarella cheese",
      "Pepperoni slices",
      "Fresh basil"
    ],
    instructions: [
      "Mix flour, yeast, and salt. Add warm water and olive oil.",
      "Knead dough for 10 minutes until smooth. Let rise for 1 hour.",
      "Preheat oven to 250°C (480°F) with pizza stone if available.",
      "Roll out dough into a circle.",
      "Spread tomato sauce, then add cheese and toppings.",
      "Bake for 12-15 minutes until crust is golden and cheese bubbles.",
      "Garnish with fresh basil before serving."
    ],
    tips: "Preheat your baking sheet or pizza stone for a crispier crust."
  },
  {
    id: 5,
    title: "Sushi Rolls",
    category: "Japanese",
    cuisine: "Japanese",
    difficulty: "Hard",
    prepTime: "30 mins",
    cookTime: "20 mins",
    servings: 4,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop",
    description: "Fresh homemade sushi rolls with rice, nori, and your choice of fillings.",
    ingredients: [
      "2 cups sushi rice",
      "2 1/2 cups water",
      "1/3 cup rice vinegar",
      "2 tbsp sugar",
      "1 tsp salt",
      "4 nori sheets",
      "Fresh salmon or tuna",
      "Cucumber strips",
      "Avocado slices",
      "Soy sauce for serving"
    ],
    instructions: [
      "Rinse rice until water runs clear. Cook with water.",
      "Mix rice vinegar, sugar, and salt. Fold into cooked rice.",
      "Place nori on bamboo mat, shiny side down.",
      "Spread rice thinly over nori, leaving 1cm at top.",
      "Add fillings in a line across the middle.",
      "Roll tightly using bamboo mat, sealing edge with water.",
      "Slice into 8 pieces with a sharp wet knife.",
      "Serve with soy sauce, wasabi, and pickled ginger."
    ],
    tips: "Keep hands wet when handling sushi rice to prevent sticking. Use a sharp knife for clean cuts."
  },
  {
    id: 6,
    title: "Chocolate Lava Cake",
    category: "Dessert",
    cuisine: "French",
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "12 mins",
    servings: 4,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop",
    description: "Decadent individual chocolate cakes with a warm, gooey molten center.",
    ingredients: [
      "100g dark chocolate",
      "100g butter",
      "2 eggs",
      "2 egg yolks",
      "1/4 cup sugar",
      "2 tbsp flour",
      "Powdered sugar for dusting",
      "Vanilla ice cream for serving"
    ],
    instructions: [
      "Preheat oven to 220°C (425°F). Grease ramekins with butter.",
      "Melt chocolate and butter together in a bowl over simmering water.",
      "In separate bowl, whisk eggs, yolks, and sugar until pale.",
      "Fold melted chocolate into egg mixture.",
      "Fold in flour gently until just combined.",
      "Pour batter into ramekins, filling 3/4 full.",
      "Bake for 10-12 minutes until edges are set but center is soft.",
      "Let rest 1 minute, then invert onto plates.",
      "Dust with powdered sugar and serve immediately with ice cream."
    ],
    tips: "Don't overbake! The center should still be jiggly. Serve immediately while the center is molten."
  }
];

// ============================================
// RECIPE LIST COMPONENT - Displays all recipes
// ============================================

function RecipeList({ recipes, searchTerm, onSearchChange }) {
  const filteredRecipes = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recipe.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recipe.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="recipe-list-container">
      <div className="search-section">
        <h1 className="page-title">🍳 Recipe Collection</h1>
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 Search recipes by name, category, or cuisine..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button onClick={() => onSearchChange('')} className="clear-btn">
              ✕
            </button>
          )}
        </div>
        <p className="recipe-count">Found {filteredRecipes.length} recipes</p>
      </div>

      <div className="recipe-grid">
        {filteredRecipes.map(recipe => (
          <Link to={`/recipe/${recipe.id}`} key={recipe.id} className="recipe-card-link">
            <div className="recipe-card">
              <img src={recipe.image} alt={recipe.title} className="recipe-image" />
              <div className="recipe-card-content">
                <h3 className="recipe-title">{recipe.title}</h3>
                <div className="recipe-meta">
                  <span className="category-badge">{recipe.category}</span>
                  <span className="difficulty-badge">{recipe.difficulty}</span>
                </div>
                <p className="recipe-description">{recipe.description.substring(0, 80)}...</p>
                <div className="recipe-stats">
                  <span>⏰ {recipe.prepTime}</span>
                  <span>🍽️ {recipe.servings} servings</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="no-results">
          <p>😔 No recipes found matching "{searchTerm}"</p>
          <p>Try searching for "Italian", "Breakfast", or "Dessert"</p>
        </div>
      )}
    </div>
  );
}

// ============================================
// RECIPE DETAIL COMPONENT - Shows detailed info
// ============================================

function RecipeDetail({ recipes }) {
  const { id } = useParams();
  const recipe = recipes.find(r => r.id === parseInt(id));
  const navigate = useNavigate();

  if (!recipe) {
    return (
      <div className="not-found">
        <h2>Recipe not found!</h2>
        <Link to="/" className="back-btn">← Back to Recipes</Link>
      </div>
    );
  }

  return (
    <div className="recipe-detail-container">
      <button onClick={() => navigate(-1)} className="back-btn">← Back to Recipes</button>
      
      <div className="recipe-detail-card">
        <img src={recipe.image} alt={recipe.title} className="detail-image" />
        
        <div className="detail-content">
          <h1 className="detail-title">{recipe.title}</h1>
          
          <div className="detail-meta">
            <span className="meta-item">🍽️ {recipe.category}</span>
            <span className="meta-item">🌍 {recipe.cuisine}</span>
            <span className="meta-item">📊 {recipe.difficulty}</span>
            <span className="meta-item">⏰ Prep: {recipe.prepTime}</span>
            <span className="meta-item">🔥 Cook: {recipe.cookTime}</span>
            <span className="meta-item">👥 {recipe.servings} servings</span>
          </div>

          <p className="detail-description">{recipe.description}</p>

          <div className="detail-section">
            <h2>🛒 Ingredients</h2>
            <ul className="ingredients-list">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>

          <div className="detail-section">
            <h2>📖 Instructions</h2>
            <ol className="instructions-list">
              {recipe.instructions.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="detail-section tips-section">
            <h2>💡 Chef's Tip</h2>
            <p>{recipe.tips}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// ADD MORE RECIPES FUNCTIONALITY
// ============================================

function AddRecipeForm({ onAddRecipe }) {
  const [showForm, setShowForm] = useState(false);
  const [newRecipe, setNewRecipe] = useState({
    title: '',
    category: '',
    cuisine: '',
    difficulty: 'Easy',
    prepTime: '',
    cookTime: '',
    servings: 2,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
    description: '',
    ingredients: '',
    instructions: '',
    tips: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const recipeToAdd = {
      ...newRecipe,
      id: Date.now(),
      ingredients: newRecipe.ingredients.split(',').map(i => i.trim()),
      instructions: newRecipe.instructions.split('\n').filter(i => i.trim())
    };
    onAddRecipe(recipeToAdd);
    setShowForm(false);
    setNewRecipe({
      title: '',
      category: '',
      cuisine: '',
      difficulty: 'Easy',
      prepTime: '',
      cookTime: '',
      servings: 2,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
      description: '',
      ingredients: '',
      instructions: '',
      tips: ''
    });
  };

  return (
    <div className="add-recipe-section">
      {!showForm ? (
        <button onClick={() => setShowForm(true)} className="add-recipe-btn">
          ➕ Add New Recipe
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="add-recipe-form">
          <h3>Add Your Own Recipe</h3>
          <input type="text" placeholder="Recipe Title" value={newRecipe.title} onChange={(e) => setNewRecipe({...newRecipe, title: e.target.value})} required />
          <input type="text" placeholder="Category (e.g., Italian, Breakfast)" value={newRecipe.category} onChange={(e) => setNewRecipe({...newRecipe, category: e.target.value})} required />
          <input type="text" placeholder="Cuisine" value={newRecipe.cuisine} onChange={(e) => setNewRecipe({...newRecipe, cuisine: e.target.value})} required />
          <select value={newRecipe.difficulty} onChange={(e) => setNewRecipe({...newRecipe, difficulty: e.target.value})}>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
          <input type="text" placeholder="Prep Time (e.g., 15 mins)" value={newRecipe.prepTime} onChange={(e) => setNewRecipe({...newRecipe, prepTime: e.target.value})} required />
          <input type="text" placeholder="Cook Time" value={newRecipe.cookTime} onChange={(e) => setNewRecipe({...newRecipe, cookTime: e.target.value})} required />
          <input type="number" placeholder="Servings" value={newRecipe.servings} onChange={(e) => setNewRecipe({...newRecipe, servings: parseInt(e.target.value)})} required />
          <textarea placeholder="Description" value={newRecipe.description} onChange={(e) => setNewRecipe({...newRecipe, description: e.target.value})} required />
          <textarea placeholder="Ingredients (comma separated)" value={newRecipe.ingredients} onChange={(e) => setNewRecipe({...newRecipe, ingredients: e.target.value})} required />
          <textarea placeholder="Instructions (one per line)" value={newRecipe.instructions} onChange={(e) => setNewRecipe({...newRecipe, instructions: e.target.value})} required />
          <textarea placeholder="Chef's Tips" value={newRecipe.tips} onChange={(e) => setNewRecipe({...newRecipe, tips: e.target.value})} />
          <div className="form-buttons">
            <button type="submit" className="submit-btn">Save Recipe</button>
            <button type="button" onClick={() => setShowForm(false)} className="cancel-btn">Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}

// ============================================
// MAIN APP COMPONENT
// ============================================

function App() {
  const [recipes, setRecipes] = useState(initialRecipes);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddRecipe = (newRecipe) => {
    setRecipes([...recipes, newRecipe]);
  };

  return (
    <BrowserRouter>
      <div className="app">
        <nav className="navbar">
          <div className="nav-brand">
            <Link to="/">🍽️ RecipeApp</Link>
          </div>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/add">Add Recipe</Link>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={
              <>
                <RecipeList 
                  recipes={recipes} 
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                />
                <AddRecipeForm onAddRecipe={handleAddRecipe} />
              </>
            } />
            <Route path="/recipe/:id" element={<RecipeDetail recipes={recipes} />} />
            <Route path="/add" element={
              <div className="container">
                <AddRecipeForm onAddRecipe={handleAddRecipe} />
              </div>
            } />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2025 RecipeApp - Discover, Cook, and Share Amazing Recipes</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;