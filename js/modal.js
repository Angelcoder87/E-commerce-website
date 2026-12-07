/*==========================================
    NOVASHOP QUICK VIEW MODAL
==========================================*/

let quickModal = null;

let quickQuantity = 1;

let quickProductId = null;

function buildQuickModal() {

    if (document.getElementById("productModal")) {

        quickModal = document.getElementById("productModal");
        return;

    }

    quickModal = document.createElement("div");

    quickModal.id = "productModal";

    quickModal.className = "quick-modal";

    quickModal.innerHTML = `

        <div class="quick-box">

            <button class="quick-close" id="quickClose">

                <i class="ri-close-line"></i>

            </button>

            <div class="quick-image">

                <img id="quickImage" src="" alt="">

            </div>

            <div class="quick-info">

                <span class="quick-category" id="quickCategory"></span>

                <h2 id="quickName"></h2>

                <div class="rating" id="quickRating"></div>

                <div class="quick-price">

                    <span class="current" id="quickPrice"></span>

                    <span class="old" id="quickOldPrice"></span>

                </div>

                <p id="quickDescription"></p>

                <p class="quick-stock" id="quickStock"></p>

                <div class="quick-actions">

                    <div class="quick-qty">

                        <button id="quickMinus">−</button>

                        <span id="quickQty">1</span>

                        <button id="quickPlus">+</button>

                    </div>

                    <button class="quick-add" id="quickAdd">

                        <i class="ri-shopping-cart-line"></i>
                        Add To Cart

                    </button>

                </div>

                <button class="quick-wishlist" id="quickWishlist">

                    <i class="ri-heart-3-line"></i>
                    Add To Wishlist

                </button>

                <a class="quick-link" id="quickLink" href="#">

                    View Full Details →

                </a>

            </div>

        </div>

    `;

    document.body.appendChild(quickModal);

    document.getElementById("quickClose").addEventListener("click", closeQuickView);

    document.getElementById("quickMinus").addEventListener("click", () => {

        if (quickQuantity > 1) {

            quickQuantity--;
            document.getElementById("quickQty").textContent = quickQuantity;

        }

    });

    document.getElementById("quickPlus").addEventListener("click", () => {

        quickQuantity++;
        document.getElementById("quickQty").textContent = quickQuantity;

    });

    document.getElementById("quickAdd").addEventListener("click", () => {

        for (let i = 0; i < quickQuantity; i++) {

            addToCart(quickProductId);

        }

        closeQuickView();

    });

    document.getElementById("quickWishlist").addEventListener("click", () => {

        addToWishlist(quickProductId);

    });

    quickModal.addEventListener("click", (e) => {

        if (e.target === quickModal) closeQuickView();

    });

}

function openQuickView(productId) {

    if (typeof products === "undefined") return;

    const product = products.find(item => item.id == productId);

    if (!product) return;

    buildQuickModal();

    quickProductId = product.id;

    quickQuantity = 1;

    document.getElementById("quickImage").src = product.image;
    document.getElementById("quickImage").alt = product.name;
    document.getElementById("quickCategory").textContent = product.category;
    document.getElementById("quickName").textContent = product.name;
    document.getElementById("quickRating").textContent = "★".repeat(product.rating);
    document.getElementById("quickPrice").textContent = formatPrice(product.price);
    document.getElementById("quickOldPrice").textContent = product.oldPrice ? formatPrice(product.oldPrice) : "";
    document.getElementById("quickDescription").textContent = product.description;
    document.getElementById("quickStock").textContent = product.stock > 0
        ? product.stock + " in stock"
        : "Out of stock";
    document.getElementById("quickQty").textContent = "1";
    document.getElementById("quickLink").href = "product.html?id=" + product.id;

    quickModal.classList.add("show");

    document.getElementById("overlay")?.classList.add("show");

    document.body.style.overflow = "hidden";

}

function closeQuickView() {

    if (!quickModal) return;

    quickModal.classList.remove("show");

    document.body.style.overflow = "";

    const anyOpen = document.querySelector(
        "#cartDrawer.open, #wishlistDrawer.open, #searchModal.show, #productModal.show"
    );

    if (!anyOpen) {

        document.getElementById("overlay")?.classList.remove("show");

    }

}
