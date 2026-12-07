/*==========================================
    NOVASHOP CART PAGE
==========================================*/

const FREE_SHIPPING_THRESHOLD = FREE_DELIVERY_FROM;

const SHIPPING_FEE = DELIVERY_FEE;

let promoDiscount = 0;

let promoCode = "";

document.addEventListener("DOMContentLoaded", () => {

    renderCartPage();

    setupPromo();

    document.getElementById("clearCartBtn")?.addEventListener("click", () => {

        if (cart.length === 0) return;

        if (!confirm("Remove all items from your cart?")) return;

        cart.length = 0;

        saveCart();

        renderCartPage();

        if (typeof showToast === "function") showToast("Cart cleared", "info");

    });

});

function renderCartPage() {

    const container = document.getElementById("cartPageItems");
    const summary = document.getElementById("cartSummary");

    if (!container) return;

    if (cart.length === 0) {

        container.innerHTML = `

            <div class="empty-state">

                <i class="ri-shopping-bag-3-line"></i>

                <h2>Your cart is empty</h2>

                <p>Looks like you haven't added anything yet.</p>

                <a class="btn primary" href="shop.html">Start Shopping</a>

            </div>

        `;

        summary?.classList.add("hidden");

        return;

    }

    summary?.classList.remove("hidden");

    container.innerHTML = cart.map(item => `

        <div class="cart-line">

            <a href="product.html?id=${item.id}" class="cart-line-image">

                <img src="${item.image}" alt="${item.name}">

            </a>

            <div class="cart-line-info">

                <a href="product.html?id=${item.id}"><h3>${item.name}</h3></a>

                <p class="cart-line-price">${formatPrice(item.price)}</p>

            </div>

            <div class="quantity-controls cart-line-qty">

                <button onclick="changeQuantity(${item.id}, -1)">−</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">+</button>

            </div>

            <div class="cart-line-total">${formatPrice(item.price * item.quantity)}</div>

            <button class="remove-item" onclick="removeFromCart(${item.id})" aria-label="Remove">

                <i class="ri-delete-bin-line"></i>

            </button>

        </div>

    `).join("");

    renderSummary();

}

function renderSummary() {

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const discount = subtotal * promoDiscount;

    const shipping = subtotal - discount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

    const total = subtotal - discount + shipping;

    document.getElementById("summarySubtotal").textContent = formatPrice(subtotal);

    document.getElementById("summaryShipping").textContent = shipping === 0 ? "Free" : formatPrice(shipping);

    document.getElementById("summaryTotal").textContent = formatPrice(total);

    const discountRow = document.getElementById("summaryDiscountRow");

    if (discountRow) {

        discountRow.style.display = discount > 0 ? "flex" : "none";

        document.getElementById("summaryDiscount").textContent = "−" + formatPrice(discount);

    }

    const hint = document.getElementById("shippingHint");

    if (hint) {

        const remaining = FREE_SHIPPING_THRESHOLD - (subtotal - discount);

        hint.textContent = remaining > 0
            ? "Add " + formatPrice(remaining) + " more for free delivery"
            : "You've unlocked free delivery 🎉";

    }

    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    const countEl = document.getElementById("summaryCount");

    if (countEl) countEl.textContent = count + (count === 1 ? " item" : " items");

}

function setupPromo() {

    const form = document.getElementById("promoForm");

    const input = document.getElementById("promoInput");

    const message = document.getElementById("promoMessage");

    if (!form || !input) return;

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        const code = input.value.trim().toUpperCase();

        if (code === "SAVE10") {

            promoDiscount = 0.10;
            promoCode = code;

            message.textContent = "Code applied — 10% off";
            message.className = "promo-message success";

        } else if (code === "") {

            promoDiscount = 0;
            promoCode = "";
            message.textContent = "";
            message.className = "promo-message";

        } else {

            promoDiscount = 0;
            promoCode = "";
            message.textContent = "That code isn't valid. Try SAVE10.";
            message.className = "promo-message error";

        }

        renderSummary();

    });

}
