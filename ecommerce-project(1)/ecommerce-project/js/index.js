/* =========================================================
   index.js  –  Home Page Logic
   Handles: product display, search, category filter, add to cart
   ========================================================= */

// Track which category is currently selected
let currentCategory = "All";

// ── RENDER PRODUCTS ───────────────────────────────────────
/**
 * renderProducts – generates product cards using DOM manipulation
 * and appends them to #product-grid
 */
function renderProducts(list) {
  // querySelector to get the grid container
  const grid = document.querySelector("#product-grid");
  const noResults = document.getElementById("no-results");

  // Clear existing cards before re-rendering
  grid.innerHTML = "";

  if (list.length === 0) {
    // Show "no results" message if filtered list is empty
    noResults.style.display = "block";
    return;
  }

  noResults.style.display = "none";

  // Loop through each product and create a card with DOM methods
  list.forEach(function(product) {

    // createElement – create the card container div
    const card = document.createElement("div");
    card.className = "product-card";

    // Create emoji display area (acts as product image)
    const imgBox = document.createElement("div");
    imgBox.className = "product-img";
    imgBox.textContent = product.emoji;   // innerHTML alternative

    // Create product info section
    const info = document.createElement("div");
    info.className = "product-info";

    // Product name element
    const name = document.createElement("p");
    name.className = "product-name";
    name.textContent = product.name;

    // Category badge
    const cat = document.createElement("span");
    cat.className = "product-category";
    cat.textContent = product.category;

    // Price element
    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    // appendChild – build info section
    info.appendChild(name);
    info.appendChild(cat);
    info.appendChild(price);

    // "Add to Cart" button
    const btn = document.createElement("button");
    btn.className = "btn-add";
    btn.textContent = "Add to Cart";
    btn.setAttribute("data-id", product.id);   // store product id on button

    // addEventListener – listen for clicks on the Add to Cart button
    btn.addEventListener("click", function() {
      addToCart(product);

      // Visual feedback: change button text briefly
      btn.textContent = "✓ Added!";
      btn.classList.add("added");
      setTimeout(function() {
        btn.textContent = "Add to Cart";
        btn.classList.remove("added");
      }, 1500);
    });

    // Build the full card using appendChild
    card.appendChild(imgBox);
    card.appendChild(info);
    card.appendChild(btn);

    // Append completed card to the grid
    grid.appendChild(card);
  });
}

// ── ADD TO CART ───────────────────────────────────────────
/**
 * addToCart – adds a product to the cart stored in localStorage
 * If product already exists, increments its quantity
 */
function addToCart(product) {
  try {
    let cart = getCart();

    // Check if the product is already in the cart
    const existing = cart.find(function(item) { return item.id === product.id; });

    if (existing) {
      // Product exists – increase quantity
      existing.quantity += 1;
    } else {
      // New product – add with quantity 1
      cart.push({
        id:       product.id,
        name:     product.name,
        price:    product.price,
        emoji:    product.emoji,
        quantity: 1
      });
    }

    // Save updated cart to localStorage
    saveCart(cart);

    // Update the cart badge counter in navbar
    updateCartBadge();

  } catch (e) {
    // Error handling for unexpected issues
    console.error("Error adding product to cart:", e);
    alert("Something went wrong. Please try again.");
  }
}

// ── SEARCH (DOM FILTERING) ────────────────────────────────
/**
 * filterProducts – called on every keystroke in the search box
 * Filters products by name and respects the current category
 */
function filterProducts() {
  // getElementById to get search input value
  const query = document.getElementById("search-input").value.toLowerCase().trim();

  // Filter the products array based on both search text and category
  const filtered = products.filter(function(p) {
    const matchesSearch   = p.name.toLowerCase().includes(query);
    const matchesCategory = (currentCategory === "All") || (p.category === currentCategory);
    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
}

// ── CATEGORY FILTER ───────────────────────────────────────
/**
 * filterByCategory – called when a filter button is clicked
 * Updates active button styling and re-renders the product list
 */
function filterByCategory(category) {
  currentCategory = category;

  // Update active state on filter buttons using querySelectorAll
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(function(btn) {
    // Toggle 'active' class based on button text
    if (btn.textContent === category) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  // Re-run filter (respects any existing search query)
  filterProducts();
}

// ── INITIAL RENDER ────────────────────────────────────────
// Display all products when the page first loads
renderProducts(products);
