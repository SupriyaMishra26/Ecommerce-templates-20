/* Watches Store - ChronoElite */
var CFG = {
  brand: "ChronoElite",
  tagline: "Time, Perfected",
  announce: "Complimentary strap with every watch - Swiss movement certified",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "luxury",
    "name": "Luxury",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "sport",
    "name": "Sport",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "smart",
    "name": "Smartwatches",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "dress",
    "name": "Dress",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "dive",
    "name": "Dive",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "pilot",
    "name": "Pilot",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 1701,
    "name": "Calibre 36 Automatic GMT",
    "category": "luxury",
    "subcategory": "GMT",
    "price": 3499.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Swiss automatic GMT with bidirectional bezel, sapphire crystal, exhibition caseback.",
    "features": [
      "Swiss ETA movement",
      "Sapphire crystal",
      "Exhibition caseback",
      "200m WR"
    ],
    "sizes": [
      "38mm",
      "40mm",
      "42mm"
    ],
    "colors": [
      "Silver/Blue",
      "Gold/Black",
      "Steel/White"
    ],
    "rating": 4.9,
    "reviewCount": 89,
    "badge": "Swiss Made",
    "inStock": true
  },
  {
    "id": 1702,
    "name": "Alpha Sport Chronograph",
    "category": "sport",
    "subcategory": "Chrono",
    "price": 799.99,
    "originalPrice": 999,
    "images": [
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Japanese automatic chronograph with tachymetre bezel, 100m WR.",
    "features": [
      "Japan automatic",
      "Tachymetre bezel",
      "100m WR",
      "41mm case"
    ],
    "sizes": [
      "38mm",
      "41mm"
    ],
    "colors": [
      "Black/Orange",
      "Blue/Silver",
      "Black/Red",
      "Silver/Green"
    ],
    "rating": 4.8,
    "reviewCount": 234,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1703,
    "name": "Vertex Ultra Smartwatch",
    "category": "smart",
    "subcategory": "Smartwatches",
    "price": 449.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Titanium smartwatch with AMOLED display, 7-day battery, GPS.",
    "features": [
      "Titanium case",
      "AMOLED",
      "7-day battery",
      "GPS + Heart rate"
    ],
    "sizes": [
      "40mm",
      "44mm"
    ],
    "colors": [
      "Titanium/Black",
      "Gold/Brown",
      "Silver/White"
    ],
    "rating": 4.7,
    "reviewCount": 456,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1704,
    "name": "Slim Dress Watch",
    "category": "dress",
    "subcategory": "Dress",
    "price": 599.99,
    "originalPrice": 799,
    "images": [
      "https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Ultra-slim 6.8mm dress watch with hand-wound Swiss movement.",
    "features": [
      "6.8mm thin",
      "Hand-wound Swiss",
      "36mm case",
      "Calfskin strap"
    ],
    "sizes": [
      "32mm",
      "36mm"
    ],
    "colors": [
      "Silver/White",
      "Gold/Cream",
      "Rose Gold/Pink"
    ],
    "rating": 4.8,
    "reviewCount": 123,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1705,
    "name": "ProDive 300m Automatic",
    "category": "dive",
    "subcategory": "Dive",
    "price": 1199.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=750&fit=crop&q=80"
    ],
    "description": "300m dive watch with helium escape valve and unidirectional bezel.",
    "features": [
      "300m WR",
      "Helium escape valve",
      "BGW9 luminous",
      "Unidirectional bezel"
    ],
    "sizes": [
      "42mm",
      "44mm"
    ],
    "colors": [
      "Black/Red",
      "Blue/Silver",
      "Green/Steel",
      "All Black"
    ],
    "rating": 4.9,
    "reviewCount": 178,
    "badge": "Pro",
    "inStock": true
  },
  {
    "id": 1706,
    "name": "Navigator Pilot Watch",
    "category": "pilot",
    "subcategory": "Pilot",
    "price": 899.99,
    "originalPrice": 1199,
    "images": [
      "https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Pilot watch with slide rule bezel, Swiss automatic, AR-coated crystal.",
    "features": [
      "Slide rule bezel",
      "Swiss automatic",
      "AR crystal",
      "45mm case"
    ],
    "sizes": [
      "40mm",
      "45mm"
    ],
    "colors": [
      "Black",
      "Brown Leather",
      "Green"
    ],
    "rating": 4.7,
    "reviewCount": 145,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1707,
    "name": "Field Watch Canvas Strap",
    "category": "sport",
    "subcategory": "Field",
    "price": 329.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Military-inspired field watch with vintage patina dial and Japanese automatic.",
    "features": [
      "Japanese automatic",
      "Canvas strap",
      "Vintage patina",
      "100m WR"
    ],
    "sizes": [
      "38mm",
      "40mm"
    ],
    "colors": [
      "Cream/Canvas",
      "Black/Black",
      "Olive/Canvas"
    ],
    "rating": 4.6,
    "reviewCount": 234,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1708,
    "name": "Gold-Plated Skeleton Watch",
    "category": "luxury",
    "subcategory": "Skeleton",
    "price": 1899.99,
    "originalPrice": 2399,
    "images": [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Open-heart skeleton in 18ct gold-plated case with alligator strap.",
    "features": [
      "Skeleton dial",
      "18ct gold plate",
      "Swiss automatic",
      "Alligator strap"
    ],
    "sizes": [
      "40mm",
      "44mm"
    ],
    "colors": [
      "Gold/Black",
      "Gold/Brown",
      "Bicolour"
    ],
    "rating": 4.8,
    "reviewCount": 67,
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
