# Exercise Books & Stationery — Online Store

A static, multi-page store for selling exercise books and stationery online in Kenya.
Plain HTML, CSS and JavaScript — no framework, no build step. Deployable on GitHub Pages.

**Live:** https://angelcoder87.github.io/E-commerce-website/

## What it sells

Exercise books (already covered in brown paper) and stationery:

| # | Product | Size | Pages | Price (KSh) |
|---|---------|------|-------|-------------|
| 1 | A4 Exercise Book — 120 Pages | A4 | 120 | 120 |
| 2 | A4 Exercise Book — 90 Pages | A4 | 90 | 95 |
| 3 | A5 Exercise Book — 120 Pages | A5 | 120 | 85 |
| 4 | A5 Exercise Book — 90 Pages | A5 | 90 | 70 |
| 5 | A4 Exercise Book — 200 Pages | A4 | 200 | 180 |
| 6 | Exercise Book Bundle — 5 × A5 120 Pages | A5 | 120 | 380 |
| 7 | Ballpoint Pens — Pack of 5 | — | — | 60 |
| 8 | HB Pencils — Pack of 12 | — | — | 120 |
| 9 | Erasers — Pack of 3 | — | — | 50 |
| 10 | Ruler — 30cm Clear | — | — | 30 |
| 11 | Geometry Set — Complete Kit | — | — | 250 |

Free delivery from KSh 1,000; flat KSh 100 below that.

## Pages

- `index.html` — hero, categories, featured products, bundle promo, how ordering works, restock newsletter
- `shop.html` — full catalogue with category, price and rating filters, sorting, search, pagination
- `product.html?id=N` — product detail with size/page specs, quantity, add to cart, wishlist, related items
- `cart.html` — line items, quantity controls, delivery cost, totals
- `checkout.html` — name, phone, delivery address; M-Pesa or pay on delivery; order number on success
- `wishlist.html` — saved items, move to cart

## Payments (M-Pesa)

The store does **not** take payment automatically yet. Checkout collects the order and
delivery details and returns an order number; the seller then confirms the order and
sends M-Pesa payment details (Till/Paybill) to the customer's phone.

To take payment automatically later you need:

1. A registered M-Pesa business account (Till or Paybill) in the shop's name
2. Safaricom Daraja API credentials (consumer key, secret, shortcode, passkey)
3. A small backend to hold those credentials and call STK Push — GitHub Pages alone cannot

## Editing the catalogue

All products live in `js/products.js` (and are mirrored in `data/products.json`).
Each product has:

```js
{
  id: 1,
  name: "A4 Exercise Book — 120 Pages",
  category: "Exercise Books",   // also drives the shop filters
  size: "A4",                   // shown on the product page
  pages: 120,                   // shown on the product page
  price: 120,                   // KSh
  oldPrice: 140,                // 0 to hide
  rating: 5,
  stock: 120,
  badge: "Best Seller",         // "" to hide
  image: "images/products/book-a4-120.jpg",
  description: "…"
}
```

To add a product, copy an entry, give it a new `id`, and drop its photo in
`images/products/`.

## Before going live with real customers

- [ ] Replace the placeholder wordmark "Books & Pens" with the shop's real name (every page)
- [ ] Add the shop's phone number, WhatsApp and M-Pesa Till/Paybill number
- [ ] Replace the AI-generated product photos in `images/products/` with real photos of the stock
- [ ] Confirm prices, page counts and stock levels
- [ ] Set the delivery fee and free-delivery threshold (`FREE_DELIVERY_FROM`, `DELIVERY_FEE` in `js/products.js`)
- [ ] Set the delivery areas in the checkout copy

## Structure

```
index.html  shop.html  product.html  cart.html  checkout.html  wishlist.html
css/    style.css  style-extension.css  shop.css  pages.css
js/     products.js  renderProducts.js  app.js  shop.js  product-page.js
        cart.js  cart-page.js  checkout.js  wishlist.js  wishlist-page.js
        toast.js  modal.js
images/products/   product photos
data/products.json catalogue mirror
```

## Tests

The store was verified with automated browser tests covering: catalogue rendering,
KSh formatting, category filters from links, product specs, cart maths and delivery
threshold, checkout validation (Kenyan phone numbers), M-Pesa confirmation flow,
wishlist, mobile layout, and a click-through of every button on all six pages.
