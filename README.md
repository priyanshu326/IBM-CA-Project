# KIET Campus Canteen Website

A clean, responsive, and interactive College Canteen Food Ordering website developed using **HTML5**, **CSS3**, and **Vanilla JavaScript** for the **Web Designing and Cloud Computing CA Project**.

---

## 🌟 Key Features

### 1. Header Section
- **Canteen Branding:** Displays the official canteen name (`KIET Campus Canteen`) with an attractive logo and tagline.
- **Cart Counter Badge:** Live badge showing the total number of items currently in the cart with a quick scroll link.

### 2. Available Food Menu (8 Items)
- Displays 8 popular college canteen items across **Snacks**, **Meals**, and **Beverages**:
  1. *Crispy Samosa (2 pcs)* — ₹30.00
  2. *South Indian Masala Dosa* — ₹80.00
  3. *Veggie Supreme Burger* — ₹60.00
  4. *Paneer Kathi Roll* — ₹90.00
  5. *Chilled Cold Coffee* — ₹50.00
  6. *Crispy French Fries* — ₹50.00
  7. *Grilled Veg Club Sandwich* — ₹55.00
  8. *Special Chole Bhature* — ₹100.00
- Each item includes high-resolution imagery, item name, 100% vegetarian indicator, brief description, price, and an **Add to Cart** button.
- Includes category filtering (All, Snacks, Meals, Beverages).
- Offline fallback image handling in case internet connectivity is unavailable during demonstration.

### 3. Interactive Cart Section
- Displays all selected items dynamically.
- Shows individual unit price, quantity increment/decrement (`+` / `−`) controls, and computed subtotal for each item.
- **Remove Item (`✕`) Button:** Allows students to delete specific items from their order.
- **Clear Cart Button:** Empties the entire cart with a single click.
- **Empty State Illustration:** Displays a clean placeholder message when no items are selected.

### 4. Automatic Bill Calculation
- Automatically updates the bill subtotal and final total whenever an item is added, quantity changed, or removed.
- Formatted in Indian Rupees (`₹`).

### 5. Order Token Generation (Demo Feature)
- Students can click **"Place Order Token"** to generate a randomized canteen collection token (e.g., `#C-384`) with a full receipt summary to present at the counter.

### 6. Attractive & Fully Responsive CSS
- **CSS Grid & Flexbox:** Desktop two-column layout with a sticky order summary sidebar, and a single-column layout on mobile devices and tablets.
- **Modern UI Elements:** Smooth hover transitions, card lift effects, and instant toast notifications.

---

## 📁 Project Structure

```text
CA Project/
├── index.html     # Semantic HTML5 layout and structure
├── style.css      # Custom modern styling, color palette, and responsive design
├── script.js      # Dynamic menu rendering, cart management, and bill calculations
└── README.md      # Project documentation and presentation guide
```

---

## 🚀 How to Run the Website

1. **Directly in any Browser:**
   - Double-click `index.html` or right-click `index.html` and choose **Open with > Chrome / Edge / Firefox**.
2. **With VS Code Live Server (Optional):**
   - Open this folder in VS Code, right-click `index.html`, and select **Open with Live Server**.

---

## 🧪 Requirement Checklist Verification

| Requirement | Implementation Detail | Status |
| :--- | :--- | :---: |
| Header with Canteen Name | Styled header with logo, title, and live cart count pill | ✅ Done |
| Display at least 5 food items with images, names, and prices | 8 items with high-res photos, veg badge, names, and prices | ✅ Done |
| "Add to Cart" button for each item | Interactive button on each card with feedback toast | ✅ Done |
| Cart section to display selected items | Dynamic order summary list with quantity controls | ✅ Done |
| Remove items from cart | Dedicated remove button (`✕`) & decrement below 1 | ✅ Done |
| Display total bill amount | Auto-calculated live total bill in `₹` | ✅ Done |
| "Clear Cart" button | Dedicated button to empty cart with reset | ✅ Done |
| Attractive & responsive CSS | Custom palette, modern typography, sticky cart, responsive media queries | ✅ Done |
| Pure HTML, CSS, JavaScript | No external frameworks, libraries, login, or real payment needed | ✅ Done |
