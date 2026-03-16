/* =========================================================
   checkout.js  –  Checkout Page Logic
   Handles: order summary display, form validation, order placement
   ========================================================= */

// ── RENDER ORDER SUMMARY ──────────────────────────────────
/**
 * renderOrderSummary – reads cart from localStorage and displays
 * a summary of items on the checkout page
 */
function renderOrderSummary() {
  try {
    const cart = getCart();

    // getElementById to get the order items container
    const orderItemsDiv = document.getElementById("order-items");
    const orderTotalEl  = document.getElementById("order-total");

    if (cart.length === 0) {
      // Show message if cart is empty
      orderItemsDiv.innerHTML = "<p style='color:#6b7280;'>No items in cart.</p>";
      orderTotalEl.textContent = formatPrice(0);
      return;
    }

    // Clear previous content
    orderItemsDiv.innerHTML = "";

    let grandTotal = 0;

    // Loop through cart items and create a summary row for each
    cart.forEach(function(item) {
      const lineTotal = item.price * item.quantity;
      grandTotal += lineTotal;

      // createElement to build each order row
      const row = document.createElement("div");
      row.className = "order-item";

      // Item name + quantity using innerHTML
      const left = document.createElement("span");
      left.innerHTML = item.emoji + " " + item.name + " <small>×" + item.quantity + "</small>";

      // Line total
      const right = document.createElement("span");
      right.textContent = formatPrice(lineTotal);

      row.appendChild(left);
      row.appendChild(right);

      // appendChild to add to order items div
      orderItemsDiv.appendChild(row);
    });

    // Update the grand total display
    orderTotalEl.textContent = formatPrice(grandTotal);

    // Update navbar badge
    updateCartBadge();

  } catch (e) {
    // Error handling for localStorage access issues
    console.error("Error loading order summary:", e);
  }
}

// ── FORM VALIDATION ───────────────────────────────────────
/**
 * validateForm – checks all checkout form fields
 * Returns an error message string, or null if everything is valid
 */
function validateForm(name, email, phone, address) {

  // Check that all fields are filled
  if (!name || !email || !phone || !address) {
    return "⚠️ Please fill in all fields before placing your order.";
  }

  // Validate email format using a regular expression
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "⚠️ Please enter a valid email address (e.g. name@email.com).";
  }

  // Validate phone number – must be 10 digits (Uganda format)
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
    return "⚠️ Please enter a valid 10-digit phone number (e.g. 0701234567).";
  }

  // All validations passed
  return null;
}

// ── SUBMIT ORDER ──────────────────────────────────────────
/**
 * submitOrder – main function called when "Place Order" is clicked
 * Uses try...catch for comprehensive error handling
 */
function submitOrder() {
  try {
    // getElementById to read form field values
    const name    = document.getElementById("name").value.trim();
    const email   = document.getElementById("email").value.trim();
    const phone   = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();

    // Error and success message elements
    const errorEl   = document.getElementById("form-error");
    const successEl = document.getElementById("form-success");

    // Hide previous messages
    errorEl.style.display   = "none";
    successEl.style.display = "none";

    // ── Check cart is not empty ──
    const cart = getCart();
    if (cart.length === 0) {
      throw new Error("EMPTY_CART");
    }

    // ── Validate form fields ──
    const validationError = validateForm(name, email, phone, address);
    if (validationError) {
      // Show validation error using innerHTML
      errorEl.innerHTML = validationError;
      errorEl.style.display = "block";
      return;   // Stop here if validation fails
    }

    // ── All good: place the order ──
    // Calculate total using reduce
    const total = cart.reduce(function(sum, item) {
      return sum + (item.price * item.quantity);
    }, 0);

    // Clear the cart from localStorage after successful order
    localStorage.removeItem("shopeasy_cart");

    // Show success message using innerHTML
    successEl.innerHTML =
      "🎉 <strong>Order Placed Successfully!</strong><br>" +
      "Thank you, <strong>" + name + "</strong>! Your order worth " +
      "<strong>" + formatPrice(total) + "</strong> will be delivered to: " +
      "<em>" + address + "</em>.<br>A confirmation will be sent to " + email + ".";
    successEl.style.display = "block";

    // Update the cart badge to 0
    updateCartBadge();

    // Clear form fields after successful submission
    document.getElementById("name").value    = "";
    document.getElementById("email").value   = "";
    document.getElementById("phone").value   = "";
    document.getElementById("address").value = "";

    // Refresh the order summary to reflect the empty cart
    renderOrderSummary();

  } catch (e) {
    // ── try...catch error handling ──
    const errorEl = document.getElementById("form-error");

    if (e.message === "EMPTY_CART") {
      // Specific error for empty cart
      errorEl.innerHTML = "⚠️ Your cart is empty! <a href='index.html'>Go shopping first.</a>";
    } else {
      // Generic error for unexpected problems
      errorEl.innerHTML = "⚠️ An unexpected error occurred: " + e.message + ". Please try again.";
      console.error("Checkout error:", e);
    }

    errorEl.style.display = "block";
  }
}

// ── INITIAL RENDER ────────────────────────────────────────
// Load order summary when the checkout page opens
renderOrderSummary();
