/* Mobile Accessories - TechGear */
var CFG = {
  brand: "TechGear",
  tagline: "Level Up Your Mobile Experience",
  announce: "Free 2-day delivery - Bundle & save 20% on any 3 items",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "cases",
    "name": "Phone Cases",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "chargers",
    "name": "Chargers",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "audio",
    "name": "Audio",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "screen",
    "name": "Screen Protection",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "cables",
    "name": "Cables",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "power-banks",
    "name": "Power Banks",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 1801,
    "name": "MagSafe Leather Case iPhone 15 Pro",
    "category": "cases",
    "subcategory": "Leather Cases",
    "price": 39.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Full-grain leather case with MagSafe compatibility and card pocket.",
    "features": [
      "MagSafe compatible",
      "Full-grain leather",
      "Card pocket",
      "Military drop test"
    ],
    "sizes": [
      "iPhone 15",
      "iPhone 15 Plus",
      "iPhone 15 Pro",
      "iPhone 15 Pro Max"
    ],
    "colors": [
      "Tan",
      "Black",
      "Midnight Blue",
      "Forest",
      "Cognac"
    ],
    "rating": 4.7,
    "reviewCount": 1234,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 1802,
    "name": "140W GaN Charger 3-Port",
    "category": "chargers",
    "subcategory": "Wall Chargers",
    "price": 64.99,
    "originalPrice": 84,
    "images": [
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=750&fit=crop&q=80"
    ],
    "description": "140W GaN charger with 2x USB-C PD and 1x USB-A. Charges 3 devices.",
    "features": [
      "140W GaN",
      "2x USB-C + USB-A",
      "Charges 3 devices",
      "Foldable prongs"
    ],
    "sizes": [
      "65W 2-port",
      "100W 3-port",
      "140W 3-port"
    ],
    "colors": [
      "Black",
      "White",
      "Space Grey"
    ],
    "rating": 4.9,
    "reviewCount": 2341,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1803,
    "name": "20000mAh Slim Power Bank",
    "category": "power-banks",
    "subcategory": "Power Banks",
    "price": 49.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=750&fit=crop&q=80"
    ],
    "description": "20,000mAh power bank with 65W USB-C PD and 15W wireless charging.",
    "features": [
      "20,000mAh",
      "65W USB-C PD",
      "15W wireless",
      "220g slim"
    ],
    "sizes": [
      "10,000mAh",
      "20,000mAh",
      "30,000mAh"
    ],
    "colors": [
      "Space Black",
      "Silver",
      "Navy"
    ],
    "rating": 4.8,
    "reviewCount": 1567,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1804,
    "name": "Privacy Screen Protector iPhone 15 Pro",
    "category": "screen",
    "subcategory": "Protectors",
    "price": 19.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=750&fit=crop&q=80"
    ],
    "description": "9H tempered glass with anti-spy filter and easy installation kit.",
    "features": [
      "9H tempered glass",
      "Anti-spy filter",
      "Easy fit kit",
      "Anti-glare"
    ],
    "sizes": [
      "iPhone 15",
      "iPhone 15 Plus",
      "iPhone 15 Pro",
      "iPhone 15 Pro Max",
      "Samsung S24"
    ],
    "colors": [
      "Standard",
      "Anti-Glare",
      "Blue Light"
    ],
    "rating": 4.6,
    "reviewCount": 3456,
    "badge": null,
    "inStock": true
  },
  {
    "id": 1805,
    "name": "USB-C to Lightning Cable 2m MFi",
    "category": "cables",
    "subcategory": "Cables",
    "price": 24.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Apple MFi certified USB-C to Lightning cable. Braided nylon, 27W fast charge.",
    "features": [
      "Apple MFi",
      "27W fast charge",
      "Braided nylon",
      "2-metre"
    ],
    "sizes": [
      "0.5m",
      "1m",
      "2m",
      "3m"
    ],
    "colors": [
      "Black",
      "White",
      "Midnight",
      "Starlight"
    ],
    "rating": 4.7,
    "reviewCount": 4567,
    "badge": "MFi",
    "inStock": true
  },
  {
    "id": 1806,
    "name": "Wireless Charging Pad Trio",
    "category": "chargers",
    "subcategory": "Wireless",
    "price": 59.99,
    "originalPrice": 79,
    "images": [
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=750&fit=crop&q=80"
    ],
    "description": "3-in-1 pad for phone (15W), AirPods, and Apple Watch simultaneously.",
    "features": [
      "15W phone",
      "AirPods + Watch",
      "Auto-detection",
      "LED night mode"
    ],
    "sizes": [
      "Single",
      "Duo",
      "Trio"
    ],
    "colors": [
      "Black",
      "White"
    ],
    "rating": 4.8,
    "reviewCount": 892,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1807,
    "name": "Phone Grip Ring Holder MagSafe",
    "category": "cases",
    "subcategory": "Accessories",
    "price": 14.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=750&fit=crop&q=80"
    ],
    "description": "MagSafe ring holder and kickstand. 360° rotation, foldable.",
    "features": [
      "MagSafe ring",
      "360° rotation",
      "Kickstand",
      "Foldable flat"
    ],
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Black",
      "Silver",
      "Gold",
      "Rose Gold"
    ],
    "rating": 4.5,
    "reviewCount": 2341,
    "badge": null,
    "inStock": true
  },
  {
    "id": 1808,
    "name": "Clear Case Samsung S24 Ultra",
    "category": "cases",
    "subcategory": "Clear Cases",
    "price": 24.99,
    "originalPrice": 34,
    "images": [
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Military drop-tested clear case with antimicrobial coating and S Pen slot.",
    "features": [
      "Military drop-tested",
      "Antimicrobial",
      "S Pen slot",
      "Anti-yellowing"
    ],
    "sizes": [
      "S24",
      "S24+",
      "S24 Ultra",
      "S23 Ultra"
    ],
    "colors": [
      "Crystal Clear",
      "Black",
      "Frosted",
      "Blue Tint"
    ],
    "rating": 4.6,
    "reviewCount": 1234,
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
