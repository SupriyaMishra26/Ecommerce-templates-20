/* Sports & Fitness - ProSport */
var CFG = {
  brand: "ProSport",
  tagline: "Train Harder. Go Further.",
  announce: "Free protein shaker with $100+ order - New performance gear just dropped",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "equipment",
    "name": "Equipment",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "apparel",
    "name": "Apparel",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "footwear",
    "name": "Footwear",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "supplements",
    "name": "Supplements",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "accessories",
    "name": "Accessories",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "recovery",
    "name": "Recovery",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 601,
    "name": "Barbell Power Bar 20kg",
    "category": "equipment",
    "subcategory": "Barbells",
    "price": 329.99,
    "originalPrice": 399,
    "images": [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Competition-grade 20kg powerlifting barbell with aggressive knurl.",
    "features": [
      "20kg / 220cm",
      "320,000 PSI tensile",
      "Aggressive knurl",
      "500kg rated"
    ],
    "sizes": [
      "20kg"
    ],
    "colors": [
      "Black Chrome",
      "Bare Steel",
      "Cerakote"
    ],
    "rating": 4.9,
    "reviewCount": 567,
    "badge": "Pro",
    "inStock": true
  },
  {
    "id": 602,
    "name": "Performance Running Shorts",
    "category": "apparel",
    "subcategory": "Shorts",
    "price": 49.99,
    "originalPrice": 65,
    "images": [
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=750&fit=crop&q=80"
    ],
    "description": "4-way stretch shorts with built-in liner and reflective details.",
    "features": [
      "4-way stretch",
      "Built-in liner",
      "Reflective strips",
      "3 pockets"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Black",
      "Orange",
      "Navy",
      "White"
    ],
    "rating": 4.6,
    "reviewCount": 892,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 603,
    "name": "Whey Protein Isolate 2kg",
    "category": "supplements",
    "subcategory": "Protein",
    "price": 69.99,
    "originalPrice": 89,
    "images": [
      "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=750&fit=crop&q=80"
    ],
    "description": "90% protein content, cross-flow micro-filtered whey isolate.",
    "features": [
      "90% protein",
      "25g per serving",
      "Zero fillers",
      "Informed Sport"
    ],
    "sizes": [
      "1kg",
      "2kg",
      "5kg"
    ],
    "colors": [
      "Chocolate",
      "Vanilla",
      "Strawberry",
      "Unflavoured"
    ],
    "rating": 4.8,
    "reviewCount": 2345,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 604,
    "name": "Trail Running Shoes",
    "category": "footwear",
    "subcategory": "Running",
    "price": 149.99,
    "originalPrice": 189,
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Aggressive outsole with carbon rubber for trail domination.",
    "features": [
      "Carbon rubber outsole",
      "Responsive foam",
      "GORE-TEX",
      "Rock plate"
    ],
    "sizes": [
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
      "Orange/Black",
      "Blue/Green",
      "All Black"
    ],
    "rating": 4.7,
    "reviewCount": 678,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 605,
    "name": "Adjustable Kettlebell 32kg",
    "category": "equipment",
    "subcategory": "Kettlebells",
    "price": 129.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Adjustable 8kg to 32kg in 4kg increments. Cast iron with textured handle.",
    "features": [
      "8-32kg adjustable",
      "Cast iron",
      "No-slip handle",
      "4kg increments"
    ],
    "sizes": [
      "Up to 24kg",
      "Up to 32kg",
      "Up to 40kg"
    ],
    "colors": [
      "Black",
      "Black/Orange"
    ],
    "rating": 4.5,
    "reviewCount": 345,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 606,
    "name": "Compression Recovery Tights",
    "category": "recovery",
    "subcategory": "Compression",
    "price": 79.99,
    "originalPrice": 99,
    "images": [
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Gradient compression tights for accelerated muscle recovery.",
    "features": [
      "20-30mmHg",
      "Moisture-wicking",
      "Anti-odour",
      "Full-length"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Black",
      "Navy",
      "Grey",
      "White"
    ],
    "rating": 4.7,
    "reviewCount": 456,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 607,
    "name": "Pre-Workout Explosive",
    "category": "supplements",
    "subcategory": "Pre-Workout",
    "price": 44.99,
    "originalPrice": 59.99,
    "images": [
      "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=750&fit=crop&q=80"
    ],
    "description": "300mg caffeine, beta-alanine, and citrulline for max pumps.",
    "features": [
      "300mg caffeine",
      "8g citrulline",
      "6.4g beta-alanine",
      "No artificial colours"
    ],
    "sizes": [
      "20 servings",
      "40 servings"
    ],
    "colors": [
      "Cherry Blast",
      "Blue Razz",
      "Watermelon",
      "Mango"
    ],
    "rating": 4.6,
    "reviewCount": 1234,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 608,
    "name": "Foam Roller Pro 60cm",
    "category": "recovery",
    "subcategory": "Recovery",
    "price": 34.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=750&fit=crop&q=80"
    ],
    "description": "High-density textured foam roller for deep tissue massage.",
    "features": [
      "High-density foam",
      "3D texture",
      "60cm length",
      "500kg rated"
    ],
    "sizes": [
      "30cm",
      "45cm",
      "60cm",
      "90cm"
    ],
    "colors": [
      "Black",
      "Orange",
      "Blue"
    ],
    "rating": 4.5,
    "reviewCount": 789,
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
