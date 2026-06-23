/* Automotive Parts - AutoZone Pro */
var CFG = {
  brand: "AutoZone Pro",
  tagline: "Performance Parts. Expert Advice.",
  announce: "Free fitting guide with every order - Next-day delivery on 50,000+ parts",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "engine",
    "name": "Engine",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "brakes",
    "name": "Brakes",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "suspension",
    "name": "Suspension",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "exterior",
    "name": "Exterior",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "interior",
    "name": "Interior",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "tyres",
    "name": "Tyres & Wheels",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 901,
    "name": "K&N High-Flow Air Filter",
    "category": "engine",
    "subcategory": "Air Filters",
    "price": 64.99,
    "originalPrice": 84,
    "images": [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Reusable performance air filter that increases horsepower. Lifetime warranty.",
    "features": [
      "+5-6HP gain",
      "Washable/reusable",
      "10yr/1M mile warranty",
      "Oiled cotton gauze"
    ],
    "sizes": [
      "2.75\"",
      "3\"",
      "3.5\"",
      "4\""
    ],
    "colors": [
      "Red",
      "Black",
      "Chrome"
    ],
    "rating": 4.8,
    "reviewCount": 1234,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 902,
    "name": "Brembo Sport Brake Kit Front",
    "category": "brakes",
    "subcategory": "Brake Kits",
    "price": 349.99,
    "originalPrice": 449,
    "images": [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Front brake kit with Brembo sport rotors and high-performance pads.",
    "features": [
      "Brembo rotors",
      "Sport brake pads",
      "Dust & fade resistant",
      "Direct bolt-on"
    ],
    "sizes": [
      "Fits Sedans",
      "Fits SUV",
      "Fits Sports Cars"
    ],
    "colors": [
      "Silver",
      "Black"
    ],
    "rating": 4.9,
    "reviewCount": 456,
    "badge": "Pro",
    "inStock": true
  },
  {
    "id": 903,
    "name": "Bilstein B8 Performance Shocks",
    "category": "suspension",
    "subcategory": "Shock Absorbers",
    "price": 289.99,
    "originalPrice": 359,
    "images": [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Monotube performance shock absorber for improved handling.",
    "features": [
      "Monotube design",
      "30% stiffer",
      "OEM replacement",
      "Gas pressure"
    ],
    "sizes": [
      "Front Pair",
      "Rear Pair",
      "Full Set"
    ],
    "colors": [
      "Yellow/Black"
    ],
    "rating": 4.7,
    "reviewCount": 234,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 904,
    "name": "LED Headlight Bulb Kit H7",
    "category": "exterior",
    "subcategory": "Lighting",
    "price": 49.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=750&fit=crop&q=80"
    ],
    "description": "10,000 lumen LED headlights, 6000K white, 50,000-hour lifespan.",
    "features": [
      "10,000 lumens",
      "6000K white",
      "50,000hr",
      "Plug & play"
    ],
    "sizes": [
      "H4",
      "H7",
      "H11",
      "9006",
      "9005"
    ],
    "colors": [
      "6000K White",
      "8000K Ice Blue",
      "Yellow Fog"
    ],
    "rating": 4.6,
    "reviewCount": 2345,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 905,
    "name": "Sport Exhaust Tip 3.5 Pair",
    "category": "exterior",
    "subcategory": "Exhaust",
    "price": 89.99,
    "originalPrice": 119,
    "images": [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Polished T304 stainless exhaust tips, 3.5\" outlet. Pair included.",
    "features": [
      "T304 stainless",
      "3.5\" outlet",
      "Polished",
      "Pair"
    ],
    "sizes": [
      "2.5\"",
      "3\"",
      "3.5\"",
      "4\""
    ],
    "colors": [
      "Polished",
      "Black Chrome",
      "Carbon"
    ],
    "rating": 4.4,
    "reviewCount": 567,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 906,
    "name": "Carbon Fibre Steering Wheel",
    "category": "interior",
    "subcategory": "Steering",
    "price": 249.99,
    "originalPrice": 329,
    "images": [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=750&fit=crop&q=80"
    ],
    "description": "OMP carbon fibre racing steering wheel with D-cut shape. 350mm.",
    "features": [
      "350mm diameter",
      "D-cut shape",
      "Carbon spoke",
      "Alcantara grip"
    ],
    "sizes": [
      "330mm",
      "350mm",
      "370mm"
    ],
    "colors": [
      "Carbon/Alcantara",
      "Carbon/Leather",
      "Full Carbon"
    ],
    "rating": 4.7,
    "reviewCount": 123,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 907,
    "name": "Universal Oil Catch Can",
    "category": "engine",
    "subcategory": "Engine",
    "price": 69.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Baffled oil catch can, 300ml capacity, CNC aluminium.",
    "features": [
      "Baffled design",
      "300ml capacity",
      "AN fittings",
      "CNC aluminium"
    ],
    "sizes": [
      "Universal"
    ],
    "colors": [
      "Black",
      "Silver",
      "Red",
      "Blue"
    ],
    "rating": 4.6,
    "reviewCount": 345,
    "badge": null,
    "inStock": true
  },
  {
    "id": 908,
    "name": "Recaro Sport Seat Single",
    "category": "interior",
    "subcategory": "Seats",
    "price": 899.99,
    "originalPrice": 1199,
    "images": [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Recaro Sport bucket seat with adjustable back angle. FIA homologated.",
    "features": [
      "Recaro Sport",
      "Adjustable backrest",
      "FIA homologated",
      "Harness slots"
    ],
    "sizes": [
      "Narrow",
      "Standard",
      "Wide"
    ],
    "colors": [
      "Black/Red",
      "Black/Silver",
      "Full Black"
    ],
    "rating": 4.9,
    "reviewCount": 89,
    "badge": "Pro",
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
