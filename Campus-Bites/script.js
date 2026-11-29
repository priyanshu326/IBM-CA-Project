// ==========================================================================
// Campus Bites - College Canteen JavaScript
// ==========================================================================

// 1. Array of food objects storing our canteen menu
const menuItems = [
  {
    id: 1,
    name: "Veg Sandwich",
    price: 40,
    image: "images/veg-sandwich.jpg"
  },
  {
    id: 2,
    name: "Samosa",
    price: 15,
    image: "images/samosa.jpg"
  },
  {
    id: 3,
    name: "Masala Maggi",
    price: 40,
    image: "images/masala-maggi.jpg"
  },
  {
    id: 4,
    name: "Veg Burger",
    price: 50,
    image: "images/veg-burger.jpg"
  },
  {
    id: 5,
    name: "Masala Chai",
    price: 10,
    image: "images/masala-chai.jpg"
  },
  {
    id: 6,
    name: "Veg Pizza",
    price: 80,
    image: "images/veg-pizza.jpg"
  }
];

// 2. Array to hold items added to the shopping cart
let cart = [];

// 3. Selecting HTML elements using DOM methods
const menuGrid = document.getElementById("menu-grid");
const cartItemsContainer = document.getElementById("cart-items");
const emptyCartMessage = document.getElementById("empty-cart-message");
const totalAmountElement = document.getElementById("total-amount");
const headerCartCount = document.getElementById("header-cart-count");
const cartItemBadge = document.getElementById("cart-item-badge");
const clearCartBtn = document.getElementById("clear-cart-btn");
const orderNowBtn = document.getElementById("order-now-btn");
const orderMessageElement = document.getElementById("order-message");

// ==========================================================================
// Function to display all food items in the menu section
// ==========================================================================
function displayMenu() {
  menuGrid.innerHTML = "";

  for (let i = 0; i < menuItems.length; i++) {
    const item = menuItems[i];

    // Create card container
    const card = document.createElement("div");
    card.className = "food-card";

    // Create food image
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.className = "food-img";

    // Create food info container
    const infoDiv = document.createElement("div");
    infoDiv.className = "food-info";

    // Create food title
    const title = document.createElement("h3");
    title.className = "food-name";
    title.textContent = item.name;

    // Create bottom row for price and Add to Cart button
    const bottomDiv = document.createElement("div");
    bottomDiv.className = "food-bottom";

    const price = document.createElement("span");
    price.className = "food-price";
    price.textContent = "\u20B9" + item.price;

    const addButton = document.createElement("button");
    addButton.className = "add-btn";
    addButton.type = "button";
    addButton.textContent = "Add to Cart";

    // Add click event listener to each Add to Cart button
    addButton.addEventListener("click", function () {
      addToCart(item.id);
    });

    // Combine elements inside the card
    bottomDiv.appendChild(price);
    bottomDiv.appendChild(addButton);

    infoDiv.appendChild(title);
    infoDiv.appendChild(bottomDiv);

    card.appendChild(img);
    card.appendChild(infoDiv);

    menuGrid.appendChild(card);
  }
}

// ==========================================================================
// 1. addToCart(): Adds a food item or increases quantity if already in cart
// ==========================================================================
function addToCart(foodId) {
  // Find the selected item in menuItems
  let selectedFood = null;
  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].id === foodId) {
      selectedFood = menuItems[i];
      break;
    }
  }

  if (!selectedFood) {
    return;
  }

  // Check if the item already exists in the cart
  let existingItem = null;
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === foodId) {
      existingItem = cart[i];
      break;
    }
  }

  // Increase quantity if already added, otherwise push a new item object
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: selectedFood.id,
      name: selectedFood.name,
      price: selectedFood.price,
      quantity: 1
    });
  }

  // Refresh the cart interface
  updateCart();
}

// ==========================================================================
// 2. removeFromCart(): Removes a selected food item from the cart
// ==========================================================================
function removeFromCart(foodId) {
  const updatedCart = [];

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id !== foodId) {
      updatedCart.push(cart[i]);
    }
  }

  cart = updatedCart;
  updateCart();
}

// ==========================================================================
// 3. clearCart(): Removes all items from the cart
// ==========================================================================
function clearCart() {
  hideOrderMessage();

  // Prevent unnecessary work or errors when cart is already empty
  if (cart.length === 0) {
    return;
  }

  cart = [];
  updateCart();
}

// ==========================================================================
// Helper function to clear any displayed order notification message
// ==========================================================================
function hideOrderMessage() {
  orderMessageElement.textContent = "";
  orderMessageElement.className = "order-message";
}

// ==========================================================================
// placeOrder(): Handles the Order Now button click in the cart section
// ==========================================================================
function placeOrder() {
  if (cart.length === 0) {
    orderMessageElement.textContent = "Your cart is empty. Please add items before placing an order.";
    orderMessageElement.className = "order-message warning";
    return;
  }

  orderMessageElement.textContent = "Order Placed Successfully!";
  orderMessageElement.className = "order-message success";
}

// ==========================================================================
// 4. calculateTotal(): Calculates the final total bill amount
// ==========================================================================
function calculateTotal() {
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].quantity;
  }

  return total;
}

// ==========================================================================
// 5. updateCart(): Refreshes the cart display, item count, and total bill
// ==========================================================================
function updateCart() {
  // Clear previous cart HTML and any outdated order message
  cartItemsContainer.innerHTML = "";
  hideOrderMessage();

  // Calculate total number of items across all quantities
  let totalQuantity = 0;
  for (let i = 0; i < cart.length; i++) {
    totalQuantity += cart[i].quantity;
  }

  // Update cart count in header and cart badge
  headerCartCount.textContent = totalQuantity;
  if (totalQuantity === 1) {
    cartItemBadge.textContent = "1 Item";
  } else {
    cartItemBadge.textContent = totalQuantity + " Items";
  }

  // Show empty message when no items are in the cart
  if (cart.length === 0) {
    emptyCartMessage.style.display = "block";
    totalAmountElement.textContent = "\u20B90";
    return;
  }

  // Hide empty message because cart has items
  emptyCartMessage.style.display = "none";

  // Display each item inside the cart section
  for (let i = 0; i < cart.length; i++) {
    const cartItem = cart[i];
    const subtotal = cartItem.price * cartItem.quantity;

    const itemRow = document.createElement("div");
    itemRow.className = "cart-item";

    // Name and individual price
    const itemInfo = document.createElement("div");
    itemInfo.className = "cart-item-info";

    const itemName = document.createElement("div");
    itemName.className = "cart-item-name";
    itemName.textContent = cartItem.name;

    const itemPrice = document.createElement("div");
    itemPrice.className = "cart-item-price";
    itemPrice.textContent = "Price: \u20B9" + cartItem.price;

    itemInfo.appendChild(itemName);
    itemInfo.appendChild(itemPrice);

    // Quantity display
    const itemQty = document.createElement("div");
    itemQty.className = "cart-item-qty";
    itemQty.textContent = "Qty: " + cartItem.quantity;

    // Subtotal display
    const itemSubtotal = document.createElement("div");
    itemSubtotal.className = "cart-item-subtotal";
    itemSubtotal.textContent = "Subtotal: \u20B9" + subtotal;

    // Remove button for this item
    const removeBtn = document.createElement("button");
    removeBtn.className = "remove-btn";
    removeBtn.type = "button";
    removeBtn.textContent = "Remove";

    removeBtn.addEventListener("click", function () {
      removeFromCart(cartItem.id);
    });

    itemRow.appendChild(itemInfo);
    itemRow.appendChild(itemQty);
    itemRow.appendChild(itemSubtotal);
    itemRow.appendChild(removeBtn);

    cartItemsContainer.appendChild(itemRow);
  }

  // Calculate and display final total bill
  const totalBill = calculateTotal();
  totalAmountElement.textContent = "\u20B9" + totalBill;
}

// ==========================================================================
// Event Listeners for Cart Buttons and Initial Page Setup
// ==========================================================================
clearCartBtn.addEventListener("click", clearCart);
orderNowBtn.addEventListener("click", placeOrder);

// Run menu and cart setup once the page finishes loading
document.addEventListener("DOMContentLoaded", function () {
  displayMenu();
  updateCart();
});
