/* Beauty & Cosmetics - LumineBeauty */
var CFG = {
  brand: "LumineBeauty",
  tagline: "Glow with Confidence",
  announce: "Free gift with orders over $60 - New skincare launch - Limited Edition",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "skincare",
    "name": "Skincare",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "makeup",
    "name": "Makeup",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "fragrance",
    "name": "Fragrance",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "haircare",
    "name": "Hair Care",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "bodycare",
    "name": "Body Care",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "tools",
    "name": "Tools",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 401,
    "name": "Vitamin C Brightening Serum",
    "category": "skincare",
    "subcategory": "Serums",
    "price": 68.99,
    "originalPrice": 89,
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=750&fit=crop&q=80"
    ],
    "description": "20% Vitamin C complex with hyaluronic acid for unparalleled brightness.",
    "features": [
      "20% Vitamin C",
      "Hyaluronic acid",
      "SPF-boosting",
      "Dermatologist tested"
    ],
    "sizes": [
      "15ml",
      "30ml",
      "50ml"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.8,
    "reviewCount": 1234,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 402,
    "name": "Rose Gold Contour Palette",
    "category": "makeup",
    "subcategory": "Palettes",
    "price": 45.99,
    "originalPrice": 59,
    "images": [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1576435728678-68d0fbf94946?w=600&h=750&fit=crop&q=80"
    ],
    "description": "8-shade contour and highlight palette with velvety matte and shimmer finishes.",
    "features": [
      "8 shades",
      "Matte & shimmer",
      "Buildable",
      "Vegan"
    ],
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Rose Gold",
      "Bronzed"
    ],
    "rating": 4.7,
    "reviewCount": 892,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 403,
    "name": "La Rose Eau de Parfum 50ml",
    "category": "fragrance",
    "subcategory": "Perfume",
    "price": 129.99,
    "originalPrice": 160,
    "images": [
      "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Bulgarian rose, jasmine, and sandalwood. 8-12hr longevity.",
    "features": [
      "Bulgarian rose heart",
      "Jasmine top note",
      "Sandalwood base",
      "8-12hr longevity"
    ],
    "sizes": [
      "30ml",
      "50ml",
      "100ml"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.9,
    "reviewCount": 456,
    "badge": null,
    "inStock": true
  },
  {
    "id": 404,
    "name": "Hyaluronic Acid Moisturiser",
    "category": "skincare",
    "subcategory": "Moisturisers",
    "price": 52.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Deep-hydration moisturiser with 5 types of hyaluronic acid for 72-hour moisture.",
    "features": [
      "72hr hydration",
      "5 HA types",
      "Fragrance-free",
      "SPF 30"
    ],
    "sizes": [
      "30ml",
      "50ml",
      "75ml"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.8,
    "reviewCount": 2341,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 405,
    "name": "Silk Repair Hair Oil",
    "category": "haircare",
    "subcategory": "Hair Oils",
    "price": 38.99,
    "originalPrice": 49,
    "images": [
      "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1617897903246-719242758050?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Lightweight argan and marula oil blend for frizz control and shine.",
    "features": [
      "Argan + Marula",
      "Non-greasy",
      "Heat protectant",
      "All hair types"
    ],
    "sizes": [
      "30ml",
      "50ml",
      "100ml"
    ],
    "colors": [
      "Gold"
    ],
    "rating": 4.6,
    "reviewCount": 678,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 406,
    "name": "Full-Coverage Foundation",
    "category": "makeup",
    "subcategory": "Foundation",
    "price": 42.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1583241475880-083f84372725?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Buildable full-coverage liquid foundation with 24hr wear.",
    "features": [
      "24hr wear",
      "SPF 20",
      "40 shades",
      "Transfer-proof"
    ],
    "sizes": [
      "30ml"
    ],
    "colors": [
      "Porcelain",
      "Ivory",
      "Beige",
      "Sand",
      "Caramel",
      "Espresso"
    ],
    "rating": 4.5,
    "reviewCount": 3456,
    "badge": null,
    "inStock": true
  },
  {
    "id": 407,
    "name": "Rose Petal Body Butter",
    "category": "bodycare",
    "subcategory": "Body Butter",
    "price": 28.99,
    "originalPrice": 35,
    "images": [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Rich shea and cocoa butter with Bulgarian rose extract.",
    "features": [
      "Shea + Cocoa",
      "Bulgarian rose",
      "48hr moisture",
      "Cruelty-free"
    ],
    "sizes": [
      "100ml",
      "200ml"
    ],
    "colors": [
      "Rose",
      "Unscented",
      "Jasmine"
    ],
    "rating": 4.7,
    "reviewCount": 901,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 408,
    "name": "Pro Makeup Brush Set 12pc",
    "category": "tools",
    "subcategory": "Brushes",
    "price": 89.99,
    "originalPrice": 119,
    "images": [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&h=750&fit=crop&q=80"
    ],
    "description": "12-piece professional brush set with vegan bristles and rose gold ferrule.",
    "features": [
      "12 brushes",
      "Vegan bristles",
      "Rose gold ferrule",
      "Includes pouch"
    ],
    "sizes": [
      "12-Piece",
      "18-Piece"
    ],
    "colors": [
      "Rose Gold",
      "Black"
    ],
    "rating": 4.8,
    "reviewCount": 567,
    "badge": "New",
    "inStock": true
  }
];

function getProductById(id) {
  var nid = parseInt(id);
  return PRODUCTS.find(function(p){ return p.id === nid || p.id === id; }) || null;
}
function getRelated(p, n) {
  return PRODUCTS.filter(function(x){ return x.id !== p.id && x.category === p.category; }).slice(0, n);
}
function formatPrice(n) {
  var amount = Number(n || 0);
  return "?" + amount.toLocaleString("en-IN", { maximumFractionDigits: amount % 1 ? 2 : 0 });
}
