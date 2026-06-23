/* Organic Store - GreenRoots */
var CFG = {
  brand: "GreenRoots",
  tagline: "Pure. Natural. Certified Organic.",
  announce: "10% off first order - All products Soil Association certified",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "superfoods",
    "name": "Superfoods",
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
    "id": "herbs",
    "name": "Herbs & Teas",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "oils",
    "name": "Oils & Vinegars",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "snacks",
    "name": "Snacks",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "eco-home",
    "name": "Eco Home",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 1501,
    "name": "Organic Spirulina Powder 500g",
    "category": "superfoods",
    "subcategory": "Superfoods",
    "price": 24.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Pure organic spirulina, 70% protein with all essential amino acids.",
    "features": [
      "70% plant protein",
      "Soil Association",
      "Rich in B12",
      "500g"
    ],
    "sizes": [
      "250g",
      "500g",
      "1kg"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.7,
    "reviewCount": 892,
    "badge": "Certified",
    "inStock": true
  },
  {
    "id": 1502,
    "name": "Cold-Pressed Extra Virgin Olive Oil",
    "category": "oils",
    "subcategory": "Cooking Oils",
    "price": 18.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Award-winning organic EVOO from single-origin Italian estate.",
    "features": [
      "First cold press",
      "Single origin",
      "Award-winning",
      "500ml dark bottle"
    ],
    "sizes": [
      "250ml",
      "500ml",
      "750ml",
      "2L"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.9,
    "reviewCount": 1234,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 1503,
    "name": "Organic Ashwagandha 60 Caps",
    "category": "supplements",
    "subcategory": "Adaptogens",
    "price": 22.99,
    "originalPrice": 29,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "KSM-66 standardised ashwagandha for stress support and energy.",
    "features": [
      "KSM-66 extract",
      "600mg per cap",
      "Vegan capsules",
      "60 count"
    ],
    "sizes": [
      "30 caps",
      "60 caps",
      "90 caps"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.8,
    "reviewCount": 2341,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1504,
    "name": "Raw Organic Cacao Nibs 500g",
    "category": "superfoods",
    "subcategory": "Superfoods",
    "price": 12.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Raw unprocessed cacao nibs with maximum antioxidants.",
    "features": [
      "Raw & unprocessed",
      "High antioxidants",
      "No added sugar",
      "500g"
    ],
    "sizes": [
      "250g",
      "500g",
      "1kg"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.6,
    "reviewCount": 678,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1505,
    "name": "Organic Chamomile Tea 50 bags",
    "category": "herbs",
    "subcategory": "Herbal Tea",
    "price": 9.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Pure organic chamomile flowers in biodegradable bags. Caffeine-free.",
    "features": [
      "Pure chamomile",
      "Biodegradable bags",
      "Caffeine-free",
      "50 bags"
    ],
    "sizes": [
      "20 bags",
      "50 bags",
      "100 bags"
    ],
    "colors": [
      "Chamomile",
      "Lavender",
      "Peppermint",
      "Ginger"
    ],
    "rating": 4.7,
    "reviewCount": 1567,
    "badge": null,
    "inStock": true
  },
  {
    "id": 1506,
    "name": "Organic Coconut Oil Raw 500ml",
    "category": "oils",
    "subcategory": "Coconut Oil",
    "price": 11.99,
    "originalPrice": 15.99,
    "images": [
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Cold-pressed virgin coconut oil. Multi-purpose for cooking, skin, and hair.",
    "features": [
      "Cold-pressed",
      "Virgin grade",
      "Multi-purpose",
      "500ml glass jar"
    ],
    "sizes": [
      "250ml",
      "500ml",
      "1L"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.8,
    "reviewCount": 3456,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1507,
    "name": "Organic Seed & Nut Mix 150g",
    "category": "snacks",
    "subcategory": "Snacks",
    "price": 7.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Roasted organic seeds and nuts - pumpkin, almonds, cashews, walnuts.",
    "features": [
      "Certified organic",
      "No added salt",
      "5 varieties",
      "150g pack"
    ],
    "sizes": [
      "150g",
      "300g",
      "1kg"
    ],
    "colors": [
      "Original",
      "Chilli",
      "Honey"
    ],
    "rating": 4.5,
    "reviewCount": 892,
    "badge": null,
    "inStock": true
  },
  {
    "id": 1508,
    "name": "Organic Bee Pollen Granules 250g",
    "category": "superfoods",
    "subcategory": "Bee Products",
    "price": 16.99,
    "originalPrice": 22,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Raw wildflower bee pollen - one of nature's most complete superfoods.",
    "features": [
      "Raw wildflower",
      "250g",
      "Rich in enzymes",
      "16% protein"
    ],
    "sizes": [
      "125g",
      "250g",
      "500g"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.7,
    "reviewCount": 567,
    "badge": "Sale",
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
