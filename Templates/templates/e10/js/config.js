/* Jewelry Store - GoldAura */
var CFG = {
  brand: "GoldAura",
  tagline: "Crafted to Last a Lifetime",
  announce: "Complimentary engraving on all rings - Free luxury gift wrapping",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "rings",
    "name": "Rings",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "necklaces",
    "name": "Necklaces",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "earrings",
    "name": "Earrings",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "bracelets",
    "name": "Bracelets",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "watches",
    "name": "Watches",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "gifts",
    "name": "Gifts",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 1001,
    "name": "Solitaire Diamond Ring 0.5ct",
    "category": "rings",
    "subcategory": "Engagement",
    "price": 1899.99,
    "originalPrice": 2399,
    "images": [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=750&fit=crop&q=80"
    ],
    "description": "0.5ct round brilliant diamond solitaire in 18ct white gold. GIA certified.",
    "features": [
      "0.5ct GIA certified",
      "18ct white gold",
      "VS2 clarity",
      "F colour"
    ],
    "sizes": [
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
    ],
    "colors": [
      "18ct White Gold",
      "18ct Yellow Gold",
      "Platinum",
      "Rose Gold"
    ],
    "rating": 4.9,
    "reviewCount": 234,
    "badge": "GIA",
    "inStock": true
  },
  {
    "id": 1002,
    "name": "18ct Gold Tennis Bracelet",
    "category": "bracelets",
    "subcategory": "Tennis",
    "price": 2499.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Tennis bracelet, 3ct total weight, round brilliant diamonds in 18ct gold.",
    "features": [
      "3ct total weight",
      "Round brilliant",
      "Safety catch",
      "7-inch"
    ],
    "sizes": [
      "6 inch",
      "7 inch",
      "7.5 inch"
    ],
    "colors": [
      "18ct White Gold",
      "18ct Yellow Gold",
      "Platinum"
    ],
    "rating": 4.8,
    "reviewCount": 89,
    "badge": "Luxury",
    "inStock": true
  },
  {
    "id": 1003,
    "name": "Pearl Drop Earrings",
    "category": "earrings",
    "subcategory": "Drop Earrings",
    "price": 299.99,
    "originalPrice": 399,
    "images": [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Freshwater cultured pearl drops in sterling silver with diamond halo.",
    "features": [
      "10mm pearls",
      "Sterling silver",
      "Diamond halo",
      "Hypoallergenic"
    ],
    "sizes": [
      "One Size"
    ],
    "colors": [
      "White Pearl",
      "Black Pearl",
      "Pink Pearl"
    ],
    "rating": 4.7,
    "reviewCount": 456,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1004,
    "name": "Infinity Diamond Necklace",
    "category": "necklaces",
    "subcategory": "Diamond",
    "price": 799.99,
    "originalPrice": 999,
    "images": [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Infinity pendant with 0.25ct diamond pavé on 18-inch 18ct gold chain.",
    "features": [
      "0.25ct diamonds",
      "18ct yellow gold",
      "Lobster clasp",
      "Adjustable"
    ],
    "sizes": [
      "16 inch",
      "18 inch",
      "20 inch"
    ],
    "colors": [
      "18ct Yellow Gold",
      "18ct White Gold",
      "Rose Gold"
    ],
    "rating": 4.8,
    "reviewCount": 678,
    "badge": null,
    "inStock": true
  },
  {
    "id": 1005,
    "name": "Emerald Halo Ring",
    "category": "rings",
    "subcategory": "Gemstone",
    "price": 1299.99,
    "originalPrice": 1699,
    "images": [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Colombian emerald with diamond halo in 18ct yellow gold. GIA certified.",
    "features": [
      "1.2ct emerald",
      "Diamond halo",
      "18ct yellow gold",
      "GIA"
    ],
    "sizes": [
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "colors": [
      "18ct Yellow Gold",
      "18ct White Gold"
    ],
    "rating": 4.7,
    "reviewCount": 123,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1006,
    "name": "Gold Bangle Set of 3",
    "category": "bracelets",
    "subcategory": "Bangles",
    "price": 449.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Trio of stackable gold bangles in polished, hammered, and diamond-cut.",
    "features": [
      "Set of 3",
      "14ct gold fill",
      "3 textures",
      "Stackable"
    ],
    "sizes": [
      "Small 60mm",
      "Medium 65mm",
      "Large 70mm"
    ],
    "colors": [
      "Yellow Gold",
      "Rose Gold",
      "Two-Tone"
    ],
    "rating": 4.6,
    "reviewCount": 345,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1007,
    "name": "Diamond Stud Earrings 0.5ct",
    "category": "earrings",
    "subcategory": "Studs",
    "price": 699.99,
    "originalPrice": 899,
    "images": [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Classic round brilliant diamond studs, 0.25ct each, in 18ct gold with screw backs.",
    "features": [
      "0.5ct total",
      "4-claw setting",
      "Screw-back",
      "GIA certificates"
    ],
    "sizes": [
      "One Size"
    ],
    "colors": [
      "18ct White Gold",
      "18ct Yellow Gold",
      "Platinum",
      "Rose Gold"
    ],
    "rating": 4.9,
    "reviewCount": 789,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1008,
    "name": "Rose Gold Heart Locket",
    "category": "necklaces",
    "subcategory": "Lockets",
    "price": 249.99,
    "originalPrice": 329,
    "images": [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Heart locket in 14ct rose gold. Holds two photos. Engraving available.",
    "features": [
      "14ct rose gold",
      "Holds 2 photos",
      "Engraving available",
      "20\" chain"
    ],
    "sizes": [
      "18 inch",
      "20 inch"
    ],
    "colors": [
      "14ct Rose Gold",
      "14ct Yellow Gold",
      "Sterling Silver"
    ],
    "rating": 4.7,
    "reviewCount": 567,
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
