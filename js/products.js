/*=========================================================
    EXERCISE BOOKS & STATIONERY — PRODUCT CATALOG

    All prices are in Kenyan Shillings (KES).
    Images in images/products/ are AI-generated placeholders:
    replace them with real photos of the actual stock.
=========================================================*/

const CURRENCY = "KSh";

/* Free delivery from this order value (KES) */
const FREE_DELIVERY_FROM = 1000;

/* Flat delivery fee below the threshold (KES) */
const DELIVERY_FEE = 100;

function formatPrice(value) {

    return CURRENCY + " " + Number(value || 0).toLocaleString("en-KE");

}

const products = [

{
    id: 1,
    name: "A4 Exercise Book — 120 Pages",
    category: "Exercise Books",
    size: "A4",
    pages: 120,
    price: 120,
    oldPrice: 140,
    rating: 5,
    stock: 120,
    badge: "Best Seller",
    image: "images/products/book-a4-120.jpg",
    description: "A4 exercise book with 120 ruled pages, already covered in brown paper and ready for school. Strong binding and smooth paper that takes pen and pencil cleanly."
},

{
    id: 2,
    name: "A4 Exercise Book — 90 Pages",
    category: "Exercise Books",
    size: "A4",
    pages: 90,
    price: 95,
    oldPrice: 110,
    rating: 5,
    stock: 80,
    badge: "New",
    image: "images/products/book-a4-90.jpg",
    description: "A4 exercise book with 90 ruled pages, brown-paper covered and ready to use. A lighter book for single subjects and everyday classwork."
},

{
    id: 3,
    name: "A5 Exercise Book — 120 Pages",
    category: "Exercise Books",
    size: "A5",
    pages: 120,
    price: 85,
    oldPrice: 100,
    rating: 5,
    stock: 150,
    badge: "Best Seller",
    image: "images/products/book-a5-120.jpg",
    description: "Compact A5 exercise book with 120 ruled pages, covered in brown paper. Fits easily in a school bag and is ideal for homework and revision notes."
},

{
    id: 4,
    name: "A5 Exercise Book — 90 Pages",
    category: "Exercise Books",
    size: "A5",
    pages: 90,
    price: 70,
    oldPrice: 85,
    rating: 5,
    stock: 140,
    badge: "",
    image: "images/products/book-a5-90.jpg",
    description: "Small A5 exercise book with 90 ruled pages, brown-paper covered. Great value for lower-primary learners and quick notes."
},

{
    id: 5,
    name: "A4 Exercise Book — 200 Pages",
    category: "Exercise Books",
    size: "A4",
    pages: 200,
    price: 180,
    oldPrice: 210,
    rating: 5,
    stock: 45,
    badge: "Value",
    image: "images/products/book-a4-200.jpg",
    description: "Thick A4 exercise book with 200 ruled pages, brown-paper covered. One book for a whole term of notes, with strong binding that holds up to daily use."
},

{
    id: 6,
    name: "Exercise Book Bundle — 5 × A5 120 Pages",
    category: "Bundles",
    size: "A5",
    pages: 120,
    price: 380,
    oldPrice: 425,
    rating: 5,
    stock: 30,
    badge: "Bundle",
    image: "images/products/bundle-a5.jpg",
    description: "Five A5 exercise books with 120 pages each, all brown-paper covered and tied together. Save when you buy the full subject set in one go."
},

{
    id: 7,
    name: "Ballpoint Pens — Pack of 5",
    category: "Pens & Pencils",
    size: "",
    pages: 0,
    price: 60,
    oldPrice: 75,
    rating: 5,
    stock: 200,
    badge: "Popular",
    image: "images/products/pens.jpg",
    description: "Pack of five blue ballpoint pens that write smoothly and do not smudge or leak. Everyday pens for school and office use."
},

{
    id: 8,
    name: "HB Pencils — Pack of 12",
    category: "Pens & Pencils",
    size: "",
    pages: 0,
    price: 120,
    oldPrice: 150,
    rating: 5,
    stock: 90,
    badge: "",
    image: "images/products/pencils.jpg",
    description: "Twelve sharpened HB pencils with eraser tips. Clean, dark lines for writing, drawing and exam work."
},

{
    id: 9,
    name: "Erasers — Pack of 3",
    category: "Erasers & Rulers",
    size: "",
    pages: 0,
    price: 50,
    oldPrice: 60,
    rating: 5,
    stock: 160,
    badge: "",
    image: "images/products/erasers.jpg",
    description: "Three soft white erasers that clean pencil marks without tearing the paper. Kind to exercise books and drawing paper."
},

{
    id: 10,
    name: "Ruler — 30cm Clear",
    category: "Erasers & Rulers",
    size: "",
    pages: 0,
    price: 30,
    oldPrice: 0,
    rating: 5,
    stock: 220,
    badge: "",
    image: "images/products/ruler.jpg",
    description: "Clear 30cm plastic ruler with easy-to-read black markings and a straight edge for underlining and maths."
},

{
    id: 11,
    name: "Geometry Set — Complete Kit",
    category: "Geometry Sets",
    size: "",
    pages: 0,
    price: 250,
    oldPrice: 300,
    rating: 5,
    stock: 40,
    badge: "School Kit",
    image: "images/products/geometry-set.jpg",
    description: "Complete geometry set in a metal tin: compass, protractor, two set squares, ruler and pencil. Everything needed for maths and technical drawing."
}

];
