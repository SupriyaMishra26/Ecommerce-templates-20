/* Baby Products - TinySteps */
var CFG = {
  brand: "TinySteps",
  tagline: "Gentle Care for Little Ones",
  announce: "Paediatrician-approved only - Free baby guide with first order",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "feeding",
    "name": "Feeding",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "sleeping",
    "name": "Sleeping",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "bathing",
    "name": "Bath",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "clothing",
    "name": "Clothing",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "safety",
    "name": "Safety",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "toys",
    "name": "Toys",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 1301,
    "name": "Philips Avent Natural Bottle Set",
    "category": "feeding",
    "subcategory": "Bottles",
    "price": 29.99,
    "originalPrice": 39,
    "images": [
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Natural latch bottle set with anti-colic airfree vent. Reduces colic.",
    "features": [
      "Anti-colic vent",
      "BPA free",
      "260ml x3",
      "Natural teat"
    ],
    "sizes": [
      "125ml Set",
      "260ml Set",
      "330ml Set"
    ],
    "colors": [
      "Pink",
      "Blue",
      "Neutral"
    ],
    "rating": 4.8,
    "reviewCount": 2341,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 1302,
    "name": "Ergobaby Omni 360 Carrier",
    "category": "safety",
    "subcategory": "Carriers",
    "price": 169.99,
    "originalPrice": 219,
    "images": [
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=750&fit=crop&q=80"
    ],
    "description": "All-position carrier with 4 carry positions and lumbar support.",
    "features": [
      "4 carry positions",
      "Newborn ready",
      "Lumbar support",
      "Up to 20kg"
    ],
    "sizes": [
      "Standard",
      "Cool Air Mesh"
    ],
    "colors": [
      "Black",
      "Grey",
      "Camel",
      "Navy"
    ],
    "rating": 4.9,
    "reviewCount": 1234,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1303,
    "name": "SnuzPod 4 Bedside Crib",
    "category": "sleeping",
    "subcategory": "Cribs",
    "price": 299.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&h=750&fit=crop&q=80"
    ],
    "description": "3-in-1 bedside crib for safe co-sleeping. Adjustable height, breathable sides.",
    "features": [
      "3-in-1 design",
      "Breathable mesh",
      "Zip-down panel",
      "0-6 months"
    ],
    "sizes": [
      "Standard"
    ],
    "colors": [
      "White",
      "Dove",
      "Scandi"
    ],
    "rating": 4.8,
    "reviewCount": 567,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1304,
    "name": "Mustela Gentle Cleansing Gel",
    "category": "bathing",
    "subcategory": "Body Wash",
    "price": 12.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=750&fit=crop&q=80"
    ],
    "description": "2-in-1 cleansing gel for hair and body. Hypoallergenic, tear-free.",
    "features": [
      "Tear-free",
      "Hypoallergenic",
      "Dermatologist tested",
      "200ml"
    ],
    "sizes": [
      "200ml",
      "400ml"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.8,
    "reviewCount": 3456,
    "badge": null,
    "inStock": true
  },
  {
    "id": 1305,
    "name": "HD Baby Monitor with Camera",
    "category": "safety",
    "subcategory": "Monitors",
    "price": 89.99,
    "originalPrice": 119,
    "images": [
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=750&fit=crop&q=80"
    ],
    "description": "1080p baby monitor with night vision, two-way audio, temperature alert.",
    "features": [
      "1080p HD",
      "Night vision",
      "Two-way audio",
      "Temperature alert"
    ],
    "sizes": [
      "Single Camera",
      "Twin Camera"
    ],
    "colors": [
      "White",
      "Grey"
    ],
    "rating": 4.7,
    "reviewCount": 1567,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1306,
    "name": "Organic Cotton Sleepsuits 3pk",
    "category": "clothing",
    "subcategory": "Sleepsuits",
    "price": 24.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Set of 3 GOTS-certified organic cotton sleepsuits with poppers.",
    "features": [
      "100% organic cotton",
      "Set of 3",
      "Envelope neck",
      "GOTS certified"
    ],
    "sizes": [
      "0-3m",
      "3-6m",
      "6-9m",
      "9-12m",
      "12-18m"
    ],
    "colors": [
      "Pink Set",
      "Blue Set",
      "Neutral Set",
      "Rainbow"
    ],
    "rating": 4.9,
    "reviewCount": 892,
    "badge": "Organic",
    "inStock": true
  },
  {
    "id": 1307,
    "name": "Tommee Tippee Electric Steriliser",
    "category": "feeding",
    "subcategory": "Sterilisers",
    "price": 59.99,
    "originalPrice": 79,
    "images": [
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Electric steam steriliser. 6 bottles in 5 minutes.",
    "features": [
      "5-minute cycle",
      "Holds 6 bottles",
      "24hr sterility",
      "BPA free tongs"
    ],
    "sizes": [
      "Standard",
      "Portable Mini"
    ],
    "colors": [
      "White",
      "White/Teal"
    ],
    "rating": 4.7,
    "reviewCount": 2341,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1308,
    "name": "Sensory Play Mat with Arch",
    "category": "toys",
    "subcategory": "Play Mats",
    "price": 79.99,
    "originalPrice": 99,
    "images": [
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Padded play mat with hanging sensory toys and tummy time mirror.",
    "features": [
      "Foldable mat",
      "5 hanging toys",
      "Tummy time mirror",
      "Machine washable"
    ],
    "sizes": [
      "Standard",
      "XL"
    ],
    "colors": [
      "Rainbow",
      "Neutral",
      "Forest",
      "Ocean"
    ],
    "rating": 4.8,
    "reviewCount": 678,
    "badge": "New",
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
