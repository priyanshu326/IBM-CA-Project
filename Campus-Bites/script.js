// Campus Bites - College Canteen Script

// Menu items data
const menuItems = [
  { id: 1, name: "Veg Sandwich", price: 40, image: "images/veg-sandwich.jpg" },
  { id: 2, name: "Samosa", price: 15, image: "images/samosa.jpg" },
  { id: 3, name: "Masala Maggi", price: 40, image: "images/masala-maggi.jpg" },
  { id: 4, name: "Veg Burger", price: 50, image: "images/veg-burger.jpg" },
  { id: 5, name: "Masala Chai", price: 10, image: "images/masala-chai.jpg" },
  { id: 6, name: "Veg Pizza", price: 80, image: "images/veg-pizza.jpg" }
];

// Array to store items added by the student
let cart = [];

// DOM elements
const menuGrid = document.getElementById("menu-grid");
const cartTableWrapper = document.getElementById("cart-table-wrapper");
const cartItemsContainer = document.getElementById("cart-items");
const emptyCartMessage = document.getElementById("empty-cart-message");
const totalAmountElement = document.getElementById("total-amount");
const headerCartCount = document.getElementById("header-cart-count");
const cartItemBadge = document.getElementById("cart-item-badge");
const clearCartBtn = document.getElementById("clear-cart-btn");
const orderNowBtn = document.getElementById("order-now-btn");
const orderMessageElement = document.getElementById("order-message");

// Render all 6 menu cards on the page
function displayMenu() {
  menuGrid.innerHTML = "";

  for (let i = 0; i < menuItems.length; i++) {
    const item = menuItems[i];

    const card = document.createElement("div");
    card.className = "food-card";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.className = "food-img";

    const infoDiv = document.createElement("div");
    infoDiv.className = "food-info";

    const title = document.createElement("h3");
    title.className = "food-name";
    title.textContent = item.name;

    const bottomDiv = document.createElement("div");
    bottomDiv.className = "food-bottom";

    const price = document.createElement("span");
    price.className = "food-price";
    price.textContent = "\u20B9" + item.price;

    const addButton = document.createElement("button");
    addButton.className = "add-btn";
    addButton.type = "button";
    addButton.textContent = "Add to Cart";

    addButton.addEventListener("click", function () {
      addToCart(item.id);
    });

    bottomDiv.appendChild(price);
    bottomDiv.appendChild(addButton);

    infoDiv.appendChild(title);
    infoDiv.appendChild(bottomDiv);

    card.appendChild(img);
    card.appendChild(infoDiv);

    menuGrid.appendChild(card);
  }
}

// Add selected item to cart (or increase quantity if already present)
function addToCart(foodId) {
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

  let existingItem = null;
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === foodId) {
      existingItem = cart[i];
      break;
    }
  }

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

  updateCart();
}

// Remove an item completely from cart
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

// Remove all items from cart
function clearCart() {
  hideOrderMessage();

  if (cart.length === 0) {
    return;
  }

  cart = [];
  updateCart();
}

// Calculate total bill amount
function calculateTotal() {
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].quantity;
  }

  return total;
}

// Hide order confirmation or warning message
function hideOrderMessage() {
  orderMessageElement.textContent = "";
  orderMessageElement.className = "order-message";
}

// Place order: clear the cart and display confirmation
function placeOrder() {
  if (cart.length === 0) {
    orderMessageElement.textContent = "Your cart is empty. Please add items before placing an order.";
    orderMessageElement.className = "order-message warning";
    return;
  }

  // Clear all items from the cart once the order is placed
  cart = [];
  updateCart();

  // Show confirmation message after clearing the cart
  orderMessageElement.textContent = "Order Placed Successfully!";
  orderMessageElement.className = "order-message success";
}

// Refresh the cart table, item counts, and total bill
function updateCart() {
  cartItemsContainer.innerHTML = "";
  hideOrderMessage();

  let totalQuantity = 0;
  for (let i = 0; i < cart.length; i++) {
    totalQuantity += cart[i].quantity;
  }

  headerCartCount.textContent = totalQuantity;
  if (totalQuantity === 1) {
    cartItemBadge.textContent = "1 Item";
  } else {
    cartItemBadge.textContent = totalQuantity + " Items";
  }

  if (cart.length === 0) {
    emptyCartMessage.style.display = "block";
    cartTableWrapper.style.display = "none";
    totalAmountElement.textContent = "\u20B90";
    return;
  }

  emptyCartMessage.style.display = "none";
  cartTableWrapper.style.display = "block";

  for (let i = 0; i < cart.length; i++) {
    const cartItem = cart[i];
    const subtotal = cartItem.price * cartItem.quantity;

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = cartItem.name;

    const priceCell = document.createElement("td");
    priceCell.textContent = "\u20B9" + cartItem.price;

    const qtyCell = document.createElement("td");
    qtyCell.textContent = cartItem.quantity;

    const subtotalCell = document.createElement("td");
    subtotalCell.textContent = "\u20B9" + subtotal;

    const actionCell = document.createElement("td");
    const removeBtn = document.createElement("button");
    removeBtn.className = "remove-btn";
    removeBtn.type = "button";
    removeBtn.textContent = "Remove";

    removeBtn.addEventListener("click", function () {
      removeFromCart(cartItem.id);
    });

    actionCell.appendChild(removeBtn);

    row.appendChild(nameCell);
    row.appendChild(priceCell);
    row.appendChild(qtyCell);
    row.appendChild(subtotalCell);
    row.appendChild(actionCell);

    cartItemsContainer.appendChild(row);
  }

  const totalBill = calculateTotal();
  totalAmountElement.textContent = "\u20B9" + totalBill;
}

// Button listeners and initial load
clearCartBtn.addEventListener("click", clearCart);
orderNowBtn.addEventListener("click", placeOrder);

document.addEventListener("DOMContentLoaded", function () {
  displayMenu();
  updateCart();
});
