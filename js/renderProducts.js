/*=========================================
    RENDER PRODUCT GRIDS

    Every .product-grid on a page is filled from the
    catalogue. A grid can narrow the list with:

      data-limit="4"            how many cards
      data-category="Exercise Books"
                                one category, or several separated by |
      data-sort="popular"       popular | price-asc | price-desc | name
      data-ids="3,4,9"          only these products

    Leave all attributes off and the grid shows the
    whole catalogue.
=========================================*/

function novaProductPool(grid){

    let pool = products.slice();

    const ids = grid.dataset.ids;

    const categories = grid.dataset.category;

    if(ids){

        const wanted = ids.split(",").map(v => Number(v.trim()));

        pool = pool.filter(p => wanted.includes(p.id));

    }

    if(categories){

        const wanted = categories.split("|").map(c => c.trim().toLowerCase());

        pool = pool.filter(p => wanted.includes(String(p.category).toLowerCase()));

    }

    const sort = grid.dataset.sort;

    if(sort === "price-asc"){

        pool.sort((a,b) => a.price - b.price);

    }

    else if(sort === "price-desc"){

        pool.sort((a,b) => b.price - a.price);

    }

    else if(sort === "name"){

        pool.sort((a,b) => a.name.localeCompare(b.name));

    }

    else if(sort === "popular"){

        pool.sort((a,b) => {

            const score = p => (p.rating || 0) * 100 +
                (p.badge === "Best Seller" ? 50 : 0) +
                (p.stock || 0) / 100;

            return score(b) - score(a);

        });

    }

    return pool;

}

function novaProductCard(product){

    return `

        <article
            class="product-card fade-up"
            data-id="${product.id}">

            ${product.badge ? `<div class="badge">${product.badge}</div>` : ""}

            <div class="overlay"></div>

            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy">

            <div class="product-info">

                <span class="product-category">

                    ${product.category}

                </span>

                <h3>

                    ${product.name}

                </h3>

                <p class="product-desc">${product.description}</p>

                <div class="rating">

                    ${"★".repeat(product.rating || 0)}

                </div>

                <p class="price">

                    ${formatPrice(product.price)}

                </p>

                <div class="product-buttons">

                    <button class="add-cart">

                        <i class="ri-shopping-cart-line"></i>

                        Add To Cart

                    </button>

                    <button class="quick-view" aria-label="Quick view">

                        <i class="ri-eye-line"></i>

                    </button>

                    <button class="add-wishlist" aria-label="Save to wishlist">

                        <i class="ri-heart-3-line"></i>

                    </button>

                </div>

            </div>

        </article>

    `;

}

function renderProducts(){

    const grids = document.querySelectorAll(".product-grid");

    if(!grids.length) return;

    grids.forEach(grid => {

        const pool = novaProductPool(grid);

        const limit = Number(grid.dataset.limit || pool.length);

        const items = pool.slice(0, limit);

        if(!items.length){

            grid.innerHTML = `

                <p class="grid-empty">

                    No products in this section yet — new stock is being added.

                </p>

            `;

            return;

        }

        grid.innerHTML = items.map(novaProductCard).join("");

    });

}

document.addEventListener("DOMContentLoaded", renderProducts);
