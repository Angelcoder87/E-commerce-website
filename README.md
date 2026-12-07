# NovaShop 🛍️

A modern, multi-page e-commerce storefront built with plain HTML, CSS and JavaScript — no frameworks, no build step.

**Live:** https://angelcoder87.github.io/E-commerce-website/

## Features

- **Home** — hero, category tiles, featured products, promos, testimonials and newsletter
- **Shop** — product grid with category filters, price range, rating filter, sorting, live search, pagination and load-more
- **Product pages** — full details, stock status, quantity picker, related products, Buy Now
- **Cart** — persistent cart (localStorage), quantity controls, promo codes (`SAVE10`), free shipping over $100, order summary
- **Checkout** — contact/delivery/payment form with validation (Luhn card check, expiry, CVV), cash-on-delivery option and order confirmation
- **Wishlist** — save products, move them to the cart
- **Extras** — dark mode (persisted), quick-view modal, toast notifications, search modal (`Ctrl/⌘ + K`), cart & wishlist drawers, back-to-top, scroll animations

> This is a demo storefront: no payment is processed and no data leaves your browser.

## Structure

```
index.html        Home
shop.html         Product listing
product.html      Product detail (?id=N)
cart.html         Cart
checkout.html     Checkout
wishlist.html     Wishlist
css/              style.css, style-extension.css, shop.css, pages.css
js/               products.js, app.js, cart.js, wishlist.js, shop.js,
                  product-page.js, cart-page.js, checkout.js,
                  wishlist-page.js, toast.js, modal.js
data/products.json  Product catalog (mirror of js/products.js)
images/           Product and marketing imagery
```

## Run locally

Any static server works:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

Hosted on GitHub Pages from the `main` branch. Push to `main` and the site updates.
