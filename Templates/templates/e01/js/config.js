/* Electronics Store - TechVolt */
var CFG = {
  brand: "TechVolt",
  tagline: "Power Your World with Technology",
  announce: "Free shipping on orders ?999+ - Latest gadgets now in stock",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "smartphones",
    "name": "Smartphones",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "laptops",
    "name": "Laptops",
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
    "id": "wearables",
    "name": "Wearables",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "tablets",
    "name": "Tablets",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "cameras",
    "name": "Cameras",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 101,
    "name": "ProMax 15 Smartphone",
    "category": "smartphones",
    "subcategory": "Smartphones",
    "price": 999.99,
    "originalPrice": 1199,
    "images": [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=750&fit=crop&q=80"
    ],
    "description": "6.7-inch OLED display, 200MP camera, 5G connectivity, 48-hour battery life.",
    "features": [
      "200MP main camera",
      "6.7\" OLED 120Hz",
      "5G enabled",
      "4800mAh battery"
    ],
    "sizes": [
      "128GB",
      "256GB",
      "512GB",
      "1TB"
    ],
    "colors": [
      "Midnight Black",
      "Alpine White",
      "Titanium Blue",
      "Rose Gold"
    ],
    "rating": 4.8,
    "reviewCount": 1243,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 102,
    "name": "UltraBook Pro 14",
    "category": "laptops",
    "subcategory": "Laptops",
    "price": 1299.99,
    "originalPrice": 1599,
    "images": [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=750&fit=crop&q=80"
    ],
    "description": "14-inch 2K display, Intel Core i9, 32GB RAM, 1TB NVMe SSD.",
    "features": [
      "Intel Core i9",
      "32GB DDR5 RAM",
      "1TB NVMe SSD",
      "14\" 2K 144Hz"
    ],
    "sizes": [
      "16GB/512GB",
      "32GB/1TB"
    ],
    "colors": [
      "Space Gray",
      "Silver",
      "Midnight"
    ],
    "rating": 4.9,
    "reviewCount": 567,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 103,
    "name": "SoundPro ANC Headphones",
    "category": "audio",
    "subcategory": "Headphones",
    "price": 299.99,
    "originalPrice": 399,
    "images": [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Industry-leading ANC with 30-hour battery.",
    "features": [
      "40dB ANC",
      "30hr battery",
      "Hi-Res Audio",
      "Multi-device"
    ],
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Matte Black",
      "Cream White",
      "Navy Blue"
    ],
    "rating": 4.7,
    "reviewCount": 892,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 104,
    "name": "SmartWatch Series X",
    "category": "wearables",
    "subcategory": "Smartwatches",
    "price": 449.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Advanced health monitoring, GPS, ECG, blood oxygen, 5-day battery.",
    "features": [
      "ECG & Blood Oxygen",
      "Built-in GPS",
      "Always-on display",
      "50m waterproof"
    ],
    "sizes": [
      "40mm",
      "44mm",
      "49mm"
    ],
    "colors": [
      "Black",
      "Silver",
      "Gold",
      "Green"
    ],
    "rating": 4.6,
    "reviewCount": 2341,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 105,
    "name": "TabPad Ultra 12.9",
    "category": "tablets",
    "subcategory": "Tablets",
    "price": 799.99,
    "originalPrice": 999,
    "images": [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=600&h=750&fit=crop&q=80"
    ],
    "description": "12.9-inch Liquid Retina XDR display, M3 chip.",
    "features": [
      "M3 chip",
      "12.9\" Retina XDR",
      "USB-C Thunderbolt",
      "12hr battery"
    ],
    "sizes": [
      "256GB",
      "512GB",
      "1TB"
    ],
    "colors": [
      "Space Gray",
      "Silver",
      "Gold",
      "Blue"
    ],
    "rating": 4.8,
    "reviewCount": 431,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 106,
    "name": "MirrorMax DSLR Camera",
    "category": "cameras",
    "subcategory": "Cameras",
    "price": 1199.99,
    "originalPrice": 1499,
    "images": [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=750&fit=crop&q=80"
    ],
    "description": "45MP full-frame sensor, 8K video, weather-sealed body.",
    "features": [
      "45MP full-frame",
      "8K 30fps video",
      "Weather sealed",
      "1200-shot battery"
    ],
    "sizes": [
      "Body Only",
      "Kit 24-70mm"
    ],
    "colors": [
      "Black"
    ],
    "rating": 4.9,
    "reviewCount": 178,
    "badge": null,
    "inStock": true
  },
  {
    "id": 107,
    "name": "BudPro Wireless Earbuds",
    "category": "audio",
    "subcategory": "Earbuds",
    "price": 149.99,
    "originalPrice": 199,
    "images": [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1606741965429-02919b0f0fbf?w=600&h=750&fit=crop&q=80"
    ],
    "description": "True wireless earbuds with hybrid ANC and 36-hour total battery.",
    "features": [
      "Hybrid ANC",
      "36hr battery",
      "IPX5",
      "Spatial audio"
    ],
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Obsidian",
      "Starlight",
      "Mauve"
    ],
    "rating": 4.5,
    "reviewCount": 3021,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 108,
    "name": "GamingPC RTX 4090",
    "category": "laptops",
    "subcategory": "Gaming",
    "price": 2499.99,
    "originalPrice": 2999,
    "images": [
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1593640408182-31c228b29976?w=600&h=750&fit=crop&q=80"
    ],
    "description": "RTX 4090, i9 processor, 64GB RAM for ultimate gaming.",
    "features": [
      "RTX 4090 16GB",
      "Intel i9",
      "64GB DDR5",
      "240Hz QHD"
    ],
    "sizes": [
      "Standard"
    ],
    "colors": [
      "Black",
      "White"
    ],
    "rating": 4.8,
    "reviewCount": 234,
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
