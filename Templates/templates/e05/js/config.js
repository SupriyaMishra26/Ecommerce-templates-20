/* Pharmacy - HealthFirst */
var CFG = {
  brand: "HealthFirst",
  tagline: "Your Health, Our Priority",
  announce: "Same-day prescription delivery - Free health consultations available",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "vitamins",
    "name": "Vitamins",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "skincare",
    "name": "Skin Care",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "medical",
    "name": "Medical Devices",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "pain-relief",
    "name": "Pain Relief",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "diabetes",
    "name": "Diabetes",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "baby-health",
    "name": "Baby Health",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 501,
    "name": "Daily Multivitamin Complete",
    "category": "vitamins",
    "subcategory": "Multivitamins",
    "price": 24.99,
    "originalPrice": 32,
    "images": [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1576671081837-49000212a370?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Comprehensive daily multivitamin with 25+ essential nutrients.",
    "features": [
      "25+ nutrients",
      "Once-daily",
      "Allergen-free",
      "GMP certified"
    ],
    "sizes": [
      "30-day",
      "60-day",
      "90-day"
    ],
    "colors": [
      "Standard",
      "Senior 50+",
      "Women",
      "Men"
    ],
    "rating": 4.7,
    "reviewCount": 2341,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 502,
    "name": "Omega-3 Fish Oil 1000mg",
    "category": "vitamins",
    "subcategory": "Omega-3",
    "price": 19.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=750&fit=crop&q=80"
    ],
    "description": "High-potency omega-3 with EPA and DHA for heart, brain, and joint health.",
    "features": [
      "1000mg per softgel",
      "EPA 180mg + DHA 120mg",
      "Enteric coated",
      "No aftertaste"
    ],
    "sizes": [
      "60 softgels",
      "120 softgels",
      "180 softgels"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.8,
    "reviewCount": 1567,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 503,
    "name": "Blood Pressure Monitor",
    "category": "medical",
    "subcategory": "Monitoring",
    "price": 49.99,
    "originalPrice": 65,
    "images": [
      "https://images.unsplash.com/photo-1631815588090-d4bfec5b1b89?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Clinically validated upper-arm BP monitor with Bluetooth and app connectivity.",
    "features": [
      "Clinically validated",
      "Bluetooth app",
      "60-reading memory",
      "Arrhythmia detection"
    ],
    "sizes": [
      "Standard Cuff",
      "Large Cuff"
    ],
    "colors": [
      "White",
      "Grey"
    ],
    "rating": 4.6,
    "reviewCount": 789,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 504,
    "name": "Vitamin D3 + K2 Drops",
    "category": "vitamins",
    "subcategory": "Vitamin D",
    "price": 18.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1576671081837-49000212a370?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Synergistic D3 and K2 for bone, immune, and cardiovascular health.",
    "features": [
      "2000 IU Vitamin D3",
      "100mcg Vitamin K2",
      "Liquid drops",
      "5-month supply"
    ],
    "sizes": [
      "50ml",
      "100ml"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.9,
    "reviewCount": 892,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 505,
    "name": "Pulse Oximeter Pro",
    "category": "medical",
    "subcategory": "Monitoring",
    "price": 39.99,
    "originalPrice": 49,
    "images": [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1631815588090-d4bfec5b1b89?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Accurate SpO2 and pulse rate measurement with OLED display.",
    "features": [
      "SpO2 + Pulse",
      "OLED display",
      "12hr battery",
      "Medical grade"
    ],
    "sizes": [
      "One Size"
    ],
    "colors": [
      "White",
      "Black",
      "Blue"
    ],
    "rating": 4.5,
    "reviewCount": 1234,
    "badge": null,
    "inStock": true
  },
  {
    "id": 506,
    "name": "Ibuprofen 400mg 24 tabs",
    "category": "pain-relief",
    "subcategory": "Pain Relief",
    "price": 4.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Fast-acting ibuprofen 400mg for pain, inflammation, and fever.",
    "features": [
      "400mg Ibuprofen",
      "Anti-inflammatory",
      "Fever reduction",
      "Fast-acting"
    ],
    "sizes": [
      "24 tablets",
      "48 tablets"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.4,
    "reviewCount": 5678,
    "badge": null,
    "inStock": true
  },
  {
    "id": 507,
    "name": "Zinc + Vitamin C Immune Pack",
    "category": "vitamins",
    "subcategory": "Immune Support",
    "price": 16.99,
    "originalPrice": 22,
    "images": [
      "https://images.unsplash.com/photo-1576671081837-49000212a370?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Dual-action immune support: Zinc 15mg and Vitamin C 1000mg with elderberry.",
    "features": [
      "Zinc 15mg",
      "Vitamin C 1000mg",
      "Elderberry extract",
      "60 effervescent"
    ],
    "sizes": [
      "30 tabs",
      "60 tabs"
    ],
    "colors": [
      "Orange",
      "Blackcurrant",
      "Raspberry"
    ],
    "rating": 4.7,
    "reviewCount": 1234,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 508,
    "name": "Digital Ear Thermometer",
    "category": "medical",
    "subcategory": "Temperature",
    "price": 29.99,
    "originalPrice": 39,
    "images": [
      "https://images.unsplash.com/photo-1631815588090-d4bfec5b1b89?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Infrared ear thermometer with 1-second reading and fever alert.",
    "features": [
      "1-second reading",
      "Fever alert",
      "99-reading memory",
      "Backlit display"
    ],
    "sizes": [
      "One Size"
    ],
    "colors": [
      "White/Teal",
      "White/Blue"
    ],
    "rating": 4.6,
    "reviewCount": 2567,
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
