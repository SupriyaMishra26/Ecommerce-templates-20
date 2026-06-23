/* Pet Store - PawPerfect */
var CFG = {
  brand: "PawPerfect",
  tagline: "Because Pets are Family",
  announce: "Free treats with every order - Vet-approved products only",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "dogs",
    "name": "Dogs",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "cats",
    "name": "Cats",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "birds",
    "name": "Birds",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "small-pets",
    "name": "Small Pets",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "fish",
    "name": "Fish",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "reptiles",
    "name": "Reptiles",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 801,
    "name": "Royal Canin Adult Dog Food 15kg",
    "category": "dogs",
    "subcategory": "Dog Food",
    "price": 69.99,
    "originalPrice": 84,
    "images": [
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1601758174563-69dffe849e2e?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Precisely tailored nutrition for adult dogs. Skin, coat, and digestive support.",
    "features": [
      "Complete nutrition",
      "Skin & coat",
      "Digestive health",
      "15kg bag"
    ],
    "sizes": [
      "4kg",
      "8kg",
      "15kg",
      "30kg"
    ],
    "colors": [
      "Medium Breed",
      "Large Breed",
      "Small Breed"
    ],
    "rating": 4.8,
    "reviewCount": 2341,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 802,
    "name": "Interactive Puzzle Toy for Dogs",
    "category": "dogs",
    "subcategory": "Dog Toys",
    "price": 24.99,
    "originalPrice": 34,
    "images": [
      "https://images.unsplash.com/photo-1567008049901-7dbf9c96e1c3?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Level 3 puzzle toy with sliding and spinning components.",
    "features": [
      "Level 3 difficulty",
      "BPA-free",
      "Dishwasher safe",
      "All breeds"
    ],
    "sizes": [
      "Small",
      "Medium",
      "Large"
    ],
    "colors": [
      "Blue/Orange",
      "Green/Yellow"
    ],
    "rating": 4.7,
    "reviewCount": 892,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 803,
    "name": "Royal Canin Indoor Cat Food 4kg",
    "category": "cats",
    "subcategory": "Cat Food",
    "price": 34.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Tailored for indoor cats. Reduces hairballs, maintains healthy weight.",
    "features": [
      "Hairball reduction",
      "Weight management",
      "Complete nutrition",
      "4kg"
    ],
    "sizes": [
      "1.5kg",
      "4kg",
      "10kg"
    ],
    "colors": [
      "Indoor",
      "Kitten",
      "Senior"
    ],
    "rating": 4.8,
    "reviewCount": 1567,
    "badge": null,
    "inStock": true
  },
  {
    "id": 804,
    "name": "Automatic Pet Water Fountain",
    "category": "dogs",
    "subcategory": "Feeders",
    "price": 39.99,
    "originalPrice": 52,
    "images": [
      "https://images.unsplash.com/photo-1601758174563-69dffe849e2e?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=750&fit=crop&q=80"
    ],
    "description": "2.5L fountain with triple filtration and whisper-quiet pump.",
    "features": [
      "2.5L capacity",
      "Triple filter",
      "Whisper quiet",
      "LED indicator"
    ],
    "sizes": [
      "1.5L",
      "2.5L",
      "3.5L"
    ],
    "colors": [
      "White",
      "Grey",
      "Pink"
    ],
    "rating": 4.6,
    "reviewCount": 1234,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 805,
    "name": "Cat Scratcher & Lounge",
    "category": "cats",
    "subcategory": "Cat Furniture",
    "price": 44.99,
    "originalPrice": 59,
    "images": [
      "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1601758174563-69dffe849e2e?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Double-sided corrugated cardboard scratcher that doubles as a lounge.",
    "features": [
      "Double-sided",
      "Corrugated cardboard",
      "Includes catnip",
      "Reversible"
    ],
    "sizes": [
      "Small",
      "Medium",
      "Large"
    ],
    "colors": [
      "Natural",
      "Grey"
    ],
    "rating": 4.5,
    "reviewCount": 678,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 806,
    "name": "Dog Harness No-Pull Reflective",
    "category": "dogs",
    "subcategory": "Harnesses",
    "price": 32.99,
    "originalPrice": 44,
    "images": [
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1567008049901-7dbf9c96e1c3?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Front-clip no-pull harness with reflective strips. Padded for comfort.",
    "features": [
      "No-pull front clip",
      "Reflective strips",
      "Padded chest",
      "4 adjustments"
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
      "Red",
      "Blue",
      "Pink",
      "Teal"
    ],
    "rating": 4.7,
    "reviewCount": 3456,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 807,
    "name": "Premium Bird Cage 60cm",
    "category": "birds",
    "subcategory": "Cages",
    "price": 89.99,
    "originalPrice": 119,
    "images": [
      "https://images.unsplash.com/photo-1522858547137-f1dcec554f55?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Spacious bird cage with pull-out tray, multiple perches, and food bowls.",
    "features": [
      "60×40×70cm",
      "Pull-out tray",
      "3 perches",
      "4 bowls"
    ],
    "sizes": [
      "Small 40cm",
      "Medium 60cm",
      "Large 80cm"
    ],
    "colors": [
      "White",
      "Black",
      "Chrome"
    ],
    "rating": 4.6,
    "reviewCount": 234,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 808,
    "name": "Natural Rope Dog Toys Set of 5",
    "category": "dogs",
    "subcategory": "Dog Toys",
    "price": 19.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1567008049901-7dbf9c96e1c3?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=750&fit=crop&q=80"
    ],
    "description": "5 natural cotton rope toys. Promotes dental health.",
    "features": [
      "100% natural cotton",
      "5-piece set",
      "Dental health",
      "Non-toxic dyes"
    ],
    "sizes": [
      "Small Set",
      "Large Set"
    ],
    "colors": [
      "Natural",
      "Rainbow"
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
