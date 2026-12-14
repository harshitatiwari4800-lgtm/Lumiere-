
const products = [
    {
        id: 1,
        name: "Classic Beige Blazer",
        category: "Fashion",
        price: 2499,
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700"
    },
    {
        id: 2,
        name: "Everyday Tote Bag",
        category: "Accessories",
        price: 1899,
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700"
    },
    {
        id: 3,
        name: "Minimal Watch",
        category: "Accessories",
        price: 3299,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700"
    },
    {
        id: 4,
        name: "Essential White Shirt",
        category: "Fashion",
        price: 1499,
        tag: "TRENDING",
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700"
    },
    {
        id: 5,
        name: "Ceramic Table Vase",
        category: "Lifestyle",
        price: 999,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=700"
    },
    {
        id: 6,
        name: "Classic Sunglasses",
        category: "Accessories",
        price: 1299,
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700"
    },
    {
        id: 7,
        name: "Premium Sneakers",
        category: "Fashion",
        price: 2799,
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
    },
    {
        id: 8,
        name: "Minimal Home Decor",
        category: "Lifestyle",
        price: 1599,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=700"
    }
];

let cart = [];
let wishlist = [];
let currentFilter = "All";
let searchTerm = "";

const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

// Currency formatter
const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);

// Toast notification
let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

// Render products
function renderProducts() {
    const filteredProducts = products.filter(product => {
        const matchesCategory =
            currentFilter === "All" ||
            product.category === currentFilter;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesWishlist =
            !showWishlistOnly || wishlist.includes(product.id);

        return matchesCategory && matchesSearch && matchesWishlist;
    });

    productGrid.innerHTML = "";

    productCount.textContent =
        `${filteredProducts.length} PRODUCTS`;

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
      <p class="empty-message">
        No products found. Try another search.
      </p>
    `;
        return;
    }

    filteredProducts.forEach((product, index) => {
        const isWishlisted = wishlist.includes(product.id);

        const card = document.createElement("article");
        card.className = "product-card";
        card.style.animationDelay = `${index * 70}ms`;

        card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">

        <span class="product-tag">${product.tag}</span>

        <button
          class="wish-btn ${isWishlisted ? "active" : ""}"
          data-wish="${product.id}"
          aria-label="Toggle wishlist">
          ${isWishlisted ? "♥" : "♡"}
        </button>

        <button class="add-btn" data-add="${product.id}">
          ADD TO BAG +
        </button>
      </div>

      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <span class="product-price">${formatPrice(product.price)}</span>
      </div>
    `;

        productGrid.appendChild(card);
    });
}

let showWishlistOnly = false;

// Category filters
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        currentFilter = button.dataset.filter;
        showWishlistOnly = false;

        renderProducts();
    });
});

// Product interactions
productGrid.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    const wishButton = event.target.closest("[data-wish]");

    if (addButton) {
        addToCart(Number(addButton.dataset.add));
    }

    if (wishButton) {
        toggleWishlist(Number(wishButton.dataset.wish));
    }
});

// Search
const searchBar = document.getElementById("searchBar");
const searchInput = document.getElementById("searchInput");

document.getElementById("searchToggle").addEventListener("click", () => {
    searchBar.classList.toggle("open");

    if (searchBar.classList.contains("open")) {
        searchInput.focus();
    }
});

document.getElementById("searchClose").addEventListener("click", () => {
    searchBar.classList.remove("open");
    searchInput.value = "";
    searchTerm = "";
    renderProducts();
});

searchInput.addEventListener("input", event => {
    searchTerm = event.target.value;
    renderProducts();
});

// Wishlist
function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        showToast("Removed from wishlist");
    } else {
        wishlist.push(id);
        showToast("Added to wishlist ♥");
    }

    renderProducts();
}

document.getElementById("wishlistToggle").addEventListener("click", () => {
    showWishlistOnly = !showWishlistOnly;

    if (showWishlistOnly) {
        currentFilter = "All";

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.filter === "All");
        });

        showToast("Your wishlist");
    } else {
        showToast("Showing all products");
    }

    renderProducts();
});

// Add to cart
function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showToast(`${product.name} added to your bag`);
}

// Change quantity
function changeQuantity(id, change) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

// Remove item
function removeItem(id) {
    cart = cart.filter(product => product.id !== id);
    updateCart();
    showToast("Item removed from bag");
}

// Update cart UI
function updateCart() {
    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    cartCount.textContent = totalQuantity;
    document.getElementById("drawerCount").textContent =
        `(${totalQuantity})`;

    cartTotal.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        cartItems.innerHTML = `
      <div style="text-align:center; padding:60px 10px;">
        <div style="font-size:42px;">♡</div>
        <h3 style="font-family:var(--serif); margin:15px 0;">
          Your bag is empty
        </h3>
        <p style="font-size:12px; color:var(--muted);">
          Discover something you'll love.
        </p>
      </div>
    `;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">

      <div>
        <h4>${item.name}</h4>
        <p>${formatPrice(item.price)}</p>

        <div class="quantity">
          <button data-minus="${item.id}" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button data-plus="${item.id}" aria-label="Increase quantity">+</button>
        </div>

        <button class="remove-btn" data-remove="${item.id}">
          Remove
        </button>
      </div>

      <strong style="font-size:12px;">
        ${formatPrice(item.price * item.quantity)}
      </strong>
    </div>
  `).join("");
}

// Cart buttons
cartItems.addEventListener("click", event => {
    const plus = event.target.closest("[data-plus]");
    const minus = event.target.closest("[data-minus]");
    const remove = event.target.closest("[data-remove]");

    if (plus) changeQuantity(Number(plus.dataset.plus), 1);
    if (minus) changeQuantity(Number(minus.dataset.minus), -1);
    if (remove) removeItem(Number(remove.dataset.remove));
});

// Open and close cart
function openCart() {
    cartDrawer.classList.add("open");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    cartDrawer.classList.remove("open");
    overlay.classList.remove("open");
    document.body.style.overflow = "";
}

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.textContent =
        navLinks.classList.contains("open") ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});

// Newsletter demo
document.getElementById("newsletterForm").addEventListener("submit", event => {
    event.preventDefault();

    const email = document.getElementById("emailInput").value.trim();

    if (email) {
        showToast("Thank you for subscribing!");
        event.target.reset();
    }
});

// Checkout demo
document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Your bag is empty!");
        return;
    }

    showToast("Checkout demo. Payment is not connected yet.");
});

// Scroll reveal animation
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
});

// Initial render
renderProducts();
updateCart();
