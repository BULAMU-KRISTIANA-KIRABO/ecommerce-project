/* =========================================================
   script.js  –  Shared data & localStorage utilities
   Used by: index.html, cart.html, checkout.html
   ========================================================= */

// ── PRODUCT DATA ──────────────────────────────────────────
// Stored as an array of objects (DOM manipulation source)
const products = [
  { id: 1,  name: "Samsung Galaxy A14",  price: 850000,  category: "Electronics", emoji: "📱" },
  { id: 2,  name: "HP Laptop 15",        price: 2200000, category: "Electronics", emoji: "💻" },
  { id: 3,  name: "Wireless Earbuds",    price: 120000,  category: "Electronics", emoji: "🎧" },
  { id: 4,  name: "Smart Watch",         price: 350000,  category: "Electronics", emoji: "⌚" },
  { id: 5,  name: "Men's Sneakers",      price: 95000,   category: "Fashion",     emoji: "👟" },
  { id: 6,  name: "Ladies Dress",        price: 75000,   category: "Fashion",     emoji: "👗" },
  { id: 7,  name: "Leather Handbag",     price: 130000,  category: "Fashion",     emoji: "👜" },
  { id: 8,  name: "JavaScript for Beginners", price: 45000, category: "Books",   emoji: "📘" },
  { id: 9,  name: "Business Management", price: 38000,   category: "Books",       emoji: "📗" },
  { id: 10, name: "Electric Kettle",     price: 65000,   category: "Home",        emoji: "🫖" },
  { id: 11, name: "Bed Pillow Set",      price: 55000,   category: "Home",        emoji: "🛏️" },
  { id: 12, name: "Wall Clock",          price: 42000,   category: "Home",        emoji: "🕐" }
];

// ── CART UTILITIES ────────────────────────────────────────

/**
 * getCart – reads cart from localStorage
 * Returns an array of { id, name, price, emoji, quantity }
 */
function getCart() {
  try {
    // Try to parse stored cart; return empty array if nothing is saved
    const stored = localStorage.getItem("shopeasy_cart");
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    // Handle corrupted localStorage data
    console.error("Error reading cart from localStorage:", e);
    return [];
  }
}

/**
 * saveCart – writes cart array to localStorage
 */
function saveCart(cart) {
  try {
    localStorage.setItem("shopeasy_cart", JSON.stringify(cart));
  } catch (e) {
    console.error("Error saving cart to localStorage:", e);
  }
}

/**
 * getCartCount – returns total number of items in cart
 */
function getCartCount() {
  const cart = getCart();
  // Use reduce to sum all quantities
  return cart.reduce((total, item) => total + item.quantity, 0);
}

/**
 * updateCartBadge – updates the cart count badge in the navbar
 * Called on every page load
 */
function updateCartBadge() {
  // getElementById to find the badge element
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = getCartCount();
  }
}

/**
 * formatPrice – formats a number as UGX currency string
 */
function formatPrice(amount) {
  return "UGX " + amount.toLocaleString();
}

// Update cart badge whenever any page loads
updateCartBadge();
