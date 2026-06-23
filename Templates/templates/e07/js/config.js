/* Books & Stationery - PageTurn */
var CFG = {
  brand: "PageTurn",
  tagline: "Every Story Begins with a Page",
  announce: "Buy 3 get 1 free on all Fiction - Free bookmark with every order",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "fiction",
    "name": "Fiction",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "non-fiction",
    "name": "Non-Fiction",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "children",
    "name": "Children",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "stationery",
    "name": "Stationery",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "art",
    "name": "Art & Craft",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "planners",
    "name": "Planners",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 701,
    "name": "The Midnight Library Hardcover",
    "category": "fiction",
    "subcategory": "Contemporary",
    "price": 22.99,
    "originalPrice": 29.99,
    "images": [
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=750&fit=crop&q=80"
    ],
    "description": "A stunning novel about second chances and the meaning of life.",
    "features": [
      "Hardcover",
      "352 pages",
      "Signed available",
      "International bestseller"
    ],
    "sizes": [
      "Paperback",
      "Hardcover",
      "Audio",
      "eBook"
    ],
    "colors": [
      "Standard"
    ],
    "rating": 4.8,
    "reviewCount": 3456,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 702,
    "name": "Leuchtturm1917 Dot Grid Notebook",
    "category": "stationery",
    "subcategory": "Notebooks",
    "price": 19.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1517842264405-72bb906a1936?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=750&fit=crop&q=80"
    ],
    "description": "The benchmark of premium notebooks. 251 numbered pages, acid-free paper.",
    "features": [
      "251 numbered pages",
      "80gsm paper",
      "2 bookmarks",
      "Page stickers"
    ],
    "sizes": [
      "A5",
      "A6",
      "B5",
      "A4"
    ],
    "colors": [
      "Navy",
      "Sage",
      "Black",
      "Powder Pink",
      "Lemon"
    ],
    "rating": 4.9,
    "reviewCount": 2341,
    "badge": null,
    "inStock": true
  },
  {
    "id": 703,
    "name": "Atomic Habits by James Clear",
    "category": "non-fiction",
    "subcategory": "Self-Help",
    "price": 16.99,
    "originalPrice": 22,
    "images": [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Proven framework for building good habits and getting 1% better every day.",
    "features": [
      "#1 NYT Bestseller",
      "336 pages",
      "Research-backed",
      "Practical framework"
    ],
    "sizes": [
      "Paperback",
      "Hardcover",
      "Audio",
      "eBook"
    ],
    "colors": [
      "Standard"
    ],
    "rating": 4.9,
    "reviewCount": 12456,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 704,
    "name": "LAMY Safari Fountain Pen",
    "category": "stationery",
    "subcategory": "Pens",
    "price": 29.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517842264405-72bb906a1936?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Iconic fountain pen with ergonomic grip and stainless steel nib.",
    "features": [
      "ABS plastic body",
      "SS nib",
      "Cartridge/converter",
      "10yr warranty"
    ],
    "sizes": [
      "Extra Fine",
      "Fine",
      "Medium",
      "Broad"
    ],
    "colors": [
      "Black",
      "Blue",
      "Red",
      "Yellow",
      "White"
    ],
    "rating": 4.7,
    "reviewCount": 1234,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 705,
    "name": "Sapiens by Yuval Noah Harari",
    "category": "non-fiction",
    "subcategory": "History",
    "price": 18.99,
    "originalPrice": 24,
    "images": [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=750&fit=crop&q=80"
    ],
    "description": "A brief history of humankind - from stone-age to nuclear age.",
    "features": [
      "464 pages",
      "55 languages",
      "25M+ sold",
      "Illustrated edition"
    ],
    "sizes": [
      "Paperback",
      "Hardcover",
      "Illustrated",
      "Audio"
    ],
    "colors": [
      "Standard"
    ],
    "rating": 4.8,
    "reviewCount": 8901,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 706,
    "name": "Instax Mini 12 Instant Camera",
    "category": "art",
    "subcategory": "Cameras",
    "price": 89.99,
    "originalPrice": 109,
    "images": [
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Compact instant camera with auto exposure and selfie mirror.",
    "features": [
      "Auto exposure",
      "Selfie mirror",
      "Macro mode",
      "60mm lens"
    ],
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Pastel Blue",
      "Blossom Pink",
      "Mint Green",
      "Clay White"
    ],
    "rating": 4.6,
    "reviewCount": 567,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 707,
    "name": "Moleskine Weekly Planner 2026",
    "category": "planners",
    "subcategory": "Planners",
    "price": 24.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517842264405-72bb906a1936?w=600&h=750&fit=crop&q=80"
    ],
    "description": "12-month weekly planner with elastic closure and expandable pocket.",
    "features": [
      "12 months",
      "Weekly layout",
      "Elastic closure",
      "Pocket folder"
    ],
    "sizes": [
      "Pocket A6",
      "Large A5",
      "XL A4"
    ],
    "colors": [
      "Black",
      "Red",
      "Blue",
      "Khaki"
    ],
    "rating": 4.7,
    "reviewCount": 892,
    "badge": null,
    "inStock": true
  },
  {
    "id": 708,
    "name": "Winsor & Newton Watercolour Set",
    "category": "art",
    "subcategory": "Paints",
    "price": 54.99,
    "originalPrice": 69,
    "images": [
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Professional watercolours in a tin. 24-pan set with mixing palette.",
    "features": [
      "24 colours",
      "Professional grade",
      "Mixing palette",
      "Tin storage"
    ],
    "sizes": [
      "12-pan",
      "24-pan",
      "45-pan"
    ],
    "colors": [
      "Standard Set"
    ],
    "rating": 4.8,
    "reviewCount": 678,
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
