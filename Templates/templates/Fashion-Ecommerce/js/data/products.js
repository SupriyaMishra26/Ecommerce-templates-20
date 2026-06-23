/* ============================================================
   PRODUCT DATA — Unsplash real images
   ============================================================ */

export const CATEGORIES = [
  {
    id: "men",
    name: "Men",
    description: "Modern essentials for the contemporary man",
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&h=400&fit=crop&q=80",
    subcategories: ["T-Shirts", "Shirts", "Pants", "Jackets", "Shoes"],
  },
  {
    id: "women",
    name: "Women",
    description: "Effortless style for every occasion",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop&q=80",
    subcategories: ["Dresses", "Tops", "Pants", "Jackets", "Shoes"],
  },
  {
    id: "accessories",
    name: "Accessories",
    description: "The perfect finishing touch",
    image: "https://images.unsplash.com/photo-1584917865442-a6609b1d25d3?w=600&h=400&fit=crop&q=80",
    subcategories: ["Bags", "Watches", "Belts", "Sunglasses", "Hats"],
  },
  {
    id: "footwear",
    name: "Footwear",
    description: "Step up your style game",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&q=80",
    subcategories: ["Sneakers", "Boots", "Sandals", "Formal", "Sport"],
  },
];

export const PRODUCTS = [
  // ── Men ─────────────────────────────────────────────────────
  {
    id: 1,
    name: "Classic Cotton T-Shirt",
    category: "men",
    subcategory: "T-Shirts",
    price: 29.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "A timeless wardrobe staple crafted from 100% organic cotton. Relaxed fit with a clean, minimal silhouette that pairs with everything.",
    features: ["100% organic cotton", "Pre-shrunk fabric", "Double-stitched seams", "Machine washable"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black", "Navy", "Gray"],
    rating: 4.5,
    reviewCount: 128,
    badge: null,
    inStock: true,
  },
  {
    id: 2,
    name: "Oxford Button-Down Shirt",
    category: "men",
    subcategory: "Shirts",
    price: 64.99,
    originalPrice: 89.99,
    images: [
      "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1603252109612-bf3f4d7d4e5a?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "A refined Oxford shirt woven from premium cotton. Features a point collar, chest pocket, and single-button cuffs.",
    features: ["Premium Oxford weave", "Button-down collar", "Chest pocket", "Regular fit"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Blue", "Pink", "Gray"],
    rating: 4.7,
    reviewCount: 94,
    badge: "Sale",
    inStock: true,
  },
  {
    id: 3,
    name: "Slim Chino Pants",
    category: "men",
    subcategory: "Pants",
    price: 79.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1490578474895-399ad4ea5154?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Modern slim-fit chinos in a stretch twill fabric. Comfortable enough for all-day wear, polished enough for the office.",
    features: ["Stretch twill blend", "Slim fit", "5-pocket styling", "Internal drawstring"],
    sizes: ["28x30", "30x30", "32x30", "32x32", "34x30", "34x32", "36x32"],
    colors: ["Khaki", "Navy", "Olive", "Black"],
    rating: 4.4,
    reviewCount: 67,
    badge: null,
    inStock: true,
  },
  {
    id: 4,
    name: "Bomber Jacket",
    category: "men",
    subcategory: "Jackets",
    price: 149.99,
    originalPrice: 199.99,
    images: [
      "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "A contemporary take on the classic bomber. Lightweight nylon shell with a satin lining and ribbed cuffs.",
    features: ["Nylon shell", "Satin lining", "Ribbed cuffs & hem", "Side pockets"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Olive", "Navy"],
    rating: 4.8,
    reviewCount: 45,
    badge: "Sale",
    inStock: true,
  },
  {
    id: 5,
    name: "Merino Wool Sweater",
    category: "men",
    subcategory: "T-Shirts",
    price: 119.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Luxuriously soft merino wool crew neck. Naturally temperature-regulating and odor-resistant.",
    features: ["100% merino wool", "Crew neck", "Ribbed collar & cuffs", "Machine washable"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Charcoal", "Camel", "Forest Green", "Navy"],
    rating: 4.9,
    reviewCount: 83,
    badge: "New",
    inStock: true,
  },
  {
    id: 6,
    name: "Relaxed Linen Shirt",
    category: "men",
    subcategory: "Shirts",
    price: 54.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Breathable summer linen shirt with a relaxed fit. Perfect for beach days or casual summer evenings.",
    features: ["100% linen", "Relaxed fit", "Button-front", "Roll-up sleeves"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Sage", "Sand", "Terracotta"],
    rating: 4.3,
    reviewCount: 52,
    badge: null,
    inStock: true,
  },

  // ── Women ────────────────────────────────────────────────────
  {
    id: 7,
    name: "Silk Slip Dress",
    category: "women",
    subcategory: "Dresses",
    price: 134.99,
    originalPrice: 179.99,
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "A fluid silk-feel slip dress that transitions effortlessly from day to evening. Adjustable spaghetti straps.",
    features: ["Silk-feel satin", "Adjustable straps", "Midi length", "Slip-on style"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Champagne", "Black", "Dusty Rose", "Sage"],
    rating: 4.7,
    reviewCount: 112,
    badge: "Sale",
    inStock: true,
  },
  {
    id: 8,
    name: "Linen Wide-Leg Pants",
    category: "women",
    subcategory: "Pants",
    price: 89.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1495385794356-15371f348fd1?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Effortlessly cool wide-leg linen trousers. High-waisted silhouette with a relaxed, flowing drape.",
    features: ["100% linen", "High-waist", "Wide leg", "Side pockets", "Elastic waistband"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ecru", "Black", "Cobalt", "Terracotta"],
    rating: 4.6,
    reviewCount: 78,
    badge: null,
    inStock: true,
  },
  {
    id: 9,
    name: "Ribbed Crop Top",
    category: "women",
    subcategory: "Tops",
    price: 34.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Stretchy ribbed crop top with a snug, flattering fit. Versatile wardrobe piece for layering or styling solo.",
    features: ["Ribbed jersey", "Cropped length", "Stretch fabric", "Minimal seams"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["White", "Black", "Lavender", "Mocha"],
    rating: 4.4,
    reviewCount: 145,
    badge: "New",
    inStock: true,
  },
  {
    id: 10,
    name: "Trench Coat",
    category: "women",
    subcategory: "Jackets",
    price: 229.99,
    originalPrice: 299.99,
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "A timeless trench coat in a water-resistant cotton gabardine. Double-breasted with a belted waist.",
    features: ["Cotton gabardine", "Water-resistant", "Double-breasted", "Belt & D-ring buckle"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Camel", "Black", "Ecru"],
    rating: 4.9,
    reviewCount: 61,
    badge: "Sale",
    inStock: true,
  },
  {
    id: 11,
    name: "Flowy Maxi Dress",
    category: "women",
    subcategory: "Dresses",
    price: 109.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "A breezy maxi dress in lightweight woven fabric. V-neck, flutter sleeves, and a tiered skirt.",
    features: ["Woven fabric", "V-neckline", "Tiered skirt", "Side zip"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Sage", "Dusty Blue", "White", "Terracotta"],
    rating: 4.5,
    reviewCount: 99,
    badge: null,
    inStock: true,
  },
  {
    id: 12,
    name: "Oversized Denim Jacket",
    category: "women",
    subcategory: "Jackets",
    price: 119.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "An oversized vintage-wash denim jacket. Drop shoulders, chest pockets, and a relaxed fit that layers over anything.",
    features: ["100% cotton denim", "Vintage wash", "Oversized fit", "Chest & side pockets"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Light Wash", "Mid Wash", "Dark Wash"],
    rating: 4.6,
    reviewCount: 87,
    badge: null,
    inStock: true,
  },

  // ── Accessories ───────────────────────────────────────────────
  {
    id: 13,
    name: "Leather Tote Bag",
    category: "accessories",
    subcategory: "Bags",
    price: 189.99,
    originalPrice: 249.99,
    images: [
      "https://images.unsplash.com/photo-1548036161-e06c15bf6e04?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584917865442-a6609b1d25d3?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "A structured full-grain leather tote with a suede interior lining. Spacious enough for a 15\" laptop.",
    features: ["Full-grain leather", "Suede lining", "Magnetic snap", "Interior zip pocket"],
    sizes: ["One Size"],
    colors: ["Black", "Tan", "Burgundy"],
    rating: 4.8,
    reviewCount: 54,
    badge: "Sale",
    inStock: true,
  },
  {
    id: 14,
    name: "Minimalist Watch",
    category: "accessories",
    subcategory: "Watches",
    price: 249.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Clean, Scandinavian-inspired design. 40mm case with sapphire crystal glass and an Italian leather strap.",
    features: ["40mm stainless case", "Sapphire crystal", "Japanese quartz", "Italian leather strap"],
    sizes: ["One Size"],
    colors: ["Silver/White", "Rose Gold/Black", "Black/Black"],
    rating: 4.9,
    reviewCount: 37,
    badge: "New",
    inStock: true,
  },
  {
    id: 15,
    name: "Woven Belt",
    category: "accessories",
    subcategory: "Belts",
    price: 44.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b7e69?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "A handcrafted braided leather belt with a brushed silver pin buckle. Versatile enough for casual and smart casual.",
    features: ["Genuine leather", "Braided design", "Brushed silver buckle", "120cm length"],
    sizes: ["S (70-80cm)", "M (80-90cm)", "L (90-100cm)", "XL (100-110cm)"],
    colors: ["Tan", "Black", "Brown"],
    rating: 4.3,
    reviewCount: 29,
    badge: null,
    inStock: true,
  },
  {
    id: 16,
    name: "Polarized Sunglasses",
    category: "accessories",
    subcategory: "Sunglasses",
    price: 89.99,
    originalPrice: 119.99,
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0957?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Polarized UV400 acetate sunglasses with a timeless square frame. Includes a hardshell case.",
    features: ["Polarized UV400", "Acetate frame", "Spring hinges", "Includes case & cloth"],
    sizes: ["One Size"],
    colors: ["Black/Smoke", "Tortoise/Brown", "Clear/Blue"],
    rating: 4.7,
    reviewCount: 68,
    badge: "Sale",
    inStock: true,
  },
  {
    id: 17,
    name: "Canvas Backpack",
    category: "accessories",
    subcategory: "Bags",
    price: 79.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "A durable waxed canvas backpack with leather accents. Features a padded laptop sleeve and multiple organizer pockets.",
    features: ["Waxed canvas", "Leather accents", "Padded laptop sleeve", "YKK zippers"],
    sizes: ["One Size"],
    colors: ["Olive", "Navy", "Black"],
    rating: 4.5,
    reviewCount: 43,
    badge: null,
    inStock: true,
  },
  {
    id: 18,
    name: "Wool Beanie",
    category: "accessories",
    subcategory: "Hats",
    price: 29.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1576558656222-ba66febe3dec?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1510598969022-c4c6c5d05769?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "A cozy ribbed-knit beanie in soft lambswool. One size fits most with a slightly slouchy, relaxed fit.",
    features: ["100% lambswool", "Ribbed knit", "One size", "Folded cuff"],
    sizes: ["One Size"],
    colors: ["Charcoal", "Camel", "Forest", "Burgundy", "Slate"],
    rating: 4.6,
    reviewCount: 91,
    badge: null,
    inStock: true,
  },

  // ── Footwear ───────────────────────────────────────────────────
  {
    id: 19,
    name: "Clean Leather Sneakers",
    category: "footwear",
    subcategory: "Sneakers",
    price: 149.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Minimalist full-grain leather low-top sneakers. Clean silhouette with a cupsole and cushioned insole.",
    features: ["Full-grain leather", "Cupsole construction", "Cushioned insole", "Natural rubber outsole"],
    sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"],
    colors: ["White", "Black", "Tan"],
    rating: 4.7,
    reviewCount: 136,
    badge: null,
    inStock: true,
  },
  {
    id: 20,
    name: "Chelsea Boots",
    category: "footwear",
    subcategory: "Boots",
    price: 219.99,
    originalPrice: 279.99,
    images: [
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Classic Chelsea boots in smooth calfskin leather. Pull-on tabs and a chunky rubber sole for all-day comfort.",
    features: ["Calfskin leather upper", "Leather lining", "Elastic side gussets", "Chunky rubber sole"],
    sizes: ["EU 38", "EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44"],
    colors: ["Black", "Brown", "Tan"],
    rating: 4.8,
    reviewCount: 72,
    badge: "Sale",
    inStock: true,
  },
  {
    id: 21,
    name: "Leather Sandals",
    category: "footwear",
    subcategory: "Sandals",
    price: 94.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Handcrafted vegetable-tanned leather sandals with adjustable buckle straps and a contoured footbed.",
    features: ["Vegetable-tanned leather", "Adjustable buckle", "Contoured footbed", "Rubber outsole"],
    sizes: ["EU 36", "EU 37", "EU 38", "EU 39", "EU 40", "EU 41", "EU 42"],
    colors: ["Tan", "Black", "Cognac"],
    rating: 4.5,
    reviewCount: 48,
    badge: "New",
    inStock: true,
  },
  {
    id: 22,
    name: "Running Shoes",
    category: "footwear",
    subcategory: "Sport",
    price: 129.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Lightweight performance running shoes with responsive foam midsole. Engineered mesh upper for breathability.",
    features: ["Engineered mesh upper", "Responsive foam midsole", "Padded collar", "Rubber outsole"],
    sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45", "EU 46"],
    colors: ["White/Navy", "Black/Red", "Gray/Green"],
    rating: 4.6,
    reviewCount: 203,
    badge: null,
    inStock: true,
  },
  {
    id: 23,
    name: "Oxford Dress Shoes",
    category: "footwear",
    subcategory: "Formal",
    price: 239.99,
    originalPrice: 299.99,
    images: [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Handcrafted cap-toe Oxford shoes in polished calfskin. Goodyear welt construction for longevity.",
    features: ["Calfskin leather", "Goodyear welt", "Leather lining", "Leather outsole"],
    sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"],
    colors: ["Black", "Dark Brown", "Oxblood"],
    rating: 4.9,
    reviewCount: 34,
    badge: "Sale",
    inStock: true,
  },
  {
    id: 24,
    name: "High-Top Sneakers",
    category: "footwear",
    subcategory: "Sneakers",
    price: 109.99,
    originalPrice: null,
    images: [
      "https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=600&h=720&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=720&fit=crop&q=80",
    ],
    description:
      "Canvas high-top sneakers with vulcanized sole. A versatile, everyday staple inspired by classic court shoes.",
    features: ["Canvas upper", "Vulcanized rubber sole", "Padded tongue", "Metal eyelet lacing"],
    sizes: ["EU 36", "EU 37", "EU 38", "EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44"],
    colors: ["White", "Black", "Off-White", "Navy", "Red"],
    rating: 4.4,
    reviewCount: 189,
    badge: null,
    inStock: true,
  },
];

export function getProductById(id) {
  return PRODUCTS.find((p) => p.id === Number(id)) || null;
}

export function getProductsByCategory(categoryId) {
  return PRODUCTS.filter((p) => p.category === categoryId);
}

export function getFeaturedProducts(count = 8) {
  return [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, count);
}

export function getNewArrivals(count = 4) {
  return PRODUCTS.filter((p) => p.badge === "New").slice(0, count);
}

export function getSaleProducts(count = 4) {
  return PRODUCTS.filter((p) => p.badge === "Sale").slice(0, count);
}

export function searchProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) return PRODUCTS;
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}

export function filterProducts({ category, subcategory, minPrice, maxPrice, sortBy } = {}) {
  let results = [...PRODUCTS];

  if (category)    results = results.filter((p) => p.category === category);
  if (subcategory) results = results.filter((p) => p.subcategory === subcategory);
  if (minPrice != null) results = results.filter((p) => p.price >= minPrice);
  if (maxPrice != null) results = results.filter((p) => p.price <= maxPrice);

  switch (sortBy) {
    case "price-asc":   results.sort((a, b) => a.price - b.price); break;
    case "price-desc":  results.sort((a, b) => b.price - a.price); break;
    case "rating":      results.sort((a, b) => b.rating - a.rating); break;
    case "newest":      results.sort((a, b) => b.id - a.id); break;
    default:            results.sort((a, b) => b.reviewCount - a.reviewCount);
  }

  return results;
}
