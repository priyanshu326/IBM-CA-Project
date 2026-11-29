/**
 * KIET Campus Canteen - Dynamic Food Ordering & Cart System
 * Web Designing & Cloud Computing CA Project
 * Pure Vanilla JavaScript implementation
 */

// ==========================================================================
// 1. FOOD MENU DATA
// ==========================================================================
const foodItems = [
  {
    id: 1,
    name: "Crispy Samosa (2 pcs)",
    category: "Snacks",
    price: 30,
    description: "Crispy golden crust filled with spiced potatoes and peas, served with mint chutney.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "South Indian Masala Dosa",
    category: "Meals",
    price: 80,
    description: "Crispy rice crepe stuffed with spiced potato mash, served with coconut chutney & sambar.",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Veggie Supreme Burger",
    category: "Snacks",
    price: 60,
    description: "Herb potato patty loaded with crisp lettuce, fresh tomatoes, cheese and tangy sauces.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Paneer Kathi Roll",
    category: "Meals",
    price: 90,
    description: "Marinated cottage cheese cubes wrapped in a soft flaky paratha with sliced onions & mint sauce.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Chilled Cold Coffee",
    category: "Beverages",
    price: 50,
    description: "Creamy, rich espresso blended with thick milk and topped with rich chocolate drizzle.",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Crispy French Fries",
    category: "Snacks",
    price: 50,
    description: "Golden fried salted potato batons served hot and crisp with ketchup and mayo.",
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "Grilled Veg Club Sandwich",
    category: "Snacks",
    price: 55,
    description: "Multi-layered sandwich with cucumber, cheese, tomato and fresh mint spread grilled to perfection.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "Special Chole Bhature",
    category: "Meals",
    price: 100,
    description: "Two fluffy fried bhature served with rich spicy Punjabi chickpea curry, pickle and onions.",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80"
  }
];

// ==========================================================================
// 2. STATE MANAGEMENT
// ==========================================================================
// Cart items array: [{ id, name, price, quantity, image }]
let cart = [];
let currentCategory = "all";

// ==========================================================================
// 3. DOM ELEMENTS
// ==========================================================================
const foodGrid = document.getElementById("foodGrid");
const cartItemsList = document.getElementById("cartItemsList");
const billSubtotal = document.getElementById("billSubtotal");
const billTotal = document.getElementById("billTotal");
const headerCartCount = document.getElementById("headerCartCount");
const cartTotalItemsBadge = document.getElementById("cartTotalItemsBadge");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const toast = document.getElementById("toastNotification");
const filterButtons = document.querySelectorAll(".filter-btn");

// Modal elements
const orderModal = document.getElementById("orderModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalTokenNumber = document.getElementById("modalTokenNumber");
const modalBillDetails = document.getElementById("modalBillDetails");

// ==========================================================================
// 4. RENDERING FUNCTIONS
// ==========================================================================

/**
 * Render food cards on the menu grid
 */
function renderFoodMenu() {
  foodGrid.innerHTML = "";

  const filteredItems = currentCategory === "all"
    ? foodItems
    : foodItems.filter(item => item.category === currentCategory);

  if (filteredItems.length === 0) {
    foodGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #888; padding: 30px;">No food items found in this category.</p>`;
    return;
  }

  filteredItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "food-card";
    card.innerHTML = `
      <div class="food-img-wrapper">
        <img 
          src="${item.image}" 
          alt="${item.name}" 
          class="food-img" 
          loading="lazy"
          onerror="this.onerror=null; this.src='https://placehold.co/600x400/ff5722/ffffff?text=${encodeURIComponent(item.name)}';"
        />
        <span class="category-tag">${item.category}</span>
      </div>
      <div class="food-body">
        <div class="food-info-top">
          <h3 class="food-name">${item.name}</h3>
          <div class="veg-icon" title="100% Vegetarian">
            <div class="veg-dot"></div>
          </div>
        </div>
        <p class="food-desc">${item.description}</p>
        <div class="food-footer">
          <span class="food-price">₹${item.price.toFixed(2)}</span>
          <button class="btn-add" onclick="addToCart(${item.id})">
            <span>+</span> Add to Cart
          </button>
        </div>
      </div>
    `;
    foodGrid.appendChild(card);
  });
}

/**
 * Render the cart section and recalculate totals
 */
function renderCart() {
  cartItemsList.innerHTML = "";

  if (cart.length === 0) {
    // Empty Cart View
    cartItemsList.innerHTML = `
      <div class="cart-empty-state">
        <div class="empty-icon">🛒</div>
        <h4>Your Cart is Empty</h4>
        <p>Explore our menu and add items to your cart to calculate your total bill.</p>
      </div>
    `;

    // Disable action buttons
    clearCartBtn.disabled = true;
    checkoutBtn.disabled = true;

    // Reset bill amounts
    billSubtotal.textContent = "₹0.00";
    billTotal.textContent = "₹0.00";

    // Badges
    headerCartCount.textContent = "0";
    cartTotalItemsBadge.textContent = "0 Items";
    return;
  }

  // Cart has items: Enable buttons
  clearCartBtn.disabled = false;
  checkoutBtn.disabled = false;

  let totalAmount = 0;
  let totalItemCount = 0;

  cart.forEach(item => {
    const itemSubtotal = item.price * item.quantity;
    totalAmount += itemSubtotal;
    totalItemCount += item.quantity;

    const cartRow = document.createElement("div");
    cartRow.className = "cart-item";
    cartRow.innerHTML = `
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-unit-price">₹${item.price.toFixed(2)} each</div>
      </div>

      <div class="cart-qty-controls">
        <button class="btn-qty" onclick="changeQuantity(${item.id}, -1)" title="Decrease quantity">−</button>
        <span class="cart-qty-value">${item.quantity}</span>
        <button class="btn-qty" onclick="changeQuantity(${item.id}, 1)" title="Increase quantity">+</button>
      </div>

      <div class="cart-item-subtotal">₹${itemSubtotal.toFixed(2)}</div>

      <button class="btn-remove-item" onclick="removeFromCart(${item.id})" title="Remove item from cart">
        ✕
      </button>
    `;

    cartItemsList.appendChild(cartRow);
  });

  // Automatically update totals
  billSubtotal.textContent = `₹${totalAmount.toFixed(2)}`;
  billTotal.textContent = `₹${totalAmount.toFixed(2)}`;

  // Update badges
  headerCartCount.textContent = totalItemCount;
  cartTotalItemsBadge.textContent = `${totalItemCount} ${totalItemCount === 1 ? 'Item' : 'Items'}`;
}

// ==========================================================================
// 5. CART INTERACTION FUNCTIONS
// ==========================================================================

/**
 * Add a food item to the cart by ID
 */
function addToCart(foodId) {
  const food = foodItems.find(item => item.id === foodId);
  if (!food) return;

  const existingItem = cart.find(item => item.id === foodId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: food.id,
      name: food.name,
      price: food.price,
      quantity: 1,
      image: food.image
    });
  }

  renderCart();
  showToast(`Added ${food.name} to cart!`);
}

/**
 * Increase or decrease quantity of an item in the cart
 */
function changeQuantity(foodId, change) {
  const itemIndex = cart.findIndex(item => item.id === foodId);
  if (itemIndex === -1) return;

  cart[itemIndex].quantity += change;

  // If quantity drops to 0 or less, remove it
  if (cart[itemIndex].quantity <= 0) {
    const removedName = cart[itemIndex].name;
    cart.splice(itemIndex, 1);
    showToast(`Removed ${removedName} from cart.`);
  }

  renderCart();
}

/**
 * Remove an item completely from the cart
 */
function removeFromCart(foodId) {
  const itemIndex = cart.findIndex(item => item.id === foodId);
  if (itemIndex === -1) return;

  const removedName = cart[itemIndex].name;
  cart.splice(itemIndex, 1);
  renderCart();
  showToast(`Removed ${removedName} from cart.`);
}

/**
 * Clear all items from the cart
 */
function clearCart() {
  if (cart.length === 0) return;

  if (confirm("Are you sure you want to clear all items from your cart?")) {
    cart = [];
    renderCart();
    showToast("Cart has been cleared.");
  }
}

// ==========================================================================
// 6. CHECKOUT & TOKEN GENERATION (DEMO)
// ==========================================================================

/**
 * Generate a random order token and display order receipt modal
 */
function handleCheckout() {
  if (cart.length === 0) {
    alert("Please add items to your cart first!");
    return;
  }

  // Generate random token like #C-128
  const randomNum = Math.floor(100 + Math.random() * 900);
  modalTokenNumber.textContent = `#C-${randomNum}`;

  // Populate Bill Breakdown in modal
  let totalAmount = 0;
  let summaryHtml = '<ul style="list-style: none; padding: 0; margin: 0;">';

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    totalAmount += itemTotal;
    summaryHtml += `
      <li style="display: flex; justify-content: space-between; margin-bottom: 6px; border-bottom: 1px dotted #ccc; padding-bottom: 4px;">
        <span>${item.name} <strong>x${item.quantity}</strong></span>
        <span>₹${itemTotal.toFixed(2)}</span>
      </li>
    `;
  });

  summaryHtml += `
    <li style="display: flex; justify-content: space-between; margin-top: 8px; font-weight: bold; font-size: 1rem; color: #d84315;">
      <span>Total Amount:</span>
      <span>₹${totalAmount.toFixed(2)}</span>
    </li>
  </ul>`;

  modalBillDetails.innerHTML = summaryHtml;
  orderModal.classList.add("active");
}

/**
 * Close modal and reset cart for a fresh order
 */
function closeOrderModal() {
  orderModal.classList.remove("active");
  cart = [];
  renderCart();
  showToast("Ready for your next order!");
}

// ==========================================================================
// 7. TOAST NOTIFICATION UTILITY
// ==========================================================================
let toastTimeout;
function showToast(message) {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add("show");

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ==========================================================================
// 8. EVENT LISTENERS
// ==========================================================================

// Clear Cart button
clearCartBtn.addEventListener("click", clearCart);

// Checkout button
checkoutBtn.addEventListener("click", handleCheckout);

// Close Modal button
closeModalBtn.addEventListener("click", closeOrderModal);

// Close modal when clicking outside modal card
orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) {
    closeOrderModal();
  }
});

// Category Filter buttons
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.getAttribute("data-category");
    renderFoodMenu();
  });
});

// ==========================================================================
// 9. INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderFoodMenu();
  renderCart();
});
