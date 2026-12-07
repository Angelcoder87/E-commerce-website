/*==========================================
    NOVASHOP CHECKOUT PAGE
==========================================*/

const FREE_SHIPPING_THRESHOLD = 100;

const SHIPPING_FEE = 10;

document.addEventListener("DOMContentLoaded", () => {

    if (cart.length === 0) {

        document.getElementById("checkoutEmpty")?.classList.add("show");
        document.getElementById("checkoutLayout")?.remove();
        return;

    }

    renderOrderSummary();

    setupCardFormatting();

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

            <strong>$${(item.price * item.quantity).toFixed(2)}</strong>

        </div>

    `).join("");

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

    document.getElementById("checkoutSubtotal").textContent = "$" + subtotal.toFixed(2);
    document.getElementById("checkoutShipping").textContent = shipping === 0 ? "Free" : "$" + shipping.toFixed(2);
    document.getElementById("checkoutTotal").textContent = "$" + (subtotal + shipping).toFixed(2);

}

/*==========================================
    CARD INPUT FORMATTING
==========================================*/

function setupCardFormatting() {

    const cardNumber = document.getElementById("cardNumber");
    const cardExpiry = document.getElementById("cardExpiry");
    const cardCvv = document.getElementById("cardCvv");

    cardNumber?.addEventListener("input", () => {

        let digits = cardNumber.value.replace(/\D/g, "").slice(0, 16);

        cardNumber.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");

    });

    cardExpiry?.addEventListener("input", () => {

        let digits = cardExpiry.value.replace(/\D/g, "").slice(0, 4);

        if (digits.length >= 3) {

            digits = digits.slice(0, 2) + "/" + digits.slice(2);

        }

        cardExpiry.value = digits;

    });

    cardCvv?.addEventListener("input", () => {

        cardCvv.value = cardCvv.value.replace(/\D/g, "").slice(0, 4);

    });

}

/*==========================================
    PAYMENT METHOD TOGGLE
==========================================*/

function setupPaymentToggle() {

    document.querySelectorAll('input[name="payment"]').forEach(radio => {

        radio.addEventListener("change", () => {

            const cardFields = document.getElementById("cardFields");

            if (!cardFields) return;

            cardFields.style.display = radio.value === "card" && radio.checked ? "block" : "none";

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
        if (!/^[0-9+\s()-]{7,}$/.test(phone.value.trim())) { markError(phone, "Enter a valid phone number"); valid = false; }
        if (address.value.trim().length < 5) { markError(address, "Enter your delivery address"); valid = false; }
        if (city.value.trim().length < 2) { markError(city, "Enter your city"); valid = false; }

        if (payment === "card") {

            const cardNumber = document.getElementById("cardNumber");
            const cardExpiry = document.getElementById("cardExpiry");
            const cardCvv = document.getElementById("cardCvv");

            const digits = cardNumber.value.replace(/\s/g, "");

            if (!luhnCheck(digits)) { markError(cardNumber, "Enter a valid 16-digit card number"); valid = false; }
            if (!expiryValid(cardExpiry.value)) { markError(cardExpiry, "Enter a valid future expiry date (MM/YY)"); valid = false; }
            if (!/^\d{3,4}$/.test(cardCvv.value)) { markError(cardCvv, "Enter a valid CVV"); valid = false; }

        }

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

function luhnCheck(number) {

    if (!/^\d{16}$/.test(number)) return false;

    let sum = 0;

    let double = false;

    for (let i = number.length - 1; i >= 0; i--) {

        let digit = Number(number[i]);

        if (double) {

            digit *= 2;

            if (digit > 9) digit -= 9;

        }

        sum += digit;

        double = !double;

    }

    return sum % 10 === 0;

}

function expiryValid(value) {

    const match = value.match(/^(\d{2})\/(\d{2})$/);

    if (!match) return false;

    const month = Number(match[1]);
    const year = 2000 + Number(match[2]);

    if (month < 1 || month > 12) return false;

    const now = new Date();

    return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);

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
    document.getElementById("orderPaid").textContent = "$" + (subtotal + shipping).toFixed(2);

    window.scrollTo({ top: 0, behavior: "smooth" });

}
