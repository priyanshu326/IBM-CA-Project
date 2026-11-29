# Campus Bites – College Canteen Website

**Institution:** KIET Deemed to be University  
**Tagline:** *Your Campus. Your Food. Your Choice.*

A simple, responsive college canteen menu and billing calculator website built for a first-year B.Tech CSE assignment using only **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks, libraries, backend, or database).

---

## Project Folder Structure

```text
Campus-Bites/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── hero-food.jpg
    ├── kiet-logo.webp
    ├── veg-sandwich.jpg
    ├── samosa.jpg
    ├── masala-maggi.jpg
    ├── veg-burger.jpg
    ├── masala-chai.jpg
    └── veg-pizza.jpg
```

---

## Features Implemented

1. **College Canteen Branding:**
   - Displays **Campus Bites**, **KIET Deemed to be University**, and the tagline *Your Campus. Your Food. Your Choice.* in the header, hero section, and footer.
2. **Responsive Navigation Header:**
   - Links to Home, Menu, and Cart along with a live item counter badge (`Cart (0)`).
3. **Hero Section:**
   - Displays the *"Good Food, Good Mood!"* heading, canteen introduction, **Explore Menu** scroll button, and a canteen meal photograph.
4. **Canteen Food Menu (6 Items):**
   - Rendered dynamically from a JavaScript array of objects (`menuItems`):
     - Veg Sandwich – ₹40
     - Samosa – ₹15
     - Masala Maggi – ₹40
     - Veg Burger – ₹50
     - Masala Chai – ₹10
     - Veg Pizza – ₹80
5. **Interactive Shopping Cart & Automatic Billing:**
   - Adding the same item again increases its quantity rather than creating duplicate entries.
   - Displays item name, individual price, quantity, item subtotal, and a **Remove** button for each item.
   - Automatically calculates and updates the total bill amount and cart count.
   - Shows *"Your cart is empty. Explore our menu!"* when empty.
   - **Clear Cart** button removes all items and resets the total bill to ₹0.
6. **Order Now Demonstration:**
   - Clicking **Order Now** with items in the cart clears the cart, resets the total to ₹0, and displays *"Order Placed Successfully!"* without generating fake order IDs.
   - Clicking **Order Now** when the cart is empty displays *"Your cart is empty. Please add items before placing an order."*
7. **Responsive Layout:**
   - Adapts cleanly across desktop (3-column grid), tablet (2-column grid), and mobile (1-column layout with full-width tap buttons) using CSS media queries.

---

## Technologies Used

- **HTML5** (`index.html`)
- **CSS3** (`style.css` — Flexbox, CSS Grid, Media Queries)
- **Vanilla JavaScript** (`script.js` — DOM Manipulation, Arrays/Objects, Event Listeners)

---

## How to Run the Website

1. Open the `Campus-Bites` folder in **VS Code** or **File Explorer**.
2. Double-click `index.html` to open it directly in Chrome, Edge, or any web browser (or open with **Live Server** in VS Code).
3. All food images are stored locally inside the `images/` folder, so the site works offline as well.

---

## Image Sources

- KIET Logo: [KIET Official Website Logo](https://www.kiet.edu/assets/images/logo/KIET-Logo.webp)
- Hero Food: [Unsplash Photo](https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=1000&q=80)
- Veg Sandwich: [Unsplash Photo](https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80)
- Samosa: [Wikimedia Commons – A Samosa](https://commons.wikimedia.org/wiki/Special:FilePath/A_Samosa.jpg?width=800)
- Masala Maggi: [Wikimedia Commons – Vegetable Maggi](https://commons.wikimedia.org/wiki/Special:FilePath/Vegetable_maggi_3.jpg?width=800)
- Veg Burger: [Wikimedia Commons – Veggie Burger](https://commons.wikimedia.org/wiki/Special:FilePath/Veggie-Burger.JPG?width=800)
- Masala Chai: [Wikimedia Commons – Masala Chai](https://commons.wikimedia.org/wiki/Special:FilePath/Masala_Chai.jpg?width=800)
- Veg Pizza: [Wikimedia Commons – Veg Cheese Pizza](https://commons.wikimedia.org/wiki/Special:FilePath/Veg_Cheese_Pizza.jpg?width=800)
