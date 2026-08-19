// Sakhi Sarees Product Database
const PRODUCTS = [
  {
    id: "saree-001",
    name: "Royal Maroon Kanchivaram Pure Silk Saree",
    tagline: "Woven with pure gold zari and temple motifs",
    price: 34500,
    originalPrice: 42000,
    category: "Kanchivaram",
    fabric: "Pure Kanchivaram Silk",
    color: "Deep Maroon",
    occasion: "Bridal & Wedding",
    isNew: true,
    isBestseller: true,
    isBridal: true,
    rating: 4.9,
    reviewsCount: 38,
    image: "images/hero_saree_real.png",
    gallery: [
      "images/hero_saree_real.png",
      "images/hero_saree_real.png"
    ],
    description: "An heirloom masterpiece handcrafted by master weavers of Kanchipuram. Featuring heavy gold zari brocade, intricate Mayil (peacock) and Rudraksham border, and a rich contrast pallu.",
    details: {
      craft: "Handloom Weaving",
      sareeLength: "5.5 Meters",
      blousePiece: "Includes 0.8M Unstitched Contrast Silk Blouse Piece with Zari Border",
      weight: "850 grams",
      certification: "Silk Mark Certified 100% Pure Mulberry Silk"
    },
    careInstructions: "Dry clean only. Store wrapped in a soft white muslin cloth in a cool dry place away from direct sunlight.",
    inStock: true
  },
  {
    id: "saree-002",
    name: "Imperial Emerald Banarasi Kadwa Brocade Silk",
    tagline: "Authentic Varanasi weaves with antique gold zari",
    price: 28900,
    originalPrice: 34000,
    category: "Banarasi",
    fabric: "Banarasi Silk",
    color: "Emerald Green",
    occasion: "Bridal & Festival",
    isNew: true,
    isBestseller: true,
    isBridal: true,
    rating: 4.8,
    reviewsCount: 29,
    image: "images/banarasi_saree_real.png",
    gallery: [
      "images/banarasi_saree_real.png"
    ],
    description: "Imbued with classic grandeur, this Emerald Green Banarasi features Kadwa weaving technique where each intricate floral jaal is hand-woven individually without floats at the back.",
    details: {
      craft: "Banarasi Kadwa Weave",
      sareeLength: "5.5 Meters",
      blousePiece: "Includes 0.8M Unstitched Brocade Blouse Piece",
      weight: "780 grams",
      certification: "Authentic Handloom India Mark"
    },
    careInstructions: "Dry clean only. Air out periodically.",
    inStock: true
  },
  {
    id: "saree-003",
    name: "Blushing Rose Hand-Painted Organza Silk Saree",
    tagline: "Ethereal light-as-air organza with fine zari edging",
    price: 18500,
    originalPrice: 22000,
    category: "Organza",
    fabric: "Organza Silk",
    color: "Pastel Pink",
    occasion: "Party & Reception",
    isNew: true,
    isBestseller: false,
    isBridal: false,
    rating: 4.7,
    reviewsCount: 16,
    image: "images/organza_saree_real.png",
    gallery: [
      "images/organza_saree_real.png"
    ],
    description: "Modern elegance meets artisan delicacy. Light pastel pink sheen organza adorned with delicate hand-painted botanical motifs and scalloped zari border.",
    details: {
      craft: "Hand-painted & Scallop Zari Work",
      sareeLength: "5.5 Meters",
      blousePiece: "Includes Raw Silk Unstitched Blouse Piece with Embroidery",
      weight: "420 grams",
      certification: "Pure Silk Handloom"
    },
    careInstructions: "Delicate dry clean only. Iron on mild heat with press cloth.",
    inStock: true
  },
  {
    id: "saree-004",
    name: "Crimson Royal Bridal Heritage Kanchivaram",
    tagline: "The ultimate bridal trousseau saree",
    price: 48000,
    originalPrice: 56000,
    category: "Bridal",
    fabric: "Pure Kanchivaram Silk",
    color: "Crimson Red",
    occasion: "Bridal & Wedding",
    isNew: false,
    isBestseller: true,
    isBridal: true,
    rating: 5.0,
    reviewsCount: 52,
    image: "images/hero_saree_real.png",
    gallery: [
      "images/hero_saree_real.png"
    ],
    description: "Designed for the modern Mangalorean bride. Dense gold zari weaving with temple borders, elephant & chakra motifs symbolizing prosperity and lifelong joy.",
    details: {
      craft: "Kanchipuram Korvai Handloom",
      sareeLength: "5.5 Meters",
      blousePiece: "Includes Heavy Zari Embroidered Blouse Piece (1M)",
      weight: "920 grams",
      certification: "Silk Mark Certified"
    },
    careInstructions: "Strictly dry clean. Never spray perfume directly on silk or zari.",
    inStock: true
  },
  {
    id: "saree-005",
    name: "Sunlit Gold Festive Tissue Silk Saree",
    tagline: "Gleaming festive metallic tissue sheen",
    price: 24500,
    originalPrice: 29500,
    category: "Tissue",
    fabric: "Tissue Silk",
    color: "Royal Gold",
    occasion: "Festival & Sangeet",
    isNew: true,
    isBestseller: true,
    isBridal: false,
    rating: 4.9,
    reviewsCount: 24,
    image: "images/festive_saree_real.png",
    gallery: [
      "images/festive_saree_real.png"
    ],
    description: "Radiate warmth and celebratory joy. Crafted with metallic gold tissue warp and silk weft, creating a mirror-like sheen under festival lights.",
    details: {
      craft: "Tissue Zari Weaving",
      sareeLength: "5.5 Meters",
      blousePiece: "Includes Matching Designer Tissue Blouse Piece",
      weight: "510 grams",
      certification: "Handcrafted Luxury Weave"
    },
    careInstructions: "Dry clean only.",
    inStock: true
  },
  {
    id: "saree-006",
    name: "Sapphire Midnight Zari Chanderi Silk",
    tagline: "Regal evening look with gold foil & zari bootis",
    price: 15800,
    originalPrice: 19000,
    category: "Cotton",
    fabric: "Chanderi Silk Cotton",
    color: "Sapphire Blue",
    occasion: "Casual & Festival",
    isNew: false,
    isBestseller: false,
    isBridal: false,
    rating: 4.6,
    reviewsCount: 19,
    image: "images/banarasi_saree_real.png",
    gallery: [
      "images/banarasi_saree_real.png"
    ],
    description: "Breathable chanderi silk cotton blend in rich royal sapphire blue, embellished with delicate round zari motifs and lightweight gold pallu.",
    details: {
      craft: "Chanderi Handloom",
      sareeLength: "5.5 Meters",
      blousePiece: "Unstitched Chanderi Blouse Piece Included",
      weight: "380 grams",
      certification: "Chanderi GI Tag Certified"
    },
    careInstructions: "Dry clean recommended or gentle hand wash in cold water.",
    inStock: true
  },
  {
    id: "saree-007",
    name: "Golden Ivory Temple Heritage Kanchivaram",
    tagline: "Pure ivory silk with antique temple gold borders",
    price: 39500,
    originalPrice: 45000,
    category: "Kanchivaram",
    fabric: "Pure Kanchivaram Silk",
    color: "Ivory White",
    occasion: "Bridal & Temple Puja",
    isNew: true,
    isBestseller: true,
    isBridal: true,
    rating: 4.9,
    reviewsCount: 31,
    image: "images/hero_saree_real.png",
    gallery: [
      "images/hero_saree_real.png"
    ],
    description: "Traditional South Canara bridal favorite. Pure ivory mulberry silk with contrast red korvai border and temple gopuram weaves in 24k gold zari.",
    details: {
      craft: "Temple Korvai Handloom",
      sareeLength: "5.5 Meters",
      blousePiece: "Contrast Red Silk Blouse Piece Included",
      weight: "880 grams",
      certification: "Silk Mark Certified"
    },
    careInstructions: "Dry clean only.",
    inStock: true
  },
  {
    id: "saree-008",
    name: "Lavender Frost Cutwork Organza Silk",
    tagline: "Handcrafted cutwork floral embroidery",
    price: 21000,
    originalPrice: 25000,
    category: "Organza",
    fabric: "Organza Silk",
    color: "Lavender",
    occasion: "Reception & Party",
    isNew: true,
    isBestseller: false,
    isBridal: false,
    rating: 4.8,
    reviewsCount: 14,
    image: "images/organza_saree_real.png",
    gallery: [
      "images/organza_saree_real.png"
    ],
    description: "Contemporary charm in soft lavender organza silk with intricate scalloped cutwork and subtle pearl highlights.",
    details: {
      craft: "Zardosi & Cutwork Embroidery",
      sareeLength: "5.5 Meters",
      blousePiece: "Raw Silk Embroidered Blouse Piece Included",
      weight: "440 grams",
      certification: "Handloom Craftsmanship"
    },
    careInstructions: "Dry clean only.",
    inStock: true
  }
];

// Categories configuration
const CATEGORIES = [
  { name: "Kanchivaram", label: "Kanchivaram Silk", count: 18, image: "images/hero_saree_real.png", desc: "Regal silk woven with 100% pure zari from Kanchipuram." },
  { name: "Banarasi", label: "Banarasi Silk", count: 14, image: "images/banarasi_saree_real.png", desc: "Intricate silver & gold brocades handloom woven in Varanasi." },
  { name: "Organza", label: "Organza & Sheers", count: 12, image: "images/organza_saree_real.png", desc: "Ethereal, lightweight sheer silks with handcrafted embroideries." },
  { name: "Tissue", label: "Tissue Silks", count: 10, image: "images/festive_saree_real.png", desc: "Luminous metallic weaves for festive celebrations." },
  { name: "Cotton", label: "Handloom Cotton", count: 16, image: "images/banarasi_saree_real.png", desc: "Soft breathable handcrafted cottons for understated daily luxury." }
];

// Testimonials configuration
const TESTIMONIALS = [
  {
    name: "Dr. Ananya Rai",
    location: "Mangalore",
    text: "Sakhi Sarees made my wedding shopping magical. The bridal Kanchivaram saree I bought was praised by every single guest. Exceptional quality and heartwarming hospitality!",
    rating: 5,
    role: "Bride"
  },
  {
    name: "Soumya Hegde",
    location: "Udupi",
    text: "The selection of Banarasi and Organza sarees is unmatched in Coastal Karnataka. You feel like royalty the moment you enter their Mangalore boutique.",
    rating: 5,
    role: "Regular Customer"
  },
  {
    name: "Meera Shenoy",
    location: "Bangalore",
    text: "Ordered via WhatsApp inquiry while in Bangalore. The saree was delivered wrapped in traditional muslin, exactly as shown. Pure authentic silk certification included!",
    rating: 5,
    role: "NRI Customer"
  }
];
