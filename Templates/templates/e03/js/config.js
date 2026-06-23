/* Furniture Store - NordicLiving */
var CFG = {
  brand: "NordicLiving",
  tagline: "Timeless Design for Modern Homes",
  announce: "Free assembly & white-glove delivery - 30-day satisfaction guarantee",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "sofas",
    "name": "Sofas",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "tables",
    "name": "Tables",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "chairs",
    "name": "Chairs",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "beds",
    "name": "Beds",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "shelves",
    "name": "Storage",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "lighting",
    "name": "Lighting",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 301,
    "name": "Oslo 3-Seat Sofa",
    "category": "sofas",
    "subcategory": "Sofas",
    "price": 1299.99,
    "originalPrice": 1699,
    "images": [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Sculpted three-seater with solid oak legs and deep-seated cushions. Built to last generations.",
    "features": [
      "Solid oak frame",
      "Dense foam cushions",
      "Removable covers",
      "200cm width"
    ],
    "sizes": [
      "2-Seat",
      "3-Seat",
      "L-Shape"
    ],
    "colors": [
      "Warm Sand",
      "Slate Grey",
      "Forest Green",
      "Terracotta"
    ],
    "rating": 4.9,
    "reviewCount": 342,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 302,
    "name": "Bergen Dining Table 180cm",
    "category": "tables",
    "subcategory": "Dining",
    "price": 899.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1550226891-ef816aed4a98?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Solid oak dining table with natural grain and clean Scandinavian lines. Seats 6.",
    "features": [
      "Solid oak",
      "180×90cm",
      "Seats 6",
      "Oiled finish"
    ],
    "sizes": [
      "140cm",
      "180cm",
      "220cm"
    ],
    "colors": [
      "Natural Oak",
      "Smoked Oak",
      "White"
    ],
    "rating": 4.8,
    "reviewCount": 189,
    "badge": null,
    "inStock": true
  },
  {
    "id": 303,
    "name": "Svelte Lounge Chair",
    "category": "chairs",
    "subcategory": "Armchairs",
    "price": 549.99,
    "originalPrice": 699,
    "images": [
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Mid-century lounge chair with tufted cushion and walnut legs.",
    "features": [
      "Walnut legs",
      "Tufted seat",
      "360° swivel",
      "Removable cushion"
    ],
    "sizes": [
      "Standard"
    ],
    "colors": [
      "Cognac Leather",
      "Cream Boucle",
      "Charcoal",
      "Blush Velvet"
    ],
    "rating": 4.7,
    "reviewCount": 231,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 304,
    "name": "Stockholm Platform Bed 160cm",
    "category": "beds",
    "subcategory": "Beds",
    "price": 799.99,
    "originalPrice": 999,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Low-profile platform bed in solid birch with integrated headboard.",
    "features": [
      "Solid birch frame",
      "Integrated headboard",
      "160×200cm",
      "No box spring"
    ],
    "sizes": [
      "Queen 160cm",
      "King 180cm",
      "Super King 200cm"
    ],
    "colors": [
      "Natural Birch",
      "Smoked Oak",
      "White Matt"
    ],
    "rating": 4.6,
    "reviewCount": 156,
    "badge": null,
    "inStock": true
  },
  {
    "id": 305,
    "name": "Modular Bookshelf System",
    "category": "shelves",
    "subcategory": "Bookshelves",
    "price": 449.99,
    "originalPrice": 549,
    "images": [
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Versatile modular shelving in solid pine. Mix and match modules.",
    "features": [
      "Modular",
      "Solid pine",
      "Wall or freestanding",
      "Configurable"
    ],
    "sizes": [
      "1-Module",
      "3-Module",
      "5-Module"
    ],
    "colors": [
      "White",
      "Natural",
      "Black",
      "Walnut"
    ],
    "rating": 4.5,
    "reviewCount": 89,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 306,
    "name": "Arc Floor Lamp",
    "category": "lighting",
    "subcategory": "Floor Lamps",
    "price": 299.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Elegant arc floor lamp with marble base and articulated arm. 3-way dimmer.",
    "features": [
      "Marble base",
      "Articulated arm",
      "3-way dimmer",
      "E27 compatible"
    ],
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Brass/Ivory",
      "Black/White",
      "Copper/Cream"
    ],
    "rating": 4.8,
    "reviewCount": 123,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 307,
    "name": "Fjord Coffee Table",
    "category": "tables",
    "subcategory": "Coffee Tables",
    "price": 399.99,
    "originalPrice": 499,
    "images": [
      "https://images.unsplash.com/photo-1530018352490-c6eef07fd7f8?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Organic-shaped coffee table in solid travertine with matte steel legs.",
    "features": [
      "Travertine top",
      "Matte steel legs",
      "90×60cm",
      "Sculptural form"
    ],
    "sizes": [
      "Small 70cm",
      "Medium 90cm",
      "Large 110cm"
    ],
    "colors": [
      "Natural Travertine",
      "Walnut/Brass",
      "Smoked Glass"
    ],
    "rating": 4.7,
    "reviewCount": 78,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 308,
    "name": "Knoll Dining Chair Set of 2",
    "category": "chairs",
    "subcategory": "Dining Chairs",
    "price": 329.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Upholstered dining chair with solid oak legs. Set of 2.",
    "features": [
      "Set of 2",
      "Solid oak legs",
      "Velvet upholstery",
      "Webbed seat"
    ],
    "sizes": [
      "Set of 2",
      "Set of 4",
      "Set of 6"
    ],
    "colors": [
      "Sage Velvet",
      "Dusty Rose",
      "Slate",
      "Camel"
    ],
    "rating": 4.6,
    "reviewCount": 267,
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
