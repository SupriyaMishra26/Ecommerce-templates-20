/* Footwear Store - SoleMate */
var CFG = {
  brand: "SoleMate",
  tagline: "The Perfect Fit for Every Step",
  announce: "Free express delivery - 60-day wear trial",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "sneakers",
    "name": "Sneakers",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "boots",
    "name": "Boots",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "loafers",
    "name": "Loafers",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "sandals",
    "name": "Sandals",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "heels",
    "name": "Heels",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "sport",
    "name": "Sport",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 1601,
    "name": "Clean Edge Leather Sneaker",
    "category": "sneakers",
    "subcategory": "Sneakers",
    "price": 159.99,
    "originalPrice": 199,
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Premium full-grain leather sneaker with memory foam insole. Made in Portugal.",
    "features": [
      "Full-grain leather",
      "Memory foam",
      "Vulcanised sole",
      "Made in Portugal"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46"
    ],
    "colors": [
      "Triple White",
      "All Black",
      "Cream/Gum",
      "Navy/White"
    ],
    "rating": 4.8,
    "reviewCount": 1234,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 1602,
    "name": "Suede Chelsea Boot",
    "category": "boots",
    "subcategory": "Chelsea Boots",
    "price": 189.99,
    "originalPrice": 239,
    "images": [
      "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Classic Chelsea boot in premium suede with stacked leather heel.",
    "features": [
      "Premium suede",
      "Stacked heel",
      "Elastic gusset",
      "Leather lining"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      "Tan",
      "Chocolate",
      "Black",
      "Dove Grey"
    ],
    "rating": 4.7,
    "reviewCount": 892,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1603,
    "name": "Penny Loafer Handcrafted",
    "category": "loafers",
    "subcategory": "Loafers",
    "price": 149.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Hand-burnished calf leather penny loafer from a 4th generation Portuguese workshop.",
    "features": [
      "Hand-burnished",
      "4th gen workshop",
      "Leather sole",
      "Goodyear welted"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      "Cognac",
      "Oxblood",
      "Black",
      "Navy"
    ],
    "rating": 4.9,
    "reviewCount": 456,
    "badge": null,
    "inStock": true
  },
  {
    "id": 1604,
    "name": "Strappy Leather Sandal",
    "category": "sandals",
    "subcategory": "Sandals",
    "price": 119.99,
    "originalPrice": 149,
    "images": [
      "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Multi-strap flat sandal in veg-tanned leather with cushioned footbed.",
    "features": [
      "Veg-tanned leather",
      "Padded footbed",
      "Adjustable buckle",
      "Rubber sole"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41"
    ],
    "colors": [
      "Natural Tan",
      "Cream",
      "Black",
      "Terracotta"
    ],
    "rating": 4.6,
    "reviewCount": 678,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1605,
    "name": "Chunky Platform Boot",
    "category": "boots",
    "subcategory": "Platform",
    "price": 219.99,
    "originalPrice": 279,
    "images": [
      "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Statement lug-sole platform boot, 6cm platform, side zip.",
    "features": [
      "6cm platform",
      "Faux leather",
      "Side zip",
      "Lug sole"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41"
    ],
    "colors": [
      "Black",
      "Bone",
      "Olive",
      "Burgundy"
    ],
    "rating": 4.5,
    "reviewCount": 345,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1606,
    "name": "Coastal Running Trainer",
    "category": "sport",
    "subcategory": "Running",
    "price": 129.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Lightweight running trainer with RNBS carbon plate for energy return.",
    "features": [
      "Carbon plate",
      "5mm drop",
      "280g weight",
      "RNBS midsole"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46"
    ],
    "colors": [
      "White/Grey",
      "Black/Orange",
      "Blue/White",
      "Pink/Purple"
    ],
    "rating": 4.7,
    "reviewCount": 789,
    "badge": null,
    "inStock": true
  },
  {
    "id": 1607,
    "name": "Block Heel Court Pump",
    "category": "heels",
    "subcategory": "Pumps",
    "price": 139.99,
    "originalPrice": 179,
    "images": [
      "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&q=80"
    ],
    "description": "5cm block heel court shoe in smooth leather with padded insole.",
    "features": [
      "5cm block heel",
      "Smooth leather",
      "Padded insole",
      "Non-slip sole"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41"
    ],
    "colors": [
      "Nude",
      "Black",
      "Ivory",
      "Cobalt",
      "Red"
    ],
    "rating": 4.6,
    "reviewCount": 567,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1608,
    "name": "High-Top Canvas Sneaker",
    "category": "sneakers",
    "subcategory": "High-Tops",
    "price": 89.99,
    "originalPrice": 109,
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Iconic high-top canvas sneaker with reinforced toe cap.",
    "features": [
      "Premium canvas",
      "Reinforced toe",
      "High-top collar",
      "Rubber outsole"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46"
    ],
    "colors": [
      "White",
      "Black",
      "Navy",
      "Red",
      "Green"
    ],
    "rating": 4.5,
    "reviewCount": 2341,
    "badge": null,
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
