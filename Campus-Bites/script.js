// Food Menu Array
const menuItems = [
  { id: 1, name: "Veg Sandwich", price: 40, image: "images/veg-sandwich.jpg" },
  { id: 2, name: "Samosa", price: 15, image: "images/samosa.jpg" },
  { id: 3, name: "Masala Maggi", price: 40, image: "images/masala-maggi.jpg" },
  { id: 4, name: "Veg Burger", price: 50, image: "images/veg-burger.jpg" },
  { id: 5, name: "Masala Chai", price: 10, image: "images/masala-chai.jpg" },
  { id: 6, name: "Veg Pizza", price: 80, image: "images/veg-pizza.jpg" }
];

let cart = [];

// Show all 6 food cards in the menu
function displayMenu() {
  let menuGrid = document.getElementById("menu-grid");
  menuGrid.innerHTML = "";

  for (let i = 0; i < menuItems.length; i++) {
    let item = menuItems[i];
    menuGrid.innerHTML += `
      <div class="food-card">
        <img src="${item.image}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p class="price">&#8377;${item.price}</p>
        <button class="btn" onclick="addToCart(${item.id})">Add to Cart</button>
      </div>
    `;
  }
}

// Add food item to cart (increase quantity if already added)
function addToCart(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].quantity++;
      updateCart();
      return;
    }
  }

  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].id === id) {
      cart.push({
        id: menuItems[i].id,
        name: menuItems[i].name,
        price: menuItems[i].price,
        quantity: 1
      });
      break;
    }
  }
  updateCart();
}

// Remove one item from cart
function removeFromCart(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart.splice(i, 1);
      break;
    }
  }
  updateCart();
}

// Remove all items from cart
function clearCart() {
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

// Update cart table, item count, and total bill
function updateCart() {
  let cartItems = document.getElementById("cart-items");
  let emptyMsg = document.getElementById("empty-msg");
  let tableBox = document.getElementById("table-box");
  let totalAmount = document.getElementById("total-amount");
  let cartCount = document.getElementById("cart-count");
  let orderMsg = document.getElementById("order-msg");

  cartItems.innerHTML = "";
  orderMsg.textContent = "";
  orderMsg.className = "order-msg";

  let totalQty = 0;
  for (let i = 0; i < cart.length; i++) {
    totalQty += cart[i].quantity;
  }
  cartCount.textContent = totalQty;

  if (cart.length === 0) {
    emptyMsg.style.display = "block";
    tableBox.style.display = "none";
    totalAmount.textContent = "\u20B90";
    return;
  }

  emptyMsg.style.display = "none";
  tableBox.style.display = "block";

  for (let i = 0; i < cart.length; i++) {
    let item = cart[i];
    let subtotal = item.price * item.quantity;
    cartItems.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>&#8377;${item.price}</td>
        <td>${item.quantity}</td>
        <td>&#8377;${subtotal}</td>
        <td><button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button></td>
      </tr>
    `;
  }

  totalAmount.textContent = "\u20B9" + calculateTotal();
}

// Place order and clear the cart
function placeOrder() {
  let orderMsg = document.getElementById("order-msg");

  if (cart.length === 0) {
    orderMsg.textContent = "Your cart is empty. Please add items before placing an order.";
    orderMsg.className = "order-msg warning";
    return;
  }

  cart = [];
  updateCart();

  orderMsg.textContent = "Order Placed Successfully!";
  orderMsg.className = "order-msg success";
}

// Run when page loads
displayMenu();
updateCart();
