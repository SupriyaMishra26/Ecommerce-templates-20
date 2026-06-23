/* Toy Store - PlayWorld */
var CFG = {
  brand: "PlayWorld",
  tagline: "Where Every Day is an Adventure",
  announce: "Free gift wrapping - New LEGO sets now in stock",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "building",
    "name": "Building",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "board-games",
    "name": "Board Games",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "outdoor",
    "name": "Outdoor",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "dolls",
    "name": "Dolls & Figures",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "educational",
    "name": "Educational",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "arts",
    "name": "Arts & Crafts",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 1201,
    "name": "LEGO Technic Supercar 1500pcs",
    "category": "building",
    "subcategory": "LEGO",
    "price": 149.99,
    "originalPrice": 189,
    "images": [
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop&q=80"
    ],
    "description": "1:8 scale supercar with V8 engine and pneumatic suspension. Ages 10+.",
    "features": [
      "1500 pieces",
      "1:8 scale",
      "V8 engine",
      "Ages 10+"
    ],
    "sizes": [
      "One"
    ],
    "colors": [
      "Red/Black",
      "Blue/White",
      "Yellow/Black"
    ],
    "rating": 4.9,
    "reviewCount": 1234,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 1202,
    "name": "Catan Board Game",
    "category": "board-games",
    "subcategory": "Strategy",
    "price": 44.99,
    "originalPrice": 59,
    "images": [
      "https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Award-winning strategy game. Trade, build, and settle. 3-4 players.",
    "features": [
      "3-4 players",
      "60-90min",
      "Ages 10+",
      "Award-winning"
    ],
    "sizes": [
      "Base Game",
      "5-6 Player Ext",
      "Bundle"
    ],
    "colors": [
      "Standard"
    ],
    "rating": 4.8,
    "reviewCount": 3456,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1203,
    "name": "Barbie Dreamhouse",
    "category": "dolls",
    "subcategory": "Doll Houses",
    "price": 199.99,
    "originalPrice": 249,
    "images": [
      "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop&q=80"
    ],
    "description": "3-storey dream house with working elevator, pool, 75+ accessories.",
    "features": [
      "3 storeys",
      "Working elevator",
      "75+ accessories",
      "No batteries"
    ],
    "sizes": [
      "Standard",
      "Deluxe"
    ],
    "colors": [
      "Pink White",
      "Pastel"
    ],
    "rating": 4.7,
    "reviewCount": 892,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1204,
    "name": "VTech Kids Learning Laptop",
    "category": "educational",
    "subcategory": "Learning Tech",
    "price": 49.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Interactive learning laptop with alphabet, numbers, spelling. Ages 3-6.",
    "features": [
      "Ages 3-6",
      "20+ activities",
      "Alphabet & numbers",
      "UK English"
    ],
    "sizes": [
      "Ages 3-6",
      "Ages 5-8"
    ],
    "colors": [
      "Pink",
      "Blue",
      "Purple"
    ],
    "rating": 4.6,
    "reviewCount": 2341,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1205,
    "name": "Paw Patrol Rescue Set",
    "category": "dolls",
    "subcategory": "Action Figures",
    "price": 34.99,
    "originalPrice": 44.99,
    "images": [
      "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Complete rescue team with 6 pups, vehicles, and the Lookout Tower.",
    "features": [
      "6 pup figures",
      "Lookout Tower",
      "2 vehicles",
      "Ages 3+"
    ],
    "sizes": [
      "One"
    ],
    "colors": [
      "Standard"
    ],
    "rating": 4.7,
    "reviewCount": 1567,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1206,
    "name": "Outdoor Trampoline 10ft",
    "category": "outdoor",
    "subcategory": "Trampolines",
    "price": 299.99,
    "originalPrice": 399,
    "images": [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=750&fit=crop&q=80"
    ],
    "description": "10ft garden trampoline with safety enclosure and UV-resistant mat.",
    "features": [
      "10ft diameter",
      "Safety enclosure",
      "UV resistant",
      "150kg limit"
    ],
    "sizes": [
      "8ft",
      "10ft",
      "12ft",
      "14ft"
    ],
    "colors": [
      "Black/Green",
      "Black/Blue",
      "Black/Red"
    ],
    "rating": 4.5,
    "reviewCount": 678,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1207,
    "name": "Art Easel & Paint Set for Kids",
    "category": "arts",
    "subcategory": "Art Supplies",
    "price": 39.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Double-sided easel with chalkboard, whiteboard, and 50-piece art set.",
    "features": [
      "Double-sided",
      "50-piece art set",
      "Height adjustable",
      "Ages 3+"
    ],
    "sizes": [
      "Standard"
    ],
    "colors": [
      "Natural Wood",
      "Rainbow"
    ],
    "rating": 4.6,
    "reviewCount": 892,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1208,
    "name": "Monopoly Classic Board Game",
    "category": "board-games",
    "subcategory": "Classic Games",
    "price": 29.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop&q=80"
    ],
    "description": "The iconic property trading game. 2-8 players, ages 8+.",
    "features": [
      "Classic edition",
      "2-8 players",
      "Ages 8+",
      "Complete set"
    ],
    "sizes": [
      "Classic",
      "Speed Die",
      "Electronic"
    ],
    "colors": [
      "Standard",
      "City Edition",
      "Deluxe"
    ],
    "rating": 4.7,
    "reviewCount": 4567,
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
