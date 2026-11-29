# Probable Viva Questions & Answers – Campus Bites

**Project:** Campus Bites (College Canteen Website)  
**Institution:** KIET Deemed to be University  
**Tech Stack:** HTML5, CSS3, Vanilla JavaScript  

---

## 30-Second Project Introduction (Speak This First in Viva)

> *"Good morning Sir/Ma'am. I have created **Campus Bites**, a responsive college canteen menu and bill calculator website for **KIET Deemed to be University**, using only **HTML5, CSS3, and Vanilla JavaScript**. On this website, students can browse 6 canteen food items, add them to a shopping cart, increase quantities automatically on repeat clicks, remove individual items, clear the entire cart, or click **Order Now** to place a demo order which clears the cart and shows a confirmation message. The total bill and cart item count update automatically without reloading the page."*

---

## Part 1: Project & Architecture Questions

### Q1. What problem does your project solve?
**Answer:** It provides a simple digital menu and automatic bill calculator for college students so they can check food prices, select items, view item-wise subtotals, and know their total bill before ordering at the canteen counter.

### Q2. Why did you only use HTML, CSS, and JavaScript without React or Bootstrap?
**Answer:** This is a first-year assignment meant to demonstrate core web fundamentals: **HTML** for page structure, **CSS** for styling and responsive design, and **Vanilla JavaScript** for DOM manipulation and billing logic. No backend or database is required since no real payment or login is needed.

### Q3. Why does your website work even without an internet connection?
**Answer:** All files (`index.html`, `style.css`, `script.js`) and all images inside the `images/` folder (including the KIET logo and all food photos) are stored locally, and no external CSS/JS libraries or Google Fonts are used.

---

## Part 2: HTML5 Questions (`index.html`)

### Q4. What is the use of `<!DOCTYPE html>` at the top of `index.html`?
**Answer:** It tells the web browser that the document is written in **HTML5** so the browser renders the page in modern standards mode.

### Q5. Why did you add `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`?
**Answer:** It makes the website mobile-friendly by telling mobile browsers to match the page width to the device's screen width and set the initial zoom level to `1.0`. Without it, mobile browsers zoom out and shrink the desktop page.

### Q6. Why did you use `<script src="script.js" defer></script>` in the `<head>`?
**Answer:** The `defer` attribute tells the browser to download `script.js` in the background while reading HTML, and **run the JavaScript only after the HTML document is completely parsed**. That way `document.getElementById(...)` never fails due to missing elements.

### Q7. Which semantic HTML5 tags did you use and why?
**Answer:** I used `<header>`, `<nav>`, `<section>`, `<table>` (`<thead>`, `<tbody>`), and `<footer>`. Semantic tags clearly describe the meaning of each section to browsers, search engines, and screen readers instead of using `<div>` everywhere.

### Q8. Why did you include `alt` attributes in `<img>` tags?
**Answer:** The `alt` attribute displays fallback text if an image fails to load and helps visually impaired users who use screen readers.

### Q9. Why did you write `type="button"` on the Clear Cart and Order Now buttons?
**Answer:** By default, a `<button>` inside a form acts as `type="submit"` and can refresh the page. Writing `type="button"` explicitly marks it as a clickable JavaScript button that won't reload the page.

### Q10. What are `&#8377;` and `&copy;` in HTML?
**Answer:** They are **HTML character entities**. `&#8377;` displays the Indian Rupee symbol (**₹**), and `&copy;` displays the copyright symbol (**©**). (In JavaScript strings, `\u20B9` is the Unicode equivalent for `₹`).

### Q11. How does clicking "Home", "Menu", "Cart", or "Explore Menu" scroll to that section?
**Answer:** Using **anchor links** (`href="#home"`, `href="#menu"`, `href="#cart"`), which jump smoothly to the HTML `<section>` with the matching `id` (`id="home"`, `id="menu"`, `id="cart"`).

---

## Part 3: CSS3 Questions (`style.css`)

### Q12. What does `* { margin: 0; padding: 0; box-sizing: border-box; }` do?
**Answer:** This is a **CSS Reset**:
- `margin: 0; padding: 0;` removes default spacing added by browsers around elements.
- `box-sizing: border-box;` ensures that `padding` and `border` are included *inside* an element's specified `width` and `height` instead of adding extra width and breaking layouts.

### Q13. What is the difference between a `.class` selector and an `#id` selector?
**Answer:**
- A **class** (`.btn`, `.food-card`) can be reused on **multiple elements** and is used mostly for CSS styling.
- An **id** (`#menu-grid`, `#total-amount`) must be **unique** on the page and is used in our project for anchor links and JavaScript `document.getElementById()`.

### Q14. Where did you use Flexbox vs. CSS Grid?
**Answer:**
- **Flexbox (`display: flex`)**: Used for 1-dimensional (single row/column) layouts such as the header (`.flex-between`), navigation bar (`.navbar`), hero section (`.hero-flex`), and cart button group (`.cart-btns`).
- **CSS Grid (`display: grid`)**: Used for the 2-dimensional food menu (`.menu-grid`) with `grid-template-columns: repeat(3, 1fr)` so 3 equal-width cards appear per row on desktop.

### Q15. What does `1fr` mean in `repeat(3, 1fr)`?
**Answer:** `fr` stands for **fraction** of the available space. `repeat(3, 1fr)` creates 3 columns that each take an equal 1/3rd share of the container width.

### Q16. What does `object-fit: cover;` do on `.food-card img` and `.hero-img`?
**Answer:** Different photos have different heights and widths. Setting a fixed height (`185px`) with `object-fit: cover` crops the edges neatly so every card has the same image height **without stretching or distorting the photo**.

### Q17. How did you make the website responsive for tablets and mobile phones?
**Answer:** Using **CSS Media Queries**:
- `@media (max-width: 850px)` (Tablets): Changes `.menu-grid` from 3 columns to 2 columns (`repeat(2, 1fr)`) and stacks `.hero-flex` vertically.
- `@media (max-width: 600px)` (Mobile): Changes `.menu-grid` to 1 column (`1fr`), stacks the header/brand vertically, and expands buttons (`Clear Cart`, `Order Now`) to `width: 100%` for easy tapping.
- `.table-box` has `overflow-x: auto;` so the cart table can scroll horizontally on very narrow screens without overflowing the page.

### Q18. What is `border-collapse: collapse;` on `table`?
**Answer:** By default, HTML tables show double borders with small gaps between cells. `border-collapse: collapse;` merges adjacent borders into a single clean line.

---

## Part 4: JavaScript Questions (`script.js`)

### Q19. What is the difference between `const` and `let` in your code?
**Answer:**
- `const menuItems` is used because the menu array reference does not get reassigned.
- `let cart = []` is used because the `cart` variable is reassigned later (for example, `cart = []` inside `clearCart()` and `placeOrder()`).

### Q20. What data structure did you use to store the menu items?
**Answer:** An **array of objects** (`menuItems`), where each object represents one food item with four properties: `id`, `name`, `price`, and `image`.

### Q21. Why did you generate the food cards in JS (`displayMenu()`) instead of writing 6 cards directly in HTML?
**Answer:** Generating cards from `menuItems` with a `for` loop avoids repeating the same HTML 6 times. If we ever want to add a 7th food item or change a price, we only edit one line in `menuItems`.

### Q22. How does `addToCart(id)` prevent duplicate rows when the same item is clicked twice?
**Answer:** Before adding a new item, `addToCart(id)` runs a `for` loop over `cart`:
- If an item with the same `id` is already in `cart`, it simply runs `cart[i].quantity++` and updates the UI.
- If it is not found, it loops `menuItems`, pushes a new object with `quantity: 1` using `cart.push(...)`, and calls `updateCart()`.

### Q23. How does `removeFromCart(id)` work?
**Answer:** It loops through `cart` to find the item matching `id` and removes it using **`cart.splice(i, 1)`** (which removes 1 element at index `i`), then calls `updateCart()` to refresh the table and total bill.

### Q24. Explain `calculateTotal()`.
**Answer:** It initializes `let total = 0;`, loops through all items in `cart`, multiplies each item's `price * quantity`, adds it to `total`, and returns `total`.

### Q25. What is the difference between `==` and `===`?
**Answer:** `==` checks only values (and converts types automatically), whereas `===` (**strict equality**) checks both **value and data type** without type conversion (e.g., `cart[i].id === id`).

### Q26. Explain the difference between `innerHTML` and `textContent`.
**Answer:**
- **`innerHTML`** parses and renders HTML tags inside a string (used in `menuGrid.innerHTML += ...` and `cartItems.innerHTML += ...` to insert `<div class="food-card">` and `<tr>` tags).
- **`textContent`** sets plain text safely without parsing HTML tags (used for `totalAmount.textContent`, `cartCount.textContent`, and `orderMsg.textContent`).

### Q27. Why does `placeOrder()` call `cart = []; updateCart();` BEFORE setting `"Order Placed Successfully!"`?
**Answer:** *(Important Logic Question!)* Inside `updateCart()`, we clear `#order-msg` so old messages disappear whenever the user edits the cart. If we showed `"Order Placed Successfully!"` first and then called `updateCart()`, `updateCart()` would immediately erase the success message! Calling `cart = []; updateCart();` first empties the cart and resets the bill to ₹0, and then setting `orderMsg` keeps `"Order Placed Successfully!"` visible on screen.

### Q28. What happens if someone clicks "Order Now" or "Clear Cart" when the cart is empty?
**Answer:**
- Clicking **Order Now** checks `if (cart.length === 0)` and displays `"Your cart is empty. Please add items before placing an order."` in the warning box (`.warning`).
- Clicking **Clear Cart** sets `cart = []` and calls `updateCart()`, so no error occurs even when empty.

---

## Part 5: Live Modification Questions (Faculty May Ask You to Edit Code)

### Q29. "Add a 7th item, e.g., Cold Coffee for ₹30."
**Answer:** Just add one new object inside `menuItems` in `script.js`:
```js
{ id: 7, name: "Cold Coffee", price: 30, image: "images/masala-chai.jpg" }
```
Because `displayMenu()` loops over `menuItems.length`, the 7th card will appear automatically!

### Q30. "How would you change the grid to show 2 cards per row on desktop?"
**Answer:** In `style.css`, inside `.menu-grid`, change `grid-template-columns: repeat(3, 1fr);` to `grid-template-columns: repeat(2, 1fr);`.

### Q31. "How would you add a 10% student discount on the total bill?"
**Answer:** Inside `calculateTotal()` in `script.js`, after the `for` loop, return `total * 0.9` (or `total - (total * 0.10)`).

### Q32. "What if the user should be able to decrease quantity by 1 instead of removing the entire item?"
**Answer:** Write a small `decreaseQty(id)` function that finds the item in `cart`: if `cart[i].quantity > 1`, do `cart[i].quantity--`; else call `removeFromCart(id)`, then call `updateCart()`.
