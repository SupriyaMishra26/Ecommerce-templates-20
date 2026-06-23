/* Home Decor - CasaBella */
var CFG = {
  brand: "CasaBella",
  tagline: "Transform Your Space",
  announce: "Free design consultation - Interior picks - 25% off this week",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "cushions",
    "name": "Cushions & Throws",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "rugs",
    "name": "Rugs",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "wall-art",
    "name": "Wall Art",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "lighting",
    "name": "Lighting",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "vases",
    "name": "Vases",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "candles",
    "name": "Candles",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 1101,
    "name": "Linen Cushion Cover Set 2pc",
    "category": "cushions",
    "subcategory": "Cushions",
    "price": 49.99,
    "originalPrice": 65,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Set of 2 brushed linen cushion covers in warm neutral tones. 50×50cm.",
    "features": [
      "Set of 2",
      "50×50cm",
      "Hidden zip",
      "Brushed linen"
    ],
    "sizes": [
      "40×40cm",
      "50×50cm",
      "60×60cm"
    ],
    "colors": [
      "Warm Sand",
      "Terracotta",
      "Sage",
      "Dusty Blue",
      "Clay"
    ],
    "rating": 4.7,
    "reviewCount": 892,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 1102,
    "name": "Handmade Berber Rug 200×300",
    "category": "rugs",
    "subcategory": "Area Rugs",
    "price": 499.99,
    "originalPrice": 699,
    "images": [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Authentic hand-knotted Berber rug with natural wool and geometric pattern.",
    "features": [
      "Hand-knotted",
      "Natural wool",
      "200×300cm",
      "15mm pile"
    ],
    "sizes": [
      "120×180cm",
      "160×230cm",
      "200×300cm",
      "250×350cm"
    ],
    "colors": [
      "Ivory/Black",
      "Beige/Brown",
      "Cream/Grey",
      "Rust/Cream"
    ],
    "rating": 4.9,
    "reviewCount": 234,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1103,
    "name": "Abstract Canvas Print 80×60cm",
    "category": "wall-art",
    "subcategory": "Canvas Prints",
    "price": 89.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Museum-quality giclée print on gallery-wrapped canvas. Ready to hang.",
    "features": [
      "Gallery-wrapped",
      "Giclée print",
      "Ready to hang",
      "80×60cm"
    ],
    "sizes": [
      "40×30cm",
      "60×45cm",
      "80×60cm",
      "100×75cm"
    ],
    "colors": [
      "Warm Neutral",
      "Earth Tones",
      "Ocean Blues",
      "Desert"
    ],
    "rating": 4.6,
    "reviewCount": 567,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1104,
    "name": "Rattan Pendant Light",
    "category": "lighting",
    "subcategory": "Pendant Lights",
    "price": 149.99,
    "originalPrice": 199,
    "images": [
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Handwoven rattan pendant light. Adjustable cord up to 2.5m.",
    "features": [
      "Handwoven rattan",
      "2.5m cord",
      "E27 fitting",
      "30cm diameter"
    ],
    "sizes": [
      "Small 20cm",
      "Medium 30cm",
      "Large 45cm",
      "XL 60cm"
    ],
    "colors": [
      "Natural",
      "Black",
      "White"
    ],
    "rating": 4.8,
    "reviewCount": 345,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1105,
    "name": "Terracotta Vase Set 3pc",
    "category": "vases",
    "subcategory": "Vases",
    "price": 79.99,
    "originalPrice": 99,
    "images": [
      "https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Set of 3 handmade terracotta vases in graduated sizes with matte glaze.",
    "features": [
      "Set of 3 sizes",
      "Handmade",
      "Matte glaze",
      "Speckled texture"
    ],
    "sizes": [
      "One Set"
    ],
    "colors": [
      "Terracotta",
      "Cream Speckle",
      "Sage Matte",
      "Rust"
    ],
    "rating": 4.7,
    "reviewCount": 678,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 1106,
    "name": "Luxury Soy Candle 300g",
    "category": "candles",
    "subcategory": "Candles",
    "price": 42.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1608831540955-35094d48694a?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Hand-poured 100% soy wax candle in reusable concrete vessel. 60-hour burn.",
    "features": [
      "100% soy wax",
      "60hr burn",
      "Cotton wick",
      "Reusable vessel"
    ],
    "sizes": [
      "150g 35hr",
      "300g 60hr",
      "500g 100hr"
    ],
    "colors": [
      "Wild Fig",
      "Sandalwood",
      "Bergamot",
      "Oud & Amber",
      "Lavender"
    ],
    "rating": 4.9,
    "reviewCount": 1234,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1107,
    "name": "Chunky Knit Throw Blanket",
    "category": "cushions",
    "subcategory": "Throws",
    "price": 89.99,
    "originalPrice": 119,
    "images": [
      "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Chunky knit throw in 100% Peruvian alpaca wool. 130×170cm.",
    "features": [
      "100% alpaca wool",
      "130×170cm",
      "Chunky knit",
      "Machine washable"
    ],
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Oatmeal",
      "Charcoal",
      "Ivory",
      "Dusty Rose",
      "Sage"
    ],
    "rating": 4.8,
    "reviewCount": 456,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1108,
    "name": "Botanical Framed Print Set 3pc",
    "category": "wall-art",
    "subcategory": "Framed Prints",
    "price": 119.99,
    "originalPrice": 159,
    "images": [
      "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Set of 3 botanical prints in natural wood frames. Ready to hang.",
    "features": [
      "Set of 3",
      "30×40cm each",
      "Natural wood",
      "Fixings included"
    ],
    "sizes": [
      "A5 Set",
      "A4 Set",
      "A3 Set"
    ],
    "colors": [
      "Sage Botanical",
      "Desert",
      "Neutral"
    ],
    "rating": 4.6,
    "reviewCount": 345,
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
