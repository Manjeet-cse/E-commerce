// 🛠️ Yahan aap apni zaroorat ke hisaab se products add/remove kar sakte hain
// Har product ka structure same hona chahiye (id, name, price, wagera)
const products = [
  {
    id: 1, // Unique ID zaroori hai
    name: "Sony WH-1000XM5 Wireless Headphones", // Product ka naam
    price: 29999, // Current price
    originalPrice: 34999, // Purani price (agar discount show karna hai to ye daalna)
    category: "Electronics", // Category ka dhyan rakhein, categories array me bhi honi chahiye neeche
    rating: 4.8,
    reviews: 2451,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80", // Image URL
    description: "Industry-leading noise cancellation with Auto NC Optimizer, crystal-clear hands-free calling with 4 beamforming microphones, and up to 30-hour battery life. Premium comfort with lightweight design and soft-fit leather.",
    badge: "Best Seller", // Badge labels: "Best Seller", "New", "Trending", "Hot Deal", "Sale", etc. Ya null.
    dateAdded: "2026-04-01"
  },
  {
    id: 2,
    name: "Apple MacBook Air M3 15-inch",
    price: 134900,
    originalPrice: 144900,
    category: "Laptops",
    rating: 4.9,
    reviews: 1823,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80",
    description: "Supercharged by the M3 chip, MacBook Air delivers incredible performance in an impossibly thin design. With up to 18 hours of battery life, a stunning Liquid Retina display, and a fanless design.",
    badge: "New",
    dateAdded: "2026-04-15"
  },
  {
    id: 3,
    name: "Nike Air Max 270 React",
    price: 12995,
    originalPrice: 15995,
    category: "Fashion",
    rating: 4.5,
    reviews: 3672,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    description: "The Nike Air Max 270 React combines lifestyle versatility with the Nike React technology for an incredibly smooth ride. The design fuses retro aesthetics with a modern material mix.",
    badge: "Trending",
    dateAdded: "2026-03-20"
  },
  {
    id: 4,
    name: "Samsung Galaxy S24 Ultra 256GB",
    price: 129999,
    originalPrice: 139999,
    category: "Electronics",
    rating: 4.7,
    reviews: 4210,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80",
    description: "The Galaxy S24 Ultra features a stunning 6.8-inch Dynamic AMOLED 2X display, 200MP camera, S Pen integrated, and Galaxy AI for incredible productivity and creativity.",
    badge: "Best Seller",
    dateAdded: "2026-02-10"
  },
  {
    id: 5,
    name: "Levi's 501 Original Fit Jeans",
    price: 3999,
    originalPrice: 5499,
    category: "Fashion",
    rating: 4.3,
    reviews: 8901,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80",
    description: "The original blue jean since 1873. The iconic straight fit with signature button fly. Sits at the waist with a regular fit through the thigh and a straight leg. 100% cotton denim built to last.",
    badge: null,
    dateAdded: "2026-01-15"
  },
  {
    id: 6,
    name: "Dyson V15 Detect Absolute",
    price: 62900,
    originalPrice: 69900,
    category: "Home & Kitchen",
    rating: 4.6,
    reviews: 1567,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=500&q=80",
    description: "Dyson's most powerful, intelligent cordless vacuum. Laser reveals microscopic dust, piezo sensor counts and sizes particles, and the LCD screen shows scientific proof of a deep clean.",
    badge: "Premium",
    dateAdded: "2026-03-01"
  },
  {
    id: 7,
    name: "Canon EOS R6 Mark II Mirrorless Camera",
    price: 243990,
    originalPrice: 259990,
    category: "Electronics",
    rating: 4.8,
    reviews: 892,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80",
    description: "Full-frame 24.2MP CMOS sensor with Dual Pixel CMOS AF II, 4K 60p video recording, up to 40fps continuous shooting, and incredible low-light performance for professional photographers.",
    badge: "Pro Choice",
    dateAdded: "2026-02-20"
  },
  {
    id: 8,
    name: "Kindle Paperwhite Signature Edition",
    price: 14999,
    originalPrice: 17999,
    category: "Electronics",
    rating: 4.7,
    reviews: 5621,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&q=80",
    description: "The best Kindle for reading with a 6.8-inch display, wireless charging, auto-adjusting front light, and 32 GB storage. Thin, lightweight, and waterproof for reading anywhere.",
    badge: null,
    dateAdded: "2026-01-05"
  },
  {
    id: 9,
    name: "IKEA MALM Bed Frame with Storage",
    price: 24990,
    originalPrice: 29990,
    category: "Home & Kitchen",
    rating: 4.2,
    reviews: 3445,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80",
    description: "Clean lines in timeless design. Real wood veneer with 4 large drawers for extra storage space. Adjustable bed sides allow you to use mattresses of different thicknesses.",
    badge: null,
    dateAdded: "2026-03-10"
  },
  {
    id: 10,
    name: "Adidas Ultraboost Light Running Shoes",
    price: 16999,
    originalPrice: 19999,
    category: "Fashion",
    rating: 4.6,
    reviews: 2789,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80",
    description: "Experience epic energy with the lightest Ultraboost ever. Featuring Light BOOST cushioning for incredible comfort and Continental™ Rubber outsole for superior grip in any conditions.",
    badge: "Trending",
    dateAdded: "2026-04-10"
  },
  {
    id: 11,
    name: "PlayStation 5 Digital Edition",
    price: 44990,
    originalPrice: 49990,
    category: "Electronics",
    rating: 4.9,
    reviews: 7823,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&q=80",
    description: "Experience lightning-fast loading with an ultra-high speed SSD, deeper immersion with support for haptic feedback, adaptive triggers and 3D Audio, and an all-new generation of incredible PlayStation games.",
    badge: "Hot Deal",
    dateAdded: "2026-04-05"
  },
  {
    id: 12,
    name: "Bose QuietComfort Earbuds II",
    price: 24900,
    originalPrice: 29900,
    category: "Electronics",
    rating: 4.5,
    reviews: 3156,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=500&q=80",
    description: "The world's best noise cancelling earbuds. CustomTune technology personalized to your ears, immersive sound, and up to 6 hours of battery life. Sweat and weather resistant.",
    badge: null,
    dateAdded: "2026-02-28"
  },
  {
    id: 13,
    name: "Ray-Ban Aviator Classic Sunglasses",
    price: 14490,
    originalPrice: 16990,
    category: "Fashion",
    rating: 4.4,
    reviews: 6234,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
    description: "The iconic Ray-Ban Aviator is one of the most recognizable eyewear models in the world. Originally designed for US military aviators, now a timeless classic with crystal green lenses.",
    badge: "Classic",
    dateAdded: "2026-01-25"
  },
  {
    id: 14,
    name: "Philips Air Fryer XXL Premium",
    price: 18995,
    originalPrice: 24995,
    category: "Home & Kitchen",
    rating: 4.5,
    reviews: 4532,
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=500&q=80",
    description: "The only air fryer with fat removal technology. XXL family size capacity, 7 presets for easy cooking, and rapid air technology that cooks food evenly and consistently with less fat.",
    badge: "Sale",
    dateAdded: "2026-03-15"
  },
  {
    id: 15,
    name: "Apple Watch Ultra 2",
    price: 89900,
    originalPrice: 94900,
    category: "Electronics",
    rating: 4.8,
    reviews: 2134,
    image: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=500&q=80",
    description: "The most rugged and capable Apple Watch. 49mm titanium case, precision dual-frequency GPS, up to 36 hours of battery life, 100m water resistance, and the brightest Always-On display.",
    badge: "Premium",
    dateAdded: "2026-04-12"
  },
  {
    id: 16,
    name: "Herman Miller Aeron Chair",
    price: 134900,
    originalPrice: 149900,
    category: "Home & Kitchen",
    rating: 4.7,
    reviews: 1234,
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&q=80",
    description: "The gold standard in ergonomic office seating. 8Z Pellicle suspension, PostureFit SL spinal support, and adjustable arms. Designed for all-day comfort and health-positive movement.",
    badge: "Pro Choice",
    dateAdded: "2026-02-15"
  },
  {
    id: 17,
    name: "ASUS ROG Strix G16 Gaming Laptop",
    price: 149990,
    originalPrice: 174990,
    category: "Laptops",
    rating: 4.6,
    reviews: 1567,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80",
    description: "Powered by Intel Core i9-14900HX and NVIDIA GeForce RTX 4070. 16-inch QHD 240Hz display, 32GB DDR5 RAM, 1TB NVMe SSD. Built for serious gaming and content creation.",
    badge: "Hot Deal",
    dateAdded: "2026-04-08"
  },
  {
    id: 18,
    name: "Nespresso Vertuo Next Coffee Machine",
    price: 15990,
    originalPrice: 19990,
    category: "Home & Kitchen",
    rating: 4.3,
    reviews: 2876,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80",
    description: "Brew barista-quality coffee at home. Centrifusion technology reads each capsule to deliver the perfect cup. 5 cup sizes from espresso to alto. Compact design with WiFi connectivity.",
    badge: null,
    dateAdded: "2026-03-05"
  },
  {
    id: 19,
    name: "The North Face Nuptse Puffer Jacket",
    price: 22995,
    originalPrice: 27995,
    category: "Fashion",
    rating: 4.7,
    reviews: 3421,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80",
    description: "Iconic puffer jacket with 700-fill goose down insulation. Water-resistant DWR finish, stowable hood, and secure-zip hand pockets. Warmth rating to -30°C for extreme conditions.",
    badge: "Best Seller",
    dateAdded: "2026-01-30"
  },
  {
    id: 20,
    name: "Dell UltraSharp U2723QE 4K Monitor",
    price: 52990,
    originalPrice: 61990,
    category: "Electronics",
    rating: 4.6,
    reviews: 1890,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80",
    description: "27-inch 4K IPS Black monitor with exceptional contrast ratio. USB-C hub with 90W power delivery, 98% DCI-P3 color coverage, factory calibrated Delta E<2 for professional color accuracy.",
    badge: null,
    dateAdded: "2026-03-25"
  }
];

// 🛠️ Yahan par aap category names define kar sakte hain
// Dhyan rahe ke jo naam yahan hain, wahi upar products me use hone chahiye
export const categories = ["Electronics", "Fashion", "Home & Kitchen", "Laptops"];

export default products;
