/*==========================================
    NOVASHOP SHOP PAGE
==========================================*/

let currentPage = 1;

let perPage = 8;

let sortMode = "default";

const filters = {

    categories: new Set(),
    maxPrice: 1000,
    minRating: 0,
    query: ""

};

document.addEventListener("DOMContentLoaded", initializeShop);

/* Category coming from a link, e.g. shop.html?category=Stationery */
function categoryFromURL() {

    const param = new URLSearchParams(location.search).get("category");

    if (!param) return null;

    const alias = {
        "Stationery": ["Pens & Pencils", "Erasers & Rulers", "Geometry Sets"]
    };

    return alias[param] || [param];

}

function initializeShop() {

    if (typeof products === "undefined") return;

    buildCategoryFilters();

    applyCategoryFromURL();

    setupFilterEvents();

    setupSorting();

    setupShopSearch();

    setupLoadMore();

    renderShop();

}

/*==========================================
    CATEGORY FILTERS (built from products)
==========================================*/

function applyCategoryFromURL() {

    const targets = categoryFromURL();

    if (!targets) return;

    targets.forEach(category => {

        const box = document.querySelector('#categoryFilters input[value="' + category + '"]');

        if (box) {

            box.checked = true;

            filters.categories.add(category);

        }

    });

}

function buildCategoryFilters() {

    const container = document.getElementById("categoryFilters");

    if (!container) return;

    const categories = [...new Set(products.map(p => p.category))].sort();

    container.innerHTML = categories.map(category => `

        <label>

            <input type="checkbox" value="${category}">

            ${category}

        </label>

    `).join("");

}

/*==========================================
    FILTER EVENTS
==========================================*/

function setupFilterEvents() {

    document.querySelectorAll("#categoryFilters input").forEach(checkbox => {

        checkbox.addEventListener("change", () => {

            if (checkbox.checked) {

                filters.categories.add(checkbox.value);

            } else {

                filters.categories.delete(checkbox.value);

            }

            currentPage = 1;

            renderShop();

        });

    });

    const priceRange = document.getElementById("priceRange");
    const priceValue = document.getElementById("priceValue");

    priceRange?.addEventListener("input", () => {

        filters.maxPrice = Number(priceRange.value);

        if (priceValue) priceValue.textContent = formatPrice(priceRange.value);

        currentPage = 1;

        renderShop();

    });

    document.querySelectorAll('input[name="rating"]').forEach(radio => {

        radio.addEventListener("change", () => {

            filters.minRating = Number(radio.value);

            currentPage = 1;

            renderShop();

        });

    });

}

/*==========================================
    SORTING
==========================================*/

function setupSorting() {

    document.getElementById("sortProducts")?.addEventListener("change", (e) => {

        sortMode = e.target.value;

        currentPage = 1;

        renderShop();

    });

}

/*==========================================
    SEARCH
==========================================*/

function setupShopSearch() {

    document.getElementById("shopSearch")?.addEventListener("input", (e) => {

        filters.query = e.target.value.trim().toLowerCase();

        currentPage = 1;

        renderShop();

    });

}

/*==========================================
    LOAD MORE
==========================================*/

function setupLoadMore() {

    document.querySelector(".load-more button")?.addEventListener("click", () => {

        perPage += 4;

        renderShop();

    });

}

/*==========================================
    APPLY FILTERS + SORT
==========================================*/

function getFilteredProducts() {

    let list = products.filter(product => {

        if (filters.categories.size && !filters.categories.has(product.category)) return false;

        if (product.price > filters.maxPrice) return false;

        if (filters.minRating && product.rating < filters.minRating) return false;

        if (filters.query) {

            const haystack = (product.name + " " + product.category).toLowerCase();

            if (!haystack.includes(filters.query)) return false;

        }

        return true;

    });

    switch (sortMode) {

        case "low":
            list = [...list].sort((a, b) => a.price - b.price);
            break;

        case "high":
            list = [...list].sort((a, b) => b.price - a.price);
            break;

        case "name":
            list = [...list].sort((a, b) => a.name.localeCompare(b.name));
            break;

    }

    return list;

}

/*==========================================
    RENDER
==========================================*/

function renderShop() {

    const grid = document.querySelector(".shop-grid");

    if (!grid) return;

    const list = getFilteredProducts();

    const totalPages = Math.max(1, Math.ceil(list.length / perPage));

    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * perPage;

    const pageProducts = list.slice(start, start + perPage);

    if (pageProducts.length === 0) {

        grid.innerHTML = `

        <div class="empty-products">

            <i class="ri-shopping-bag-line"></i>
            <h2>No Products Found</h2>
            <p>Try changing your search or filters.</p>

        </div>

        `;

    } else {

        grid.innerHTML = pageProducts.map(product => `

        <article class="shop-product" data-id="${product.id}">

            <div class="shop-product-image">

                <span class="shop-badge">${product.badge}</span>

                <img src="${product.image}" alt="${product.name}">

                <div class="shop-actions">

                    <button class="shop-cart" data-id="${product.id}" aria-label="Add ${product.name} to cart">

                        <i class="ri-shopping-cart-line"></i>

                    </button>

                    <button class="wishlist-btn" data-id="${product.id}" aria-label="Save ${product.name} to wishlist">

                        <i class="ri-heart-3-line"></i>

                    </button>

                    <button class="quick-btn" data-id="${product.id}">

                        <i class="ri-eye-line"></i>

                    </button>

                </div>

            </div>

            <div class="shop-info">

                <span class="shop-category">${product.category}</span>

                <h3>${product.name}</h3>

                <p class="shop-desc">${product.description}</p>

                <div class="shop-rating">${"★".repeat(product.rating)}</div>

                <div class="shop-price">

                    <span class="current">${formatPrice(product.price)}</span>
                    <span class="old">${product.oldPrice ? formatPrice(product.oldPrice) : ""}</span>

                </div>

                <button class="shop-cart" data-id="${product.id}">

                    <i class="ri-shopping-cart-line"></i>
                    Add To Cart

                </button>

            </div>

        </article>

        `).join("");

    }

    renderPagination(totalPages);

    renderActiveFilters();

    const loadMore = document.querySelector(".load-more");

    if (loadMore) {

        loadMore.style.display = perPage >= list.length ? "none" : "block";

    }

}

/*==========================================
    PAGINATION
==========================================*/

function renderPagination(totalPages) {

    const pagination = document.querySelector(".pagination");

    if (!pagination) return;

    if (totalPages <= 1) {

        pagination.innerHTML = "";
        pagination.style.display = "none";
        return;

    }

    pagination.style.display = "flex";

    let html = `

        <button data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>

            <i class="ri-arrow-left-s-line"></i>

        </button>

    `;

    for (let page = 1; page <= totalPages; page++) {

        html += `<button data-page="${page}" class="${page === currentPage ? "active" : ""}">${page}</button>`;

    }

    html += `

        <button data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>

            <i class="ri-arrow-right-s-line"></i>

        </button>

    `;

    pagination.innerHTML = html;

    pagination.querySelectorAll("button[data-page]").forEach(button => {

        button.addEventListener("click", () => {

            const page = Number(button.dataset.page);

            if (page < 1 || page > totalPages) return;

            currentPage = page;

            renderShop();

            document.querySelector(".shop-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });

        });

    });

}

/*==========================================
    ACTIVE FILTER CHIPS
==========================================*/

function renderActiveFilters() {

    const container = document.querySelector(".active-filters");

    if (!container) return;

    const chips = [];

    filters.categories.forEach(category => {

        chips.push({ label: category, clear: () => { filters.categories.delete(category); } });

    });

    if (filters.maxPrice < 1000) {

        chips.push({ label: "Under " + formatPrice(filters.maxPrice), clear: () => { filters.maxPrice = 1000; } });

    }

    if (filters.minRating) {

        chips.push({ label: filters.minRating + "★ & up", clear: () => { filters.minRating = 0; } });

    }

    if (filters.query) {

        chips.push({ label: "\u201C" + filters.query + "\u201D", clear: () => { filters.query = ""; } });

    }

    container.innerHTML = chips.map((chip, index) => `

        <button class="filter-chip" data-index="${index}">

            ${chip.label}
            <i class="ri-close-line"></i>

        </button>

    `).join("");

    container.querySelectorAll(".filter-chip").forEach((button, index) => {

        button.addEventListener("click", () => {

            chips[index].clear();

            syncFilterInputs();

            currentPage = 1;

            renderShop();

        });

    });

}

function syncFilterInputs() {

    document.querySelectorAll("#categoryFilters input").forEach(checkbox => {

        checkbox.checked = filters.categories.has(checkbox.value);

    });

    const priceRange = document.getElementById("priceRange");
    const priceValue = document.getElementById("priceValue");

    if (priceRange) priceRange.value = filters.maxPrice;

    if (priceValue) priceValue.textContent = formatPrice(filters.maxPrice);

    document.querySelectorAll('input[name="rating"]').forEach(radio => {

        radio.checked = Number(radio.value) === filters.minRating;

    });

    const search = document.getElementById("shopSearch");

    if (search) search.value = filters.query;

}
