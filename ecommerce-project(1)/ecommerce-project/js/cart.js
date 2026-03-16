/* =========================================================
   cart.js  –  Cart Page Logic
   Handles: display cart items, remove, quantity control, totals
   ========================================================= */

// ── RENDER CART ───────────────────────────────────────────
/**
 * renderCart – reads cart from localStorage and builds cart rows
 * using DOM manipulation (createElement, appendChild, etc.)
 */
function renderCart() {
  try {
    const cart = getCart();

    // getElementById to find the main containers
    const container  = document.getElementById("cart-container");
    const emptyMsg   = document.getElementById("empty-cart");
    const summary    = document.getElementById("cart-summary");

    // Clear existing content before re-rendering
    container.innerHTML = "";

    if (cart.length === 0) {
      // Show empty message, hide summary
      emptyMsg.style.display  = "block";
      summary.style.display   = "none";
      return;
    }

    // Cart has items – hide empty message, show summary
    emptyMsg.style.display = "none";
    summary.style.display  = "flex";

    // Build a row for each cart item using DOM methods
    cart.forEach(function(item) {

      // Outer row div
      const row = document.createElement("div");
      row.className = "cart-item";

      // Left section – emoji + product info
      const infoDiv = document.createElement("div");
      infoDiv.className = "cart-item-info";

      const nameEl = document.createElement("p");
      nameEl.className = "cart-item-name";
      nameEl.textContent = item.emoji + "  " + item.name;

      const priceEl = document.createElement("p");
      priceEl.className = "cart-item-price";
      // Show unit price × quantity
      priceEl.textContent = formatPrice(item.price) + " each";

      infoDiv.appendChild(nameEl);
      infoDiv.appendChild(priceEl);

      // Middle section – quantity controls
      const qtyDiv = document.createElement("div");
      qtyDiv.className = "quantity-controls";

      // Decrease button
      const decreaseBtn = document.createElement("button");
      decreaseBtn.className = "qty-btn";
      decreaseBtn.textContent = "−";
      // addEventListener for quantity decrease
      decreaseBtn.addEventListener("click", function() {
        changeQuantity(item.id, -1);
      });

      // Quantity display
      const qtySpan = document.createElement("span");
      qtySpan.className = "qty-value";
      qtySpan.textContent = item.quantity;

      // Increase button
      const increaseBtn = document.createElement("button");
      increaseBtn.className = "qty-btn";
      increaseBtn.textContent = "+";
      // addEventListener for quantity increase
      increaseBtn.addEventListener("click", function() {
        changeQuantity(item.id, +1);
      });

      qtyDiv.appendChild(decreaseBtn);
      qtyDiv.appendChild(qtySpan);
      qtyDiv.appendChild(increaseBtn);

      // Right section – Remove button
      const removeBtn = document.createElement("button");
      removeBtn.className = "btn-remove";
      removeBtn.textContent = "🗑 Remove";
      // addEventListener for remove action
      removeBtn.addEventListener("click", function() {
        removeFromCart(item.id);
      });

      // Build the complete row
      row.appendChild(infoDiv);
      row.appendChild(qtyDiv);
      row.appendChild(removeBtn);

      // Append row to the container
      container.appendChild(row);
    });

    // Update the totals display
    updateTotals(cart);
    // Sync navbar badge
    updateCartBadge();

  } catch (e) {
    // Error handling for localStorage read issues
    console.error("Error rendering cart:", e);
    document.getElementById("cart-container").innerHTML =
      "<p style='color:red;'>Error loading cart. Please refresh the page.</p>";
  }
}

// ── CHANGE QUANTITY ───────────────────────────────────────
/**
 * changeQuantity – increments or decrements a cart item's quantity
 * Removes the item if quantity drops to 0
 * @param {number} productId – id of the product
 * @param {number} delta     – +1 or -1
 */
function changeQuantity(productId, delta) {
  try {
    let cart = getCart();

    // Find the item by id
    const item = cart.find(function(i) { return i.id === productId; });

    if (!item) return;

    item.quantity += delta;

    if (item.quantity <= 0) {
      // If quantity reaches 0, remove the item from the array
      cart = cart.filter(function(i) { return i.id !== productId; });
    }

    saveCart(cart);
    renderCart();   // re-render to reflect changes

  } catch (e) {
    console.error("Error changing quantity:", e);
  }
}

// ── REMOVE FROM CART ──────────────────────────────────────
/**
 * removeFromCart – removes a product entirely from the cart
 * @param {number} productId – id of the product to remove
 */
function removeFromCart(productId) {
  try {
    let cart = getCart();

    // Filter out the item with the matching id
    cart = cart.filter(function(item) { return item.id !== productId; });

    saveCart(cart);
    renderCart();   // re-render after removal

  } catch (e) {
    console.error("Error removing item:", e);
  }
}

// ── UPDATE TOTALS ─────────────────────────────────────────
/**
 * updateTotals – calculates and updates the total items & total price
 * Uses getElementById to update DOM elements
 */
function updateTotals(cart) {
  // Total number of items (sum of all quantities)
  const totalItems = cart.reduce(function(sum, item) {
    return sum + item.quantity;
  }, 0);

  // Total price (price × quantity for each item)
  const totalPrice = cart.reduce(function(sum, item) {
    return sum + (item.price * item.quantity);
  }, 0);

  // Update DOM using getElementById + innerHTML
  document.getElementById("total-items").textContent = totalItems;
  document.getElementById("total-price").textContent = formatPrice(totalPrice);
}

// ── INITIAL RENDER ────────────────────────────────────────
// Render the cart as soon as the page loads
renderCart();
