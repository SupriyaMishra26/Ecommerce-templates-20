/* Digital Products - PixelVault */
var CFG = {
  brand: "PixelVault",
  tagline: "Creative Assets. Instant Download.",
  announce: "New releases every week - Commercial licence included",
};

/* Override shared product data */
var CATEGORIES = [
  {
    "id": "templates",
    "name": "Templates",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "presets",
    "name": "Presets",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "ebooks",
    "name": "eBooks",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "courses",
    "name": "Courses",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "fonts",
    "name": "Fonts",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  },
  {
    "id": "mockups",
    "name": "Mockups",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    "count": 8
  }
];
var PRODUCTS = [
  {
    "id": 1401,
    "name": "Notion Business OS Bundle",
    "category": "templates",
    "subcategory": "Notion",
    "price": 49.99,
    "originalPrice": 79,
    "images": [
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=750&fit=crop&q=80"
    ],
    "description": "20 templates: CRM, OKR tracker, project manager, and client portal.",
    "features": [
      "20 templates",
      "CRM + OKR",
      "Video tutorials",
      "Lifetime updates"
    ],
    "sizes": [
      "Single",
      "Bundle x5",
      "Pro Bundle"
    ],
    "colors": [
      "Dark",
      "Light",
      "System"
    ],
    "rating": 4.9,
    "reviewCount": 1234,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 1402,
    "name": "Moody Film Lightroom Presets 50pc",
    "category": "presets",
    "subcategory": "Lightroom",
    "price": 29.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=750&fit=crop&q=80"
    ],
    "description": "50 professional film-emulation presets for Lightroom Mobile and Desktop.",
    "features": [
      "50 presets",
      "LR Mobile + Desktop",
      "Video LUTs",
      "Commercial licence"
    ],
    "sizes": [
      "50 Pack",
      "100 Pack",
      "Mega Bundle"
    ],
    "colors": [
      "Moody Film",
      "Bright & Airy",
      "Dark & Moody"
    ],
    "rating": 4.8,
    "reviewCount": 3456,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1403,
    "name": "Freelancer Business Bible eBook",
    "category": "ebooks",
    "subcategory": "Business",
    "price": 19.99,
    "originalPrice": 34,
    "images": [
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=750&fit=crop&q=80"
    ],
    "description": "280-page guide on pricing, contracts, client management, and scaling.",
    "features": [
      "280 pages PDF",
      "Contract templates",
      "Pricing calculator",
      "Lifetime updates"
    ],
    "sizes": [
      "PDF",
      "PDF + Workbook",
      "Bundle"
    ],
    "colors": [
      "Standard"
    ],
    "rating": 4.7,
    "reviewCount": 892,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1404,
    "name": "UI/UX Design Masterclass Course",
    "category": "courses",
    "subcategory": "Design",
    "price": 89.99,
    "originalPrice": 149,
    "images": [
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=600&h=750&fit=crop&q=80"
    ],
    "description": "40+ hours. Figma, design systems, user research, and portfolio building.",
    "features": [
      "40+ hours video",
      "Figma included",
      "Certificate",
      "Lifetime access"
    ],
    "sizes": [
      "Basic",
      "Pro + Mentorship",
      "Team"
    ],
    "colors": [
      "Self-Paced",
      "With Mentorship"
    ],
    "rating": 4.9,
    "reviewCount": 2341,
    "badge": "Bestseller",
    "inStock": true
  },
  {
    "id": 1405,
    "name": "Social Media Template Pack Canva",
    "category": "templates",
    "subcategory": "Social Media",
    "price": 24.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=750&fit=crop&q=80"
    ],
    "description": "200 editable Canva templates for Instagram, TikTok, LinkedIn.",
    "features": [
      "200 templates",
      "8 platforms",
      "Fully editable",
      "Commercial licence"
    ],
    "sizes": [
      "200 Templates",
      "500 Templates",
      "Annual"
    ],
    "colors": [
      "Dark Theme",
      "Light Theme",
      "Colourful"
    ],
    "rating": 4.6,
    "reviewCount": 4567,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1406,
    "name": "Satoshi Modern Sans Serif Font",
    "category": "fonts",
    "subcategory": "Sans-Serif",
    "price": 39.99,
    "originalPrice": 59,
    "images": [
      "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Geometric sans-serif, 9 weights with italics. OTF + WOFF2 included.",
    "features": [
      "9 weights",
      "Matching italics",
      "OTF + WOFF2",
      "300 glyphs"
    ],
    "sizes": [
      "Single",
      "Studio",
      "Extended"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.8,
    "reviewCount": 678,
    "badge": "Sale",
    "inStock": true
  },
  {
    "id": 1407,
    "name": "Minimalist Scene Mockup Bundle",
    "category": "mockups",
    "subcategory": "Scenes",
    "price": 34.99,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=750&fit=crop&q=80"
    ],
    "description": "150 minimal PSD mockups with smart objects and light/dark variants.",
    "features": [
      "150 scenes",
      "Smart objects",
      "5000×5000px",
      "Light + dark"
    ],
    "sizes": [
      "150 Scenes",
      "300 Scenes",
      "Mega Bundle"
    ],
    "colors": [
      "Light",
      "Dark",
      "Mixed"
    ],
    "rating": 4.7,
    "reviewCount": 1234,
    "badge": "New",
    "inStock": true
  },
  {
    "id": 1408,
    "name": "Brand Identity Kit Figma",
    "category": "templates",
    "subcategory": "Branding",
    "price": 59.99,
    "originalPrice": 79,
    "images": [
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=600&h=750&fit=crop&q=80"
    ],
    "description": "Complete brand kit: logo system, colour palettes, typography, stationery.",
    "features": [
      "Figma source",
      "Logo system",
      "50+ elements",
      "Brand guide"
    ],
    "sizes": [
      "Standard",
      "Pro + XD",
      "Agency Bundle"
    ],
    "colors": [
      "One"
    ],
    "rating": 4.8,
    "reviewCount": 567,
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
