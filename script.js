const foods = [
  { id: 1, name: "Burger", price: 120 },
  { id: 2, name: "Pizza", price: 250 },
  { id: 3, name: "Biryani", price: 180 },
  { id: 4, name: "Pasta", price: 160 },
  { id: 5, name: "Fries", price: 80 },
];

let cart = [];
let order = null;

/* NAVIGATION */
function show(page) {
  document.querySelectorAll("section").forEach(s => s.classList.add("hidden"));
  document.getElementById(page).classList.remove("hidden");
}

function goHome() { show("homePage"); }
function goCart() { show("cartPage"); }
function goTrack() { show("trackPage"); }

/* LOAD MENU */
const menu = document.getElementById("menu");

foods.forEach(food => {
  const div = document.createElement("div");
  div.className = "card";

  div.innerHTML = `
    <h3>${food.name}</h3>
    <p>₹${food.price}</p>
    <button onclick="add(${food.id})">Add</button>
  `;

  menu.appendChild(div);
});

/* CART */
function add(id) {
  const item = foods.find(f => f.id === id);
  cart.push(item);
  updateCart();
}

function updateCart() {
  const box = document.getElementById("cartItems");
  const total = document.getElementById("total");

  box.innerHTML = "";
  let sum = 0;

  cart.forEach((c, i) => {
    sum += c.price;
    box.innerHTML += `<p>${c.name} - ₹${c.price}</p>`;
  });

  total.innerText = sum;
}

/* ORDER SYSTEM */
function placeOrder() {
  if (cart.length === 0) return alert("Cart empty!");

  const orderId = "ORD" + Math.floor(Math.random() * 99999);

  order = {
    id: orderId,
    items: cart,
    status: 0
  };

  localStorage.setItem("order", JSON.stringify(order));

  cart = [];
  updateCart();
  goTrack();
  startTracking();
}

/* REAL-TIME SIMULATION */
function startTracking() {
  const steps = [
    "Order Placed",
    "Restaurant Confirmed",
    "Cooking Food",
    "Out for Delivery",
    "Delivered"
  ];

  const box = document.getElementById("orderBox");
  let i = 0;

  const interval = setInterval(() => {
    let saved = JSON.parse(localStorage.getItem("order"));

    box.innerHTML = `
      <h3>Order ID: ${saved.id}</h3>
    `;

    steps.forEach((s, index) => {
      box.innerHTML += `
        <div class="step ${index <= i ? "active" : ""}">
          ${s}
        </div>
      `;
    });

    i++;

    if (i === steps.length) {
      clearInterval(interval);
    }
  }, 2000);
}

/* AUTO LOAD ORDER IF EXISTS */
window.onload = () => {
  const saved = localStorage.getItem("order");
  if (saved) {
    order = JSON.parse(saved);
  }
};