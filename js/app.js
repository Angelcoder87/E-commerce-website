/*=========================================================
    NOVASHOP — Main Application Script
    Shared across every page.
=========================================================*/

const body = document.body;

const navbar = document.querySelector(".navbar");
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

const overlay = document.getElementById("overlay");
const loader = document.getElementById("loader");
const backToTop = document.getElementById("backToTop");

const searchModal = document.getElementById("searchModal");
const cartDrawer = document.getElementById("cartDrawer");
const wishlistDrawer = document.getElementById("wishlistDrawer");

/*=========================================================
    INITIALIZATION
=========================================================*/

document.addEventListener("DOMContentLoaded", initializeApp);

function initializeApp() {

    setupNavigation();
    setupStickyNavbar();
    setupLoader();
    setupBackToTop();
    setupTheme();
    setupDrawers();
    setupNewsletter();
    setupSearch();
    setupKeyboard();
    setupProductCards();
    setupCheckoutButton();
    setupAnimations();

}

/*=========================================================
    HELPERS
=========================================================*/

function openDrawer(drawer) {

    if (!drawer) return;

    drawer.classList.add("open");

    overlay?.classList.add("show");

}

function closeDrawer(drawer) {

    if (!drawer) return;

    drawer.classList.remove("open");

}

function openModal(modal) {

    if (!modal) return;

    modal.classList.add("show");

    overlay?.classList.add("show");

}

function closeModal(modal) {

    if (!modal) return;

    modal.classList.remove("show");

}

function closeEverything() {

    closeDrawer(cartDrawer);
    closeDrawer(wishlistDrawer);

    closeModal(searchModal);

    if (typeof closeQuickView === "function") {

        closeQuickView();

    } else {

        document.getElementById("productModal")?.classList.remove("show");

    }

    overlay?.classList.remove("show");

    document.body.style.overflow = "";

}

/*=========================================================
    NAVIGATION
=========================================================*/

function setupNavigation() {

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

        });

    }

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks?.classList.remove("active");

        });

    });

}

function setupStickyNavbar() {

    if (!navbar) return;

    window.addEventListener("scroll", () => {

        navbar.classList.toggle("sticky", window.scrollY > 80);

    });

}

/*=========================================================
    LOADER
=========================================================*/

function setupLoader() {

    if (!loader) return;

    window.addEventListener("load", () => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

        setTimeout(() => loader.remove(), 500);

    });

}

/*=========================================================
    BACK TO TOP
=========================================================*/

function setupBackToTop() {

    if (!backToTop) return;

    window.addEventListener("scroll", () => {

        backToTop.classList.toggle("show", window.scrollY > 500);

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({ top: 0, behavior: "smooth" });

    });

}

/*=========================================================
    DARK MODE
=========================================================*/

function setupTheme() {

    const button = document.getElementById("themeToggle");

    if (localStorage.getItem("theme") === "dark") {

        body.classList.add("dark");

    }

    if (!button) return;

    button.addEventListener("click", () => {

        body.classList.toggle("dark");

        const isDark = body.classList.contains("dark");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        const icon = button.querySelector("i");

        if (icon) {

            icon.className = isDark ? "ri-sun-line" : "ri-moon-line";

        }

    });

    const icon = button.querySelector("i");

    if (icon && body.classList.contains("dark")) {

        icon.className = "ri-sun-line";

    }

}

/*=========================================================
    DRAWERS
=========================================================*/

function setupDrawers() {

    const cartBtn = document.getElementById("cartBtn");
    const closeCart = document.getElementById("closeCart");
    const wishlistBtn = document.getElementById("wishlistBtn");
    const closeWishlist = document.getElementById("closeWishlist");
    const continueShopping = document.querySelector(".continue-shopping");

    cartBtn?.addEventListener("click", () => {

        if (typeof renderCart === "function") renderCart();

        openDrawer(cartDrawer);

    });

    closeCart?.addEventListener("click", () => {

        closeDrawer(cartDrawer);
        overlay?.classList.remove("show");

    });

    wishlistBtn?.addEventListener("click", () => {

        if (typeof renderWishlist === "function") renderWishlist();

        openDrawer(wishlistDrawer);

    });

    closeWishlist?.addEventListener("click", () => {

        closeDrawer(wishlistDrawer);
        overlay?.classList.remove("show");

    });

    continueShopping?.addEventListener("click", () => {

        closeDrawer(cartDrawer);
        overlay?.classList.remove("show");

    });

}

/*=========================================================
    SEARCH
=========================================================*/

function setupSearch() {

    const searchBtn = document.getElementById("searchBtn");
    const closeBtn = document.getElementById("closeSearch");
    const input = document.getElementById("searchInput");

    if (!searchBtn || !input) return;

    searchBtn.addEventListener("click", () => {

        openModal(searchModal);

        input.focus();

        renderSearchResults(typeof products !== "undefined" ? products : []);

    });

    closeBtn?.addEventListener("click", () => {

        closeModal(searchModal);

        overlay?.classList.remove("show");

    });

    input.addEventListener("input", () => {

        if (typeof products === "undefined") return;

        const query = input.value.trim().toLowerCase();

        const filtered = query === ""
            ? products
            : products.filter(product =>
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query)
            );

        renderSearchResults(filtered);

    });

}

function renderSearchResults(items) {

    const results = document.getElementById("searchResults");

    if (!results) return;

    if (!items || items.length === 0) {

        results.innerHTML = `

            <div class="search-empty">

                <i class="ri-search-eye-line"></i>

                <h3>No Products Found</h3>

                <p>Try another keyword.</p>

            </div>

        `;

        return;

    }

    results.innerHTML = items.map(product => `

        <div class="search-item" data-id="${product.id}">

            <img src="${product.image}" alt="${product.name}">

            <div class="search-info">

                <span class="search-category">${product.category}</span>

                <h4>${product.name}</h4>

                <div class="rating">${"★".repeat(product.rating || 5)}</div>

                <div class="search-price">${formatPrice(product.price)}</div>

            </div>

            <div class="search-actions">

                <button class="search-cart" data-id="${product.id}">

                    <i class="ri-shopping-cart-line"></i>

                </button>

                <button class="search-heart" data-id="${product.id}">

                    <i class="ri-heart-3-line"></i>

                </button>

            </div>

        </div>

    `).join("");

    attachSearchEvents();

}

function attachSearchEvents() {

    document.querySelectorAll(".search-cart").forEach(button => {

        button.addEventListener("click", (e) => {

            e.stopPropagation();

            addToCart(Number(button.dataset.id));

        });

    });

    document.querySelectorAll(".search-heart").forEach(button => {

        button.addEventListener("click", (e) => {

            e.stopPropagation();

            addToWishlist(Number(button.dataset.id));

        });

    });

    document.querySelectorAll(".search-item").forEach(item => {

        item.addEventListener("click", () => {

            closeModal(searchModal);

            if (typeof openQuickView === "function") {

                openQuickView(Number(item.dataset.id));

            }

        });

    });

}

/*=========================================================
    KEYBOARD
=========================================================*/

function setupKeyboard() {

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {

            closeEverything();

        }

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {

            e.preventDefault();

            openModal(searchModal);

            document.getElementById("searchInput")?.focus();

        }

    });

    overlay?.addEventListener("click", closeEverything);

}

/*=========================================================
    PRODUCT CARDS (delegated, works with static + rendered)
=========================================================*/

function setupProductCards() {

    document.addEventListener("click", (e) => {

        const cartBtn = e.target.closest(".add-cart, .shop-cart");

        if (cartBtn) {

            e.preventDefault();

            const id = cartBtn.dataset.id || cartBtn.closest("[data-id]")?.dataset.id;

            if (id) addToCart(Number(id));

            return;

        }

        const wishBtn = e.target.closest(".add-wishlist, .wishlist-btn");

        if (wishBtn) {

            e.preventDefault();

            const id = wishBtn.dataset.id || wishBtn.closest("[data-id]")?.dataset.id;

            if (id) addToWishlist(Number(id));

            return;

        }

        const quickBtn = e.target.closest(".quick-view, .quick-btn");

        if (quickBtn) {

            e.preventDefault();

            const id = quickBtn.dataset.id || quickBtn.closest("[data-id]")?.dataset.id;

            if (id && typeof openQuickView === "function") openQuickView(Number(id));

            return;

        }

        const card = e.target.closest(".product-card, .shop-product");

        if (card && e.target.tagName === "IMG" && card.dataset.id) {

            window.location.href = "product.html?id=" + card.dataset.id;

        }

    });

}

/*=========================================================
    NEWSLETTER
=========================================================*/

function setupNewsletter() {

    const form = document.getElementById("newsletterForm");

    if (!form) return;

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        const input = document.getElementById("newsletterEmail");

        const email = (input?.value || "").trim();

        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

        if (!valid) {

            if (typeof showToast === "function") {

                showToast("Please enter a valid email address.", "error");

            }

            input?.focus();

            return;

        }

        if (typeof showToast === "function") {

            showToast("Subscribed — welcome to Books & Pens!", "success");

        }

        form.reset();

    });

}

/*=========================================================
    CHECKOUT BUTTON IN DRAWER
=========================================================*/

function setupCheckoutButton() {

    document.querySelectorAll(".checkout-btn").forEach(button => {

        button.addEventListener("click", () => {

            if (typeof cart !== "undefined" && cart.length === 0) {

                closeDrawer(cartDrawer);
                overlay?.classList.remove("show");

                if (typeof showToast === "function") {

                    showToast("Your cart is empty — add something first.", "error");

                }

                return;

            }

            window.location.href = "checkout.html";

        });

    });

}

/*=========================================================
    SCROLL ANIMATIONS
=========================================================*/

function setupAnimations() {

    const fadeElements = document.querySelectorAll(".fade-up");

    if (!fadeElements.length) return;

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, { threshold: 0.15 });

    fadeElements.forEach(element => observer.observe(element));

}
