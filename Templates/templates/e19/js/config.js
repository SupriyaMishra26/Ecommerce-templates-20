/* Computer Store - ByteHub */
var CFG = {
  brand: "ByteHub",
  tagline: "Build. Configure. Dominate.",
  announce: "Free next-day delivery on orders $50+ - Expert pre-build service",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "processors",
    "name": "CPUs",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "graphics",
    "name": "GPUs",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "memory",
    "name": "RAM",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "storage",
    "name": "Storage",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "motherboards",
    "name": "Motherboards",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "peripherals",
    "name": "Peripherals",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 1901,
    "name": "Intel Core i9-14900K",
    "category": "processors",
    "subcategory": "Processors",
    "price": 549.99,
    "originalPrice": 649,
    "images": [
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1593640408182-31c228b29976?w=600&h=750&fit=crop&q=80"
    ],
    "description": "24-core, 6GHz boost, 36MB cache. The flagship desktop processor.",
    "features": [
      "24 cores / 32 threads",
      "6.0GHz boost",
      "36MB L3 cache",
      "LGA1700"
    ],
    "sizes": [
      "Standard"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.9,
    "reviewCount": 567,
    "badge": "Flagship",
    "inStock": true
  },
  {
    "id": 1902,
    "name": "NVIDIA RTX 4090 24GB",
    "category": "graphics",
    "subcategory": "GPUs",
    "price": 1799.99,
    "originalPrice": 1999,
    "images": [
      "https://images.unsplash.com/photo-1593640408182-31c228b29976?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=750&fit=crop&q=80"
    ],
    "description": "16,384 CUDA cores, 24GB GDDR6X. 4K gaming at max settings.",
    "features": [
      "16,384 CUDA cores",
      "24GB GDDR6X",
      "DLSS 3.5",
      "4K/240Hz"
    ],
    "sizes": [
      "Standard 3-slot"
    ],
    "colors": [
      "Founders Edition",
      "ASUS ROG",
      "MSI Gaming X",
      "Gigabyte Aorus"
    ],
    "rating": 4.9,
    "reviewCount": 234,
    "badge": "Ultimate",
    "inStock": true
  },
  {
    "id": 1903,
    "name": "32GB DDR5-6000 RGB RAM Kit",
    "category": "memory",
    "subcategory": "DDR5 RAM",
    "price": 149.99,
    "originalPrice": 199,
    "images": [
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1593640408182-31c228b29976?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Corsair Dominator Titanium DDR5-6000, 32GB (2x16GB), XMP 3.0.",
    "features": [
      "DDR5-6000",
      "32GB (2×16GB)",
      "XMP 3.0",
      "Addressable RGB"
    ],
    "sizes": [
      "16GB (2×8)",
      "32GB (2×16)",
      "64GB (2×32)"
    ],
    "colors": [
      "Black",
      "White",
      "Silver"
    ],
    "rating": 4.8,
    "reviewCount": 345,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1904,
    "name": "Samsung 990 Pro 2TB NVMe SSD",
    "category": "storage",
    "subcategory": "NVMe SSDs",
    "price": 159.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1593640408182-31c228b29976?w=600&h=750&fit=crop&q=80"
    ],
    "description": "7,450 MB/s read, PCIe 4.0 NVMe SSD. 5-year warranty.",
    "features": [
      "7,450 MB/s read",
      "PCIe 4.0",
      "5yr warranty",
      "2TB"
    ],
    "sizes": [
      "1TB",
      "2TB",
      "4TB"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.9,
    "reviewCount": 892,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 1905,
    "name": "ASUS ROG Maximus Z790 Apex",
    "category": "motherboards",
    "subcategory": "Motherboards",
    "price": 449.99,
    "originalPrice": 549,
    "images": [
      "https://images.unsplash.com/photo-1593640408182-31c228b29976?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Z790 extreme overclocking with 24+1 power stages, DDR5-8000+.",
    "features": [
      "24+1 power stages",
      "DDR5-8000+",
      "PCIe 5.0 x16",
      "Thunderbolt 4"
    ],
    "sizes": [
      "ATX"
    ],
    "colors": [
      "Black/Silver"
    ],
    "rating": 4.7,
    "reviewCount": 123,
    "badge": "Pro",
    "inStock": true
  },
  {
    "id": 1906,
    "name": "Mechanical Keyboard TKL Brown Switch",
    "category": "peripherals",
    "subcategory": "Keyboards",
    "price": 129.99,
    "originalPrice": 169,
    "images": [
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1593640408182-31c228b29976?w=600&h=750&fit=crop&q=80"
    ],
    "description": "TKL mechanical keyboard, Cherry MX Brown, PBT keycaps, per-key RGB.",
    "features": [
      "Cherry MX Brown",
      "PBT keycaps",
      "Per-key RGB",
      "USB-C detachable"
    ],
    "sizes": [
      "Full Size",
      "TKL 80%",
      "65%",
      "60%"
    ],
    "colors": [
      "Black",
      "White",
      "Grey"
    ],
    "rating": 4.8,
    "reviewCount": 678,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1907,
    "name": "AMD Ryzen 9 7950X3D",
    "category": "processors",
    "subcategory": "Processors",
    "price": 649.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1593640408182-31c228b29976?w=600&h=750&fit=crop&q=80"
    ],
    "description": "16-core AMD with 3D V-Cache. Ultimate gaming and content creation.",
    "features": [
      "16 cores / 32 threads",
      "5.7GHz boost",
      "3D V-Cache",
      "AM5 socket"
    ],
    "sizes": [
      "Standard"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.9,
    "reviewCount": 234,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1908,
    "name": "Ultra-Wide 34in Curved Monitor",
    "category": "peripherals",
    "subcategory": "Monitors",
    "price": 699.99,
    "originalPrice": 899,
    "images": [
      "https://images.unsplash.com/photo-1593640408182-31c228b29976?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=750&fit=crop&q=80"
    ],
    "description": "34\" 21:9 IPS curved, 3440×1440, 165Hz, 1ms GtG, HDR400.",
    "features": [
      "3440×1440",
      "165Hz refresh",
      "1ms GtG",
      "HDR400"
    ],
    "sizes": [
      "27\" 2K",
      "32\" 4K",
      "34\" UW",
      "38\" UW"
    ],
    "colors": [
      "Black",
      "Space Grey"
    ],
    "rating": 4.7,
    "reviewCount": 345,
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
