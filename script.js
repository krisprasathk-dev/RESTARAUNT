const menuItems = [
  {
    name: "Garden Glow Bowl",
    category: "veg",
    label: "🌿 VEG",
    price: 12,
    description: "Roasted greens, creamy avocado, chickpeas & lemon tahini.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80",
    alt: "Fresh green salad bowl with vegetables"
  },
  {
    name: "Sunday Tomato Pasta",
    category: "veg",
    label: "🌿 VEG",
    price: 15,
    description: "Slow-simmered tomato sauce, basil & a little parmesan.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80",
    alt: "Pasta with tomato sauce and fresh herbs"
  },
  {
    name: "Crispy Chick'n Stack",
    category: "non-veg",
    label: "🍗 NON-VEG",
    price: 16,
    description: "Golden chicken, crunchy slaw & our happy house sauce.",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=80",
    alt: "Crispy chicken burger with fresh toppings"
  },
  {
    name: "Cosy Salmon Plate",
    category: "non-veg",
    label: "🍗 NON-VEG",
    price: 19,
    description: "Pan-seared salmon, herby rice & seasonal greens.",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=700&q=80",
    alt: "Seared salmon with vegetables"
  },
  {
    name: "Cloud Nine Pancakes",
    category: "desserts",
    label: "🍰 DESSERT",
    price: 9,
    description: "Fluffy buttermilk stacks, berries & maple drizzle.",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=80",
    alt: "A stack of pancakes with berries"
  },
  {
    name: "Little Lemon Tart",
    category: "desserts",
    label: "🍰 DESSERT",
    price: 8,
    description: "Bright lemon curd in a buttery, crumbly shell.",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=700&q=80",
    alt: "Lemon tart topped with fresh berries"
  },
  {
    name: "Rainbow Tacos",
    category: "veg",
    label: "🌿 VEG · NEW",
    price: 13,
    description: "Three colourful veggie tacos with avocado-lime crema.",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=700&q=80",
    alt: "Colourful tacos filled with fresh ingredients"
  },
  {
    name: "Berry Cheesecake",
    category: "desserts",
    label: "🍰 DESSERT · NEW",
    price: 10,
    description: "Creamy vanilla cheesecake with a bright berry swirl.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80",
    alt: "Cheesecake topped with fresh berries"
  }
];

const menuGrid = document.querySelector("#menu-grid");
const cartCount = document.querySelector(".cart-count");
const cartLink = document.querySelector(".cart-link");
let cartTotal = 0;

function renderMenu(category = "all") {
  const visibleItems = category === "all"
    ? menuItems
    : menuItems.filter((item) => item.category === category);

  menuGrid.innerHTML = visibleItems.map((item) => `
    <article class="menu-card">
      <div class="card-image-wrap">
        <img class="card-image" src="${item.image}" alt="${item.alt}" loading="lazy">
        <span class="category-tag">${item.label}</span>
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3>${item.name}</h3>
          <span class="card-price">$${item.price}</span>
        </div>
        <p class="card-description">${item.description}</p>
        <button class="add-button" type="button" data-item="${item.name}">＋ Add to cart</button>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const activeButton = document.querySelector(".filter-button.active");
    activeButton.classList.remove("active");
    activeButton.setAttribute("aria-pressed", "false");
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderMenu(button.dataset.category);
  });
});

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;

  cartTotal += 1;
  cartCount.textContent = cartTotal;
  cartLink.setAttribute("aria-label", `Shopping cart, ${cartTotal} ${cartTotal === 1 ? "item" : "items"}`);
  button.textContent = "✓ Added!";
  window.setTimeout(() => {
    button.textContent = "＋ Add to cart";
  }, 1000);
});

const orderForm = document.querySelector("#order-form");
const formFeedback = document.querySelector("#form-feedback");

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!orderForm.reportValidity()) return;

  const name = new FormData(orderForm).get("name").trim();
  formFeedback.textContent = `Thanks, ${name}! Your message is ready — we'll be in touch soon.`;
  orderForm.reset();
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

renderMenu();
