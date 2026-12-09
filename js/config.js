/*=========================================================
    NOVASHOP — SITE CONFIGURATION

    Business details live here, not scattered through the pages.
    The owner (or admin dashboard later) changes values in this
    one file and every page picks them up.
=========================================================*/

const SHOP_CONFIG = {

    brand: "NovaShop",

    tagline: "School & office stationery, delivered across Kenya",

    /* WhatsApp number in international format, digits only.
       Example: "254712345678".
       Leave empty until the real number is confirmed — the
       WhatsApp buttons then show a "not set up yet" message
       instead of opening a wrong chat. */
    whatsapp: "",

    /* Public phone number, e.g. "+254712345678" */
    phone: "",

    email: "orders@novashop.co.ke",

    /* Delivery */
    freeDeliveryFrom: 1000,
    deliveryFee: 100,
    deliveryNote: "Free delivery on orders over KSh 1,000. Flat KSh 100 below that.",

    /* Opening hours shown on the contact section */
    hours: "Mon – Sat, 8:00am – 6:00pm",

    /* Where the shop delivers */
    deliveryArea: "Nairobi same-day, countrywide in 2–4 days"

};

/*=========================================================
    HELPERS
=========================================================*/

function waLink(message) {

    if (!SHOP_CONFIG.whatsapp) return "";

    return "https://wa.me/" + SHOP_CONFIG.whatsapp +
        "?text=" + encodeURIComponent(message || "Hello NovaShop, I have a question about an order.");

}

function waNumberReady() {

    return Boolean(SHOP_CONFIG.whatsapp);

}

/*=========================================================
    WHATSAPP BUTTONS

    Any element with [data-wa] opens WhatsApp with the message
    in its data-wa attribute (or the default message).
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll("[data-wa]").forEach(el => {

        el.addEventListener("click", e => {

            const message = el.dataset.wa || "";

            if (!waNumberReady()) {

                e.preventDefault();

                if (typeof showToast === "function") {

                    showToast("WhatsApp is not connected yet — add the shop number in js/config.js");

                } else {

                    alert("WhatsApp is not connected yet.");

                }

                return;

            }

            if (el.tagName === "A") {

                el.href = waLink(message);

            } else {

                window.open(waLink(message), "_blank", "noopener");

            }

        });

    });

    /* Fill any element that displays the brand or contact details */
    document.querySelectorAll("[data-config]").forEach(el => {

        const value = SHOP_CONFIG[el.dataset.config];

        if (value) el.textContent = value;

    });

});

/*=========================================================
    SMALL UI HELPERS

    [data-toast] buttons explain what is not switched on yet
    instead of doing nothing.
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll("[data-toast]").forEach(el => {

        el.addEventListener("click", () => {

            if (typeof showToast === "function") {

                showToast(el.dataset.toast, "info");

            }

        });

    });

});
