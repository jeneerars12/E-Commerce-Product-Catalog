/**
 * Populates the database with a small but realistic dataset so the API and
 * frontend can be exercised immediately after setup.
 * Run with: npm run seed
 */
require('dotenv').config();
const connectDB = require('../config/db');
const Category = require('../models/Category');
const Product = require('../models/Product');

const categoriesData = [
  { name: 'Electronics', description: 'Phones, audio gear, computers and accessories' },
  { name: 'Mobile Phones', parent: 'Electronics' },
  { name: 'Audio', parent: 'Electronics' },
  { name: 'Laptops', parent: 'Electronics' },
  { name: 'Home & Kitchen', description: 'Everything for the home' },
  { name: 'Cookware', parent: 'Home & Kitchen' },
  { name: 'Furniture', parent: 'Home & Kitchen' },
];

const productsData = [
  {
    name: 'Aurora X12 Smartphone',
    description: '6.5" AMOLED display, 128GB storage, dual camera smartphone built for everyday use.',
    price: 24999,
    discountPrice: 21999,
    brand: 'Aurora',
    sku: 'PHN-X12-128',
    stock: 42,
    categoryName: 'Mobile Phones',
    tags: ['smartphone', 'android', '5g'],
    attributes: { color: 'Midnight Blue', storage: '128GB', ram: '6GB' },
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtXOD1HZAGpH17pTbEEaKSJrIqWLAn2KnS8g&s'],
  },
  {
    name: 'Aurora X12 Lite',
    description: 'Budget-friendly variant of the X12 with a 90Hz display and all-day battery life.',
    price: 16999,
    brand: 'Aurora',
    sku: 'PHN-X12L-64',
    stock: 75,
    categoryName: 'Mobile Phones',
    tags: ['smartphone', 'android', 'budget'],
    attributes: { color: 'Slate Grey', storage: '64GB', ram: '4GB' },
    images: ['https://image.made-in-china.com/2f0j00YMjoRZQDHIbc/Ulefone-Armor-X12-PRO-5-45-Inch-IP69K-Rugged-Smart-Mobile-Phone.webp'],
  },
  {
    name: 'Pulse ANC Earbuds',
    description: 'True wireless earbuds with active noise cancellation and 30-hour battery life.',
    price: 3499,
    discountPrice: 2999,
    brand: 'Pulse',
    sku: 'AUD-ANC-BLK',
    stock: 120,
    categoryName: 'Audio',
    tags: ['earbuds', 'wireless', 'anc'],
    attributes: { color: 'Black', batteryLife: '30hr' },
    images: ['https://cdn.sirphire.com/uploads/images/202603/img_x500_69b94a8d152e90-07369623-83774411.webp'],
  },
  {
    name: 'Pulse Guard Hearing Protection Earbuds',
    description: 'Electronic hearing protection earbuds with sound amplification and impulse noise suppression, built for range and workshop use.',
    price: 5999,
    brand: 'Pulse',
    sku: 'AUD-GRD-OLV',
    stock: 30,
    categoryName: 'Audio',
    tags: ['earbuds', 'hearing-protection', 'nrr'],
    attributes: { color: 'Olive', nrr: '25dB' },
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG0eADmCPEMJvsjikZFfYg93JA_eYjttxVgA&s'],
  },
  {
    name: 'Summit 10L Stainless Steel Pot',
    description: 'Tri-ply stainless steel stockpot, induction-compatible, with a tempered glass lid.',
    price: 2799,
    brand: 'Summit',
    sku: 'CKW-POT-10L',
    stock: 18,
    categoryName: 'Cookware',
    tags: ['cookware', 'stainless-steel', 'induction'],
    attributes: { capacity: '10L', material: 'Stainless Steel' },
    images: ['https://m.media-amazon.com/images/I/71ImH0foBgL._AC_UF894,1000_QL80_.jpg'],
  },
  {
    name: 'Summit Non-Stick Frypan 28cm',
    description: 'Forged aluminum frypan with a 5-layer non-stick coating and a soft-touch handle.',
    price: 1499,
    discountPrice: 1199,
    brand: 'Summit',
    sku: 'CKW-FRY-28',
    stock: 60,
    categoryName: 'Cookware',
    tags: ['cookware', 'non-stick'],
    attributes: { diameter: '28cm', material: 'Aluminum' },
    images: ['https://m.media-amazon.com/images/I/61+OlYKhp7L._AC_UF894,1000_QL80_.jpg'],
  },
  {
    name: 'Aurora X12 Pro',
    description: 'Flagship variant with a 120Hz display, triple camera array, and 256GB storage.',
    price: 32999,
    brand: 'Aurora',
    sku: 'PHN-X12P-256',
    stock: 12,
    categoryName: 'Mobile Phones',
    tags: ['smartphone', 'android', 'flagship'],
    attributes: { color: 'Graphite', storage: '256GB', ram: '8GB' },
    images: ['https://i01.appmifile.com/webfile/globalimg/products/pc/xiaomi-12-pro/m-specs01.png'],
  },
  {
    name: 'Aurora Book Pro 14',
    description: '14" laptop with a 12-core processor, 16GB RAM and a 1TB SSD for demanding workloads.',
    price: 54999,
    discountPrice: 49999,
    brand: 'Aurora',
    sku: 'LAP-BP14-1TB',
    stock: 25,
    categoryName: 'Laptops',
    tags: ['laptop', 'ultrabook', 'windows'],
    attributes: { color: 'Space Grey', ram: '16GB', storage: '1TB SSD' },
    images: ['https://www.xiaomibase.com/wp-content/uploads/2026/03/book-pro-14-2026-6-1.png'],
  },
  {
    name: 'Aurora Book Air 13',
    description: 'Lightweight 13" laptop built for travel, with an 18-hour battery and fanless design.',
    price: 42999,
    brand: 'Aurora',
    sku: 'LAP-BA13-512',
    stock: 33,
    categoryName: 'Laptops',
    tags: ['laptop', 'lightweight', 'travel'],
    attributes: { color: 'Silver', ram: '8GB', storage: '512GB SSD' },
    images: ['https://st.gsmarena.com/imgroot/news/22/10/xiaomi-book-air-13-offic/gallery/-1200/gsmarena_002.jpg'],
  },
  {
    name: 'Pulse Bass Over-Ear Headphones',
    description: 'Over-ear wireless headphones tuned for bass-heavy listening, with a 40-hour battery.',
    price: 4499,
    discountPrice: 3799,
    brand: 'Pulse',
    sku: 'AUD-BASS-BLK',
    stock: 55,
    categoryName: 'Audio',
    tags: ['headphones', 'wireless', 'bass'],
    attributes: { color: 'Black', batteryLife: '40hr' },
    images: ['https://toptechus.com/cdn/shop/files/Amazon_wave_56-08.jpg?v=1757070766&width=1946'],
  },
  {
    name: 'Pulse Mini Bluetooth Speaker',
    description: 'Pocket-sized waterproof speaker with surprisingly deep bass for its size.',
    price: 1999,
    brand: 'Pulse',
    sku: 'AUD-MINI-RED',
    stock: 90,
    categoryName: 'Audio',
    tags: ['speaker', 'bluetooth', 'portable'],
    attributes: { color: 'Red', waterproof: 'IPX7' },
    images: ['https://www.lapcare.com/cdn/shop/files/8_a6ca7439-63c3-4d81-9d7e-91f2915d8934.webp?v=1757326767&width=2000'],
  },
  {
    name: 'Summit Cast Iron Skillet 26cm',
    description: 'Pre-seasoned cast iron skillet that builds a better non-stick surface with every use.',
    price: 1899,
    brand: 'Summit',
    sku: 'CKW-CI-26',
    stock: 40,
    categoryName: 'Cookware',
    tags: ['cookware', 'cast-iron'],
    attributes: { diameter: '26cm', material: 'Cast Iron' },
    images: ['https://wafuu.com/cdn/shop/files/summit-kogyo-iron-frying-pan-16cm-18cm-20cm-22cm-24cm-26cm-28cm-4072075.jpg?v=1762935096'],
  },
  {
    name: 'Summit Cutlery Set 12-Piece',
    description: 'Stainless steel cutlery set with knives, forks, and spoons for a family of four.',
    price: 999,
    discountPrice: 799,
    brand: 'Summit',
    sku: 'CKW-CUT-12',
    stock: 70,
    categoryName: 'Cookware',
    tags: ['cutlery', 'kitchen'],
    attributes: { pieces: '12', material: 'Stainless Steel' },
    images: ['https://5.imimg.com/data5/SELLER/Default/2024/8/441419685/MH/DG/ZR/8222141/12-piece-cutlery-set.jpg'],
  },
  {
    name: 'Haven Oak Dining Chair',
    description: 'Solid oak dining chair with a curved backrest and a removable cushioned seat.',
    price: 6499,
    brand: 'Haven',
    sku: 'FUR-CHR-OAK',
    stock: 15,
    categoryName: 'Furniture',
    tags: ['furniture', 'chair', 'oak'],
    attributes: { color: 'Natural Oak', material: 'Solid Wood' },
    images: ['https://joseco.in/wp-content/uploads/2026/01/Dining-chair-37.webp'],
  },
  {
    name: 'Haven Compact Bookshelf',
    description: 'Five-tier bookshelf that fits in tight corners without sacrificing storage.',
    price: 5299,
    discountPrice: 4599,
    brand: 'Haven',
    sku: 'FUR-SHLF-5T',
    stock: 22,
    categoryName: 'Furniture',
    tags: ['furniture', 'storage'],
    attributes: { color: 'Walnut', tiers: '5' },
    images: ['https://img.buzzfeed.com/store-an-image-prod-us-east-1/tNoFEAk7c.png?output-format=jpg&downsize=650:*&output-format=auto&output-quality=auto'],
  },
];

(async () => {
  try {
    await connectDB();

    await Promise.all([Category.deleteMany({}), Product.deleteMany({})]);

    const categoryByName = {};
    for (const cat of categoriesData.filter((c) => !c.parent)) {
      const doc = await Category.create({ name: cat.name, description: cat.description });
      categoryByName[cat.name] = doc;
    }
    for (const cat of categoriesData.filter((c) => c.parent)) {
      const doc = await Category.create({
        name: cat.name,
        parentCategory: categoryByName[cat.parent]._id,
      });
      categoryByName[cat.name] = doc;
    }

    const products = productsData.map((p) => ({
      ...p,
      category: categoryByName[p.categoryName]._id,
      categoryName: undefined,
    }));
    await Product.insertMany(products);

    console.log(`Seeded ${Object.keys(categoryByName).length} categories and ${products.length} products.`);
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
})();