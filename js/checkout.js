/*==========================================
    NOVASHOP CHECKOUT PAGE
==========================================*/

const FREE_SHIPPING_THRESHOLD = FREE_DELIVERY_FROM;

const SHIPPING_FEE = DELIVERY_FEE;

document.addEventListener("DOMContentLoaded", () => {

    if (cart.length === 0) {

        document.getElementById("checkoutEmpty")?.classList.add("show");
        document.getElementById("checkoutLayout")?.remove();
        return;

    }

    renderOrderSummary();

    setupPaymentToggle();

    setupPlaceOrder();

});

/*==========================================
    ORDER SUMMARY
==========================================*/

function renderOrderSummary() {

    const items = document.getElementById("orderItems");

    if (!items) return;

    items.innerHTML = cart.map(item => `

        <div class="order-item">

            <img src="${item.image}" alt="${item.name}">

            <div>

                <h4>${item.name}</h4>
                <span>Qty ${item.quantity}</span>

            </div>

            <strong>${formatPrice(item.price * item.quantity)}</strong>

        </div>

    `).join("");

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

    document.getElementById("checkoutSubtotal").textContent = formatPrice(subtotal);
    document.getElementById("checkoutShipping").textContent = shipping === 0 ? "Free" : formatPrice(shipping);
    document.getElementById("checkoutTotal").textContent = formatPrice(subtotal + shipping);

}


/*==========================================
    PAYMENT METHOD TOGGLE
==========================================*/

function setupPaymentToggle() {

    document.querySelectorAll('input[name="payment"]').forEach(radio => {

        radio.addEventListener("change", () => {

            const mpesaFields = document.getElementById("mpesaFields");

            if (!mpesaFields) return;

            mpesaFields.style.display = radio.value === "mpesa" && radio.checked ? "block" : "none";

        });

    });

}

/*==========================================
    VALIDATION + PLACE ORDER
==========================================*/

function setupPlaceOrder() {

    const form = document.getElementById("checkoutForm");

    if (!form) return;

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        clearErrors();

        const name = document.getElementById("fullName");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const address = document.getElementById("address");
        const city = document.getElementById("city");
        const payment = document.querySelector('input[name="payment"]:checked')?.value;

        let valid = true;

        if (name.value.trim().length < 2) { markError(name, "Please enter your full name"); valid = false; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { markError(email, "Enter a valid email address"); valid = false; }
        if (!/^(?:\+?254|0)(7|1)\d{8}$/.test(phone.value.replace(/[\s-]/g, ""))) { markError(phone, "Enter a valid Kenyan number, e.g. 0712 345 678"); valid = false; }
        if (address.value.trim().length < 5) { markError(address, "Enter your delivery address"); valid = false; }
        if (city.value.trim().length < 2) { markError(city, "Enter your city"); valid = false; }


        if (!valid) {

            if (typeof showToast === "function") showToast("Please fix the highlighted fields", "error");

            return;

        }

        completeOrder(name.value.trim(), email.value.trim());

    });

}

function markError(field, message) {

    field.classList.add("field-error");

    const error = document.createElement("span");

    error.className = "error-text";

    error.textContent = message;

    field.parentElement.appendChild(error);

}

function clearErrors() {

    document.querySelectorAll(".field-error").forEach(el => el.classList.remove("field-error"));

    document.querySelectorAll(".error-text").forEach(el => el.remove());

}



function completeOrder(name, email) {

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

    const orderNumber = "NS-" + Date.now().toString().slice(-6);

    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    cart.length = 0;

    saveCart();

    document.getElementById("checkoutLayout").style.display = "none";

    const success = document.getElementById("orderSuccess");

    success.classList.add("show");

    document.getElementById("orderNumber").textContent = orderNumber;
    document.getElementById("orderEmail").textContent = email;
    document.getElementById("orderName").textContent = name;
    document.getElementById("orderItemsCount").textContent = itemCount + (itemCount === 1 ? " item" : " items");
    document.getElementById("orderPaid").textContent = formatPrice(subtotal + shipping);

    window.scrollTo({ top: 0, behavior: "smooth" });

}
