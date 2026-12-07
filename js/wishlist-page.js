/*==========================================
    NOVASHOP WISHLIST PAGE
==========================================*/

document.addEventListener("DOMContentLoaded", renderWishlistPage);

function renderWishlistPage() {

    const grid = document.getElementById("wishlistGrid");

    if (!grid) return;

    if (wishlist.length === 0) {

        grid.innerHTML = `

            <div class="empty-state">

                <i class="ri-heart-3-line"></i>
                <h2>Your wishlist is empty</h2>
                <p>Save products you love and find them here later.</p>
                <a class="btn primary" href="shop.html">Browse Products</a>

            </div>

        `;

        return;

    }

    grid.innerHTML = wishlist.map(item => `

        <article class="wishlist-card">

            <a href="product.html?id=${item.id}" class="wishlist-image">

                <img src="${item.image}" alt="${item.name}">

            </a>

            <div class="wishlist-card-info">

                <span>${item.category}</span>

                <h3><a href="product.html?id=${item.id}">${item.name}</a></h3>

                <div class="rating">${"★".repeat(item.rating)}</div>

                <p class="wishlist-price">${formatPrice(item.price)}</p>

                <div class="wishlist-card-actions">

                    <button class="move-cart" data-id="${item.id}">

                        <i class="ri-shopping-cart-line"></i>
                        Add To Cart

                    </button>

                    <button class="remove-wishlist" data-id="${item.id}" aria-label="Remove from wishlist">

                        <i class="ri-delete-bin-line"></i>

                    </button>

                </div>

            </div>

        </article>

    `).join("");

    grid.querySelectorAll(".move-cart").forEach(button => {

        button.addEventListener("click", () => {

            moveToCart(Number(button.dataset.id));

            renderWishlistPage();

        });

    });

    grid.querySelectorAll(".remove-wishlist").forEach(button => {

        button.addEventListener("click", () => {

            removeFromWishlist(Number(button.dataset.id));

            renderWishlistPage();

        });

    });

}
