/*==========================================
    NOVASHOP PRODUCT DETAIL PAGE
==========================================*/

let pageProduct = null;

let pageQuantity = 1;

document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);

    const id = Number(params.get("id"));

    pageProduct = (typeof products !== "undefined" ? products : []).find(p => p.id === id);

    const layout = document.getElementById("productLayout");
    const notFound = document.getElementById("productNotFound");

    if (!pageProduct) {

        layout?.remove();
        notFound?.classList.add("show");
        return;

    }

    document.title = pageProduct.name + " | Books & Pens";

    const breadcrumbName = document.getElementById("breadcrumbName");
    if (breadcrumbName) breadcrumbName.textContent = pageProduct.name;

    const breadcrumbCategory = document.getElementById("breadcrumbCategory");
    if (breadcrumbCategory) {

        breadcrumbCategory.textContent = pageProduct.category;
        breadcrumbCategory.href = "shop.html";

    }

    document.getElementById("productImage").src = pageProduct.image;
    document.getElementById("productImage").alt = pageProduct.name;
    document.getElementById("productCategory").textContent = pageProduct.category;

    const specs = document.getElementById("productSpecs");

    if (specs) {

        const bits = [];

        if (pageProduct.size) bits.push(pageProduct.size);

        if (pageProduct.pages) bits.push(pageProduct.pages + " pages");

        if (pageProduct.category) bits.push(pageProduct.category);

        specs.textContent = bits.join(" · ");

    }
    document.getElementById("productName").textContent = pageProduct.name;
    document.getElementById("productRating").textContent = "★".repeat(pageProduct.rating);
    document.getElementById("productPrice").textContent = formatPrice(pageProduct.price);
    document.getElementById("productOldPrice").textContent = pageProduct.oldPrice ? formatPrice(pageProduct.oldPrice) : "";

    const discount = Math.round((1 - pageProduct.price / pageProduct.oldPrice) * 100);
    document.getElementById("productDiscount").textContent = "-" + discount + "%";

    document.getElementById("productDescription").textContent = pageProduct.description;

    const stock = document.getElementById("productStock");
    if (pageProduct.stock > 0) {

        stock.textContent = "In stock — " + pageProduct.stock + " available";
        stock.classList.add("in-stock");

    } else {

        stock.textContent = "Out of stock";
        stock.classList.add("out-stock");

    }

    document.getElementById("productQty").textContent = pageQuantity;

    document.getElementById("qtyMinus").addEventListener("click", () => {

        if (pageQuantity > 1) {

            pageQuantity--;
            document.getElementById("productQty").textContent = pageQuantity;

        }

    });

    document.getElementById("qtyPlus").addEventListener("click", () => {

        if (pageQuantity < pageProduct.stock) {

            pageQuantity++;
            document.getElementById("productQty").textContent = pageQuantity;

        }

    });

    document.getElementById("addToCartBtn").addEventListener("click", () => {

        for (let i = 0; i < pageQuantity; i++) {

            addToCart(pageProduct.id);

        }

    });

    document.getElementById("addToWishlistBtn").addEventListener("click", () => {

        addToWishlist(pageProduct.id);

    });

    document.getElementById("buyNowBtn").addEventListener("click", () => {

        for (let i = 0; i < pageQuantity; i++) {

            addToCart(pageProduct.id);

        }

        window.location.href = "checkout.html";

    });

    renderRelated();

});

/*==========================================
    RELATED PRODUCTS
==========================================*/

function renderRelated() {

    const grid = document.getElementById("relatedGrid");

    if (!grid) return;

    const related = products.filter(p => p.id !== pageProduct.id).slice(0, 3);

    grid.innerHTML = related.map(product => `

        <article class="related-card" data-id="${product.id}">

            <a href="product.html?id=${product.id}" class="related-image">

                <img src="${product.image}" alt="${product.name}">

            </a>

            <div class="related-info">

                <span>${product.category}</span>

                <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>

                <p class="related-desc">${product.description}</p>

                <div class="rating">${"★".repeat(product.rating)}</div>

                <p class="related-price">${formatPrice(product.price)}</p>

                <button class="related-cart" data-id="${product.id}">

                    <i class="ri-shopping-cart-line"></i>
                    Add To Cart

                </button>

            </div>

        </article>

    `).join("");

    grid.querySelectorAll(".related-cart").forEach(button => {

        button.addEventListener("click", () => {

            addToCart(Number(button.dataset.id));

        });

    });

}
