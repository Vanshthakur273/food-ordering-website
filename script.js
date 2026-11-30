// ===== 1. DATA: all food items in an array of objects =====
const foodItems = [
  { id: 1,  name: "Margherita Pizza", price: 199, emoji: "🍕", category: "Pizza" },
  { id: 2,  name: "Paneer Pizza",     price: 249, emoji: "🍕", category: "Pizza" },
  { id: 3,  name: "Veg Burger",       price: 99,  emoji: "🍔", category: "Burger" },
  { id: 4,  name: "Cheese Burger",    price: 129, emoji: "🍔", category: "Burger" },
  { id: 5,  name: "Butter Paneer",    price: 220, emoji: "🍛", category: "Indian" },
  { id: 6,  name: "Chole Bhature",    price: 120, emoji: "🥘", category: "Indian" },
  { id: 7,  name: "Masala Dosa",      price: 110, emoji: "🌯", category: "Indian" },
  { id: 8,  name: "French Fries",     price: 79,  emoji: "🍟", category: "Snacks" },
  { id: 9,  name: "Veg Momos",        price: 89,  emoji: "🥟", category: "Snacks" },
  { id: 10, name: "Sandwich",         price: 69,  emoji: "🥪", category: "Snacks" },
  { id: 11, name: "Cold Coffee",      price: 90,  emoji: "🥤", category: "Drinks" },
  { id: 12, name: "Fresh Lime Soda",  price: 49,  emoji: "🍹", category: "Drinks" }
];

// The cart is empty at the start
let cart = [];


// ===== 2. FUNCTION TO SHOW THE MENU =====
function showFood(category) {
  const foodList = document.getElementById("foodList");
  foodList.innerHTML = "";   // remove the old cards first

  // Highlight the selected category button
  const buttons = document.getElementsByClassName("filter-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
    if (buttons[i].innerText === category) {
      buttons[i].classList.add("active");
    }
  }

  // Create one card for each food item
  for (let i = 0; i < foodItems.length; i++) {
    const item = foodItems[i];

    if (category === "All" || item.category === category) {
      foodList.innerHTML += `
        <div class="food-card">
          <div class="food-emoji">${item.emoji}</div>
          <h3>${item.name}</h3>
          <span class="category-tag">${item.category}</span>
          <p class="price">₹${item.price}</p>
          <button class="add-btn" onclick="addToCart(${item.id})">Add to Cart</button>
        </div>
      `;
    }
  }
}


// ===== 3. CART FUNCTIONS =====

// Add an item to the cart
function addToCart(id) {
  // Check if the item is already in the cart
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty = cart[i].qty + 1;   // already there, so increase quantity
      showCart();
      return;
    }
  }

  // If not in the cart, add it as a new item
  for (let i = 0; i < foodItems.length; i++) {
    if (foodItems[i].id === id) {
      cart.push({
        id: foodItems[i].id,
        name: foodItems[i].name,
        price: foodItems[i].price,
        emoji: foodItems[i].emoji,
        qty: 1
      });
    }
  }
  showCart();
}

// Increase quantity
function increaseQty(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty = cart[i].qty + 1;
    }
  }
  showCart();
}

// Decrease quantity (remove the item if quantity becomes 0)
function decreaseQty(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty = cart[i].qty - 1;
      if (cart[i].qty === 0) {
        removeItem(id);
        return;
      }
    }
  }
  showCart();
}

// Remove an item from the cart
function removeItem(id) {
  const newCart = [];
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id !== id) {
      newCart.push(cart[i]);
    }
  }
  cart = newCart;
  showCart();
}

// Empty the whole cart
function clearCart() {
  cart = [];
  document.getElementById("message").innerText = "";
  showCart();
}


// ===== 4. SHOW THE CART ON SCREEN + CALCULATE THE TOTAL =====
function showCart() {
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";

  let subtotal = 0;
  let totalItems = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty 😕<br>Add something tasty!</p>';
  }

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const itemTotal = item.price * item.qty;
    subtotal = subtotal + itemTotal;
    totalItems = totalItems + item.qty;

    cartItems.innerHTML += `
      <div class="cart-item">
        <span class="cart-emoji">${item.emoji}</span>
        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>₹${item.price} x ${item.qty} = ₹${itemTotal}</p>
        </div>
        <div class="qty-box">
          <button class="qty-btn" onclick="decreaseQty(${item.id})">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="increaseQty(${item.id})">+</button>
        </div>
        <button class="remove-btn" onclick="removeItem(${item.id})">🗑️</button>
      </div>
    `;
  }

  // Calculate the bill
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  document.getElementById("subtotal").innerText = "₹" + subtotal;
  document.getElementById("gst").innerText = "₹" + gst;
  document.getElementById("total").innerText = "₹" + total;
  document.getElementById("cartCount").innerText = totalItems;
}


// ===== 5. PLACE THE ORDER =====
function placeOrder() {
  const name = document.getElementById("customerName").value.trim();
  const message = document.getElementById("message");

  // Validation: check the cart and the name
  if (cart.length === 0) {
    message.innerText = "Please add some food to your cart first!";
    return;
  }
  if (name === "") {
    message.innerText = "Please enter your name.";
    return;
  }
  message.innerText = "";

  // Build the order summary
  const orderSummary = document.getElementById("orderSummary");
  orderSummary.innerHTML = "";
  let subtotal = 0;

  for (let i = 0; i < cart.length; i++) {
    const itemTotal = cart[i].price * cart[i].qty;
    subtotal = subtotal + itemTotal;
    orderSummary.innerHTML += `
      <div class="order-row">
        <span>${cart[i].emoji} ${cart[i].name} x ${cart[i].qty}</span>
        <span>₹${itemTotal}</span>
      </div>
    `;
  }

  const total = subtotal + Math.round(subtotal * 0.05);

  document.getElementById("thankYou").innerText = "Thank you, " + name + "! Your order is confirmed.";
  document.getElementById("orderTotal").innerText = "₹" + total;

  // Show the popup
  document.getElementById("orderBox").classList.remove("hidden");
}

// Close the popup and reset the cart
function closeOrder() {
  document.getElementById("orderBox").classList.add("hidden");
  document.getElementById("customerName").value = "";
  clearCart();
}


// ===== 6. RUN THESE WHEN THE PAGE OPENS =====
showFood("All");
showCart();
