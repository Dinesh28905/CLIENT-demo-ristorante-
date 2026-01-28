const vegBtn = document.getElementById("vegBtn");
const nonVegBtn = document.getElementById("nonVegBtn");

const vegPage = document.getElementById("vegPage");
const nonVegPage = document.getElementById("nonVegPage");

vegBtn.onclick = () => {
  vegPage.classList.add("active-page");
  nonVegPage.classList.remove("active-page");

  vegBtn.classList.add("active");
  nonVegBtn.classList.remove("active");
};

nonVegBtn.onclick = () => {
  nonVegPage.classList.add("active-page");
  vegPage.classList.remove("active-page");

  nonVegBtn.classList.add("active");
  vegBtn.classList.remove("active");
};
const vegItems = [
  { id:1, name:"AT spcl veg slice", price:260, img:"assets/images/veg/AT spcl veg slice.jpg", category:"veg" },
  { id:2, name:"cheesy burger", price:120, img:"assets/images/veg/cheesy burger.jpg", category:"base" },
  { id:3, name:"idli", price:50, img:"assets/images/veg/idli.jpg", category:"veg" },
  { id:4, name:"masala dosa", price:140, img:"assets/images/veg/masala dosa.jpg", category:"base" },
  { id:5, name:"veg chappati", price:155, img:"assets/images/veg/veg chappati.jpg", category:"veg" },
  { id:6, name:"veg dosa", price:80, img:"assets/images/veg/veg dosa.jpg", category:"base" },
  { id:7, name:"veg parota", price:40, img:"assets/images/veg/veg parota.jpg", category:"veg" }
];

const nonVegItems = [
  { id:8, name:"chicken burger", price:250, img:"assets/images/nonveg/chicken burger.jpg", category:"nonveg" },
  { id:9, name:"chicken idiappam", price:240, img:"assets/images/nonveg/chicken idiappam.jpg", category:"nonveg" },
  { id:10, name:"gril", price:380, img:"assets/images/nonveg/gril.jpg", category:"nonveg" },
  { id:11, name:"non veg briyani", price:400, img:"assets/images/nonveg/non veg briyani.jpg", category:"nonveg" },
  { id:12, name:"prawn", price:330, img:"assets/images/nonveg/prawn.jpg", category:"nonveg" },
  { id:13, name:"sushi", price:290, img:"assets/images/nonveg/sushi.jpg", category:"nonveg" },
  { id:14, name:"lobster", price:350, img:"assets/images/nonveg/lobster.jpg", category:"nonveg" }
];

const vegGrid = document.getElementById("vegGrid");
const nonVegGrid = document.getElementById("nonVegGrid");

let dish = {
  base: [],
  veg: [],
  nonveg: []
};

const baseList = document.getElementById("baseList");
const vegList = document.getElementById("vegList");
const nonVegList = document.getElementById("nonVegList");
const totalPriceEl = document.getElementById("totalPrice");

function addToDish(item) {
  const section = item.category === "base" ? "base" : item.category;

  let existing = dish[section].find(i => i.id === item.id);

  if (existing) {
    existing.qty++;
  } else {
    dish[section].push({ ...item, qty: 1 });
  }

  renderDish();
}

function renderDish() {
  baseList.innerHTML = renderSection(dish.base, "base");
  vegList.innerHTML = renderSection(dish.veg, "veg");
  nonVegList.innerHTML = renderSection(dish.nonveg, "nonveg");

  let total = 0;
  Object.values(dish).forEach(arr =>
    arr.forEach(i => total += i.price * i.qty)
  );
  totalPriceEl.textContent = total;
}

function renderSection(arr, type) {
  return arr.map(item => `
    <div class="studio-item">
      <span>${item.name}</span>
      <div class="qty-controls">
        <button onclick="changeQty('${type}',${item.id},-1)">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty('${type}',${item.id},1)">+</button>
      </div>
    </div>
  `).join("");
}

function changeQty(type, id, delta) {
  let list = dish[type];
  let item = list.find(i => i.id === id);

  item.qty += delta;

  if (item.qty <= 0) {
    dish[type] = list.filter(i => i.id !== id);
  }

  renderDish();
}

function createCard(item) {
  return `
    <div class="food-card">
      <div class="card-inner">
        <div class="card-face card-front">
          <img src="${item.img}" alt="${item.name}">
        </div>
        <div class="card-face card-back">
          <h3>${item.name}</h3>
          <p>₹${item.price}</p>
          <button onclick='addToDish(${JSON.stringify(item)})'>Add</button>
        </div>
      </div>
    </div>
  `;
}

vegGrid.innerHTML = vegItems.map(createCard).join("");
nonVegGrid.innerHTML = nonVegItems.map(createCard).join("");
const orderModal = document.getElementById("orderModal");
const orderStatus = document.getElementById("orderStatus");
const orderSummary = document.getElementById("orderSummary");
const closeOrderBtn = document.getElementById("closeOrderBtn");
const orderBtn = document.querySelector(".order-btn");

orderBtn.onclick = () => {
  if (
    dish.base.length === 0 &&
    dish.veg.length === 0 &&
    dish.nonveg.length === 0
  ) {
    alert("Add items to your dish first.");
    return;
  }

  openOrderModal();
};

function openOrderModal() {
  orderModal.classList.add("active");
  closeOrderBtn.style.display = "none";
  orderSummary.innerHTML = generateSummary();
  simulateOrder();
}

function generateSummary() {
  let html = "";
  Object.values(dish).forEach(section => {
    section.forEach(i => {
      html += `<p>${i.name} × ${i.qty} — ₹${i.price * i.qty}</p>`;
    });
  });
  html += `<hr><strong>Total: ₹${totalPriceEl.textContent}</strong>`;
  return html;
}

function simulateOrder() {
  const steps = [
    "Order received...",
    "Chef is preparing your dish...",
    "Cooking in progress...",
    "Almost ready...",
    "Out for delivery...",
    "Delivered successfully ✅"
  ];

  let index = 0;
  orderStatus.textContent = steps[index];

  const interval = setInterval(() => {
    index++;
    orderStatus.textContent = steps[index];

    if (index === steps.length - 1) {
      clearInterval(interval);
      closeOrderBtn.style.display = "inline-block";
      resetDish();
    }
  }, 1500);
}

closeOrderBtn.onclick = () => {
  orderModal.classList.remove("active");
};

function resetDish() {
  dish = { base: [], veg: [], nonveg: [] };
  renderDish();
}
