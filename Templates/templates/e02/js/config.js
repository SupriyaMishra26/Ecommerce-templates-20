/* Grocery Store - FreshMart */
var CFG = {
  brand: "FreshMart",
  tagline: "Farm Fresh, Delivered Daily",
  announce: "Same-day delivery available - Organic selection now 30% larger",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "fruits",
    "name": "Fruits",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "vegetables",
    "name": "Vegetables",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "dairy",
    "name": "Dairy & Eggs",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "bakery",
    "name": "Bakery",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "beverages",
    "name": "Beverages",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "organic",
    "name": "Organic",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 201,
    "name": "Organic Strawberries 500g",
    "category": "fruits",
    "subcategory": "Berries",
    "price": 5.99,
    "originalPrice": 7.99,
    "images": [
      "https://images.unsplash.com/photo-1543528176-61b239494933?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Freshly picked organic strawberries from local farms.",
    "features": [
      "Certified organic",
      "Locally sourced",
      "No pesticides",
      "Hand-picked daily"
    ],
    "sizes": [
      "500g",
      "1kg",
      "2kg"
    ],
    "colors": [
      "Fresh"
    ],
    "rating": 4.8,
    "reviewCount": 342,
    "badge": "Fresh",
    "inStock": true
  },
  {
    "id": 202,
    "name": "Farm Eggs Free Range 12pk",
    "category": "dairy",
    "subcategory": "Eggs",
    "price": 6.49,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Free-range eggs from happy hens raised on certified organic feed.",
    "features": [
      "100% free-range",
      "Organic feed",
      "Rich golden yolks",
      "Local farm"
    ],
    "sizes": [
      "6 pack",
      "12 pack",
      "18 pack"
    ],
    "colors": [
      "White",
      "Brown"
    ],
    "rating": 4.9,
    "reviewCount": 891,
    "badge": "Organic",
    "inStock": true
  },
  {
    "id": 203,
    "name": "Artisan Sourdough Loaf",
    "category": "bakery",
    "subcategory": "Bread",
    "price": 4.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1585478259715-1c195f4c6c3b?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=750&fit=crop&q=80"
    ],
    "description": "48-hour fermented sourdough with a crispy crust and open crumb.",
    "features": [
      "48hr slow ferment",
      "Stone-baked",
      "No preservatives",
      "Artisan craft"
    ],
    "sizes": [
      "400g",
      "700g",
      "1kg"
    ],
    "colors": [
      "Classic"
    ],
    "rating": 4.7,
    "reviewCount": 567,
    "badge": "Artisan",
    "inStock": true
  },
  {
    "id": 204,
    "name": "Cold Pressed Orange Juice 1L",
    "category": "beverages",
    "subcategory": "Juices",
    "price": 7.99,
    "originalPrice": 9.99,
    "images": [
      "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&h=750&fit=crop&q=80"
    ],
    "description": "100% cold-pressed OJ, no added sugar, maximum vitamins retained.",
    "features": [
      "Cold-pressed",
      "No added sugar",
      "High vitamin C",
      "Not from concentrate"
    ],
    "sizes": [
      "500ml",
      "1L",
      "2L"
    ],
    "colors": [
      "Fresh"
    ],
    "rating": 4.6,
    "reviewCount": 423,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 205,
    "name": "Organic Mixed Salad Leaves",
    "category": "vegetables",
    "subcategory": "Salads",
    "price": 3.49,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Hand-selected organic baby leaves including rocket, spinach, and herbs.",
    "features": [
      "Certified organic",
      "Washed & ready",
      "5 leaf varieties",
      "Harvested daily"
    ],
    "sizes": [
      "100g",
      "200g",
      "500g"
    ],
    "colors": [
      "Mixed"
    ],
    "rating": 4.5,
    "reviewCount": 234,
    "badge": "Organic",
    "inStock": true
  },
  {
    "id": 206,
    "name": "Greek Yogurt 500g",
    "category": "dairy",
    "subcategory": "Yogurt",
    "price": 4.29,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1571212515416-fca988083f17?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Thick, creamy authentic Greek yogurt with 10% protein, strained traditionally.",
    "features": [
      "10% fat",
      "High protein",
      "Live cultures",
      "No additives"
    ],
    "sizes": [
      "200g",
      "500g",
      "1kg"
    ],
    "colors": [
      "Natural",
      "Honey",
      "Mixed Berry"
    ],
    "rating": 4.8,
    "reviewCount": 678,
    "badge": null,
    "inStock": true
  },
  {
    "id": 207,
    "name": "Hass Avocados 4 Pack",
    "category": "fruits",
    "subcategory": "Tropical",
    "price": 5.49,
    "originalPrice": 6.99,
    "images": [
      "https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1632676023898-c32f5aadb734?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Creamy, ready-to-eat Hass avocados from sustainable farms.",
    "features": [
      "Hass variety",
      "Ready to eat",
      "Sustainably farmed",
      "Rich in healthy fats"
    ],
    "sizes": [
      "2 pack",
      "4 pack",
      "6 pack"
    ],
    "colors": [
      "Ready"
    ],
    "rating": 4.4,
    "reviewCount": 1089,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 208,
    "name": "Organic Almond Milk 1L",
    "category": "beverages",
    "subcategory": "Plant Milk",
    "price": 3.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Creamy organic almond milk, no added sugar, fortified with calcium.",
    "features": [
      "Certified organic",
      "Unsweetened",
      "Fortified",
      "Barista grade"
    ],
    "sizes": [
      "1L",
      "2L"
    ],
    "colors": [
      "Original",
      "Barista"
    ],
    "rating": 4.7,
    "reviewCount": 534,
    "badge": "Organic",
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
