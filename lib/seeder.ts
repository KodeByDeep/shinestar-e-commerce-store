import mongoose from "mongoose";
import * as fs from "fs";
import * as path from "path";

const envPath = path.resolve(process.cwd(), ".env.local");
const envContent = fs.readFileSync(envPath, "utf-8");
envContent.split("\n").forEach((line) => {
  const [key, ...vals] = line.split("=");
  if (key && vals.length) process.env[key.trim()] = vals.join("=").trim();
});

import User from "./models/User";
import Product from "./models/Product";
import Order from "./models/Order";

const MONGODB_URI = process.env.MONGODB_URI!;
const adminUser = { name: "Admin", email: "admin@shinestar.com", password: "admin123", role: "admin" as const };

const products = [
  // ═══ HAIR ACCESSORIES ═══
  { name: "Silk Scrunchie Bundle", category: "Hair Accessories", price: 12, originalPrice: 22, stock: 50, badge: "SALE", rating: 4.9, numReviews: 445, description: "Luxurious silk scrunchies that protect your hair while looking chic. Set of 5 in complementary colours.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&w=600"] },
  { name: "Satin Bow Hair Clip", category: "Hair Accessories", price: 14, originalPrice: 28, stock: 30, badge: "SALE", rating: 4.7, numReviews: 334, description: "Elegant oversized satin bow clip that adds instant glamour to any hairstyle.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&w=600"] },
  { name: "Velvet Alice Band", category: "Hair Accessories", price: 22, originalPrice: 35, stock: 25, badge: "NEW", rating: 4.8, numReviews: 178, description: "Plush velvet alice band with gold-tone hardware detail. Comfortable all-day wear.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&w=600"] },
  { name: "Crystal Hair Clip Set", category: "Hair Accessories", price: 18, originalPrice: 36, stock: 40, badge: "SALE", rating: 4.8, numReviews: 89, description: "Set of 6 crystal-embellished hair clips in mixed sizes. Perfect for updos and half-up styles.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&w=600"] },
  { name: "Pearl Hair Pins Set", category: "Hair Accessories", price: 16, originalPrice: 24, stock: 60, badge: "SALE", rating: 4.6, numReviews: 267, description: "Set of 10 elegant pearl hair pins. Perfect for bridal or everyday glam.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/2849742/pexels-photo-2849742.jpeg?auto=compress&w=600"] },
  { name: "Claw Clip Collection", category: "Hair Accessories", price: 9, originalPrice: 15, stock: 80, badge: "SALE", rating: 4.5, numReviews: 512, description: "Set of 3 large claw clips in tortoiseshell, black and cream. Strong grip for thick hair.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&w=600"] },
  { name: "Braided Headband", category: "Hair Accessories", price: 11, originalPrice: 18, stock: 45, badge: null, rating: 4.4, numReviews: 198, description: "Bohemian braided headband in faux leather. Adjustable fit for all head sizes.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/3373738/pexels-photo-3373738.jpeg?auto=compress&w=600"] },
  { name: "Butterfly Hair Clips 6pc", category: "Hair Accessories", price: 8, originalPrice: 14, stock: 100, badge: "SALE", rating: 4.7, numReviews: 823, description: "Set of 6 mini butterfly clips in metallic gold. Trending Y2K style.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/1395305/pexels-photo-1395305.jpeg?auto=compress&w=600"] },

  // ═══ JEWELLERY ═══
  { name: "Pearl Layered Necklace", category: "Jewellery", price: 65, originalPrice: 95, stock: 15, badge: null, rating: 4.8, numReviews: 211, description: "Delicate multi-strand pearl necklace with gold-tone chain. Adjustable length for versatile styling.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/1395306/pexels-photo-1395306.jpeg?auto=compress&w=600"] },
  { name: "Rose Gold Cuff Bracelet", category: "Jewellery", price: 55, originalPrice: 75, stock: 20, badge: "NEW", rating: 4.7, numReviews: 156, description: "Statement rose gold open cuff bracelet with hammered texture finish.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/1191536/pexels-photo-1191536.jpeg?auto=compress&w=600"] },
  { name: "Gold Hoop Earrings", category: "Jewellery", price: 45, originalPrice: 90, stock: 35, badge: "SALE", rating: 4.6, numReviews: 124, description: "Classic oversized gold hoop earrings in lightweight design. Suitable for sensitive ears.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/2735981/pexels-photo-2735981.jpeg?auto=compress&w=600"] },
  { name: "Diamond Stud Earrings", category: "Jewellery", price: 120, originalPrice: 180, stock: 10, badge: "SALE", rating: 4.9, numReviews: 88, description: "Sparkling cubic zirconia stud earrings set in sterling silver. Hallmarked and certified.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/2849741/pexels-photo-2849741.jpeg?auto=compress&w=600"] },
  { name: "Sterling Silver Anklet", category: "Jewellery", price: 32, originalPrice: 48, stock: 28, badge: "SALE", rating: 4.7, numReviews: 72, description: "Dainty sterling silver anklet with star charm detail. Adjustable chain length.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&w=600"] },
  { name: "Chunky Chain Necklace", category: "Jewellery", price: 38, originalPrice: 58, stock: 22, badge: "SALE", rating: 4.5, numReviews: 345, description: "Bold chunky chain necklace in gold-plated stainless steel. Tarnish-resistant.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/2849743/pexels-photo-2849743.jpeg?auto=compress&w=600"] },
  { name: "Layered Ring Set 5pc", category: "Jewellery", price: 28, originalPrice: 42, stock: 55, badge: "SALE", rating: 4.6, numReviews: 467, description: "Set of 5 stackable rings in mixed metals. Adjustable sizing fits most fingers.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/10984234/pexels-photo-10984234.jpeg?auto=compress&w=600"] },
  { name: "Pendant Charm Necklace", category: "Jewellery", price: 42, originalPrice: 65, stock: 30, badge: null, rating: 4.8, numReviews: 289, description: "Delicate pendant necklace with interchangeable charms. Gold-plated sterling silver.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/1395306/pexels-photo-1395306.jpeg?auto=compress&w=600"] },
  { name: "Boho Bracelet Stack", category: "Jewellery", price: 24, originalPrice: 38, stock: 40, badge: "NEW", rating: 4.4, numReviews: 178, description: "Set of 4 bohemian-style bracelets with beads, chains and charms. Adjustable.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/1191536/pexels-photo-1191536.jpeg?auto=compress&w=600"] },
  { name: "Huggie Hoop Earrings", category: "Jewellery", price: 35, originalPrice: 52, stock: 45, badge: "SALE", rating: 4.7, numReviews: 534, description: "Small huggie hoop earrings with cubic zirconia stones. 18k gold plated, hypoallergenic.", sizes: ["One Size"], images: ["https://images.pexels.com/photos/2735981/pexels-photo-2735981.jpeg?auto=compress&w=600"] },
  // ═══ CLOTHING ═══
  { name: "Tailored Linen Blazer", category: "Clothing", price: 95, originalPrice: 140, stock: 12, badge: "SALE", rating: 4.8, numReviews: 93, description: "Relaxed fit linen blazer with notched lapels and patch pockets. Perfect for smart casual.", sizes: ["XS", "S", "M", "L", "XL"], colours: [{ name: "Stone", hex: "#C8B89A" }, { name: "Navy", hex: "#1B2A4A" }], images: ["https://images.pexels.com/photos/6764040/pexels-photo-6764040.jpeg?auto=compress&w=600"] },
  { name: "Floral Wrap Dress", category: "Clothing", price: 79, originalPrice: 110, stock: 18, badge: "NEW", rating: 4.5, numReviews: 67, description: "Effortless midi wrap dress in lightweight floral-print viscose. Self-tie belt, flutter sleeves.", sizes: ["XS", "S", "M", "L", "XL"], colours: [{ name: "Sage Floral", hex: "#8FAF8F" }, { name: "Pink Floral", hex: "#E8A0B0" }], images: ["https://images.pexels.com/photos/6765164/pexels-photo-6765164.jpeg?auto=compress&w=600"] },
  { name: "Embroidered Puff Blouse", category: "Clothing", price: 68, originalPrice: 95, stock: 3, badge: "NEW", rating: 3.5, numReviews: 54, description: "Romantic puff sleeve blouse with delicate floral embroidery. Button-back fastening.", sizes: ["XS", "S", "M", "L", "XL"], colours: [{ name: "White", hex: "#FFFFFF" }, { name: "Blush", hex: "#F2C4C4" }], images: ["https://images.pexels.com/photos/6764031/pexels-photo-6764031.jpeg?auto=compress&w=600"] },
  { name: "Satin Midi Skirt", category: "Clothing", price: 52, originalPrice: 78, stock: 25, badge: "SALE", rating: 4.6, numReviews: 189, description: "Luxurious satin midi skirt with elasticated waist. Flows beautifully when you walk.", sizes: ["XS", "S", "M", "L", "XL"], colours: [{ name: "Champagne", hex: "#F7E7CE" }, { name: "Black", hex: "#1a1a1a" }], images: ["https://images.pexels.com/photos/6765163/pexels-photo-6765163.jpeg?auto=compress&w=600"] },
  { name: "Oversized Knit Cardigan", category: "Clothing", price: 85, originalPrice: 120, stock: 14, badge: "SALE", rating: 4.7, numReviews: 234, description: "Cosy oversized cardigan in chunky knit. Dropped shoulders, button front.", sizes: ["S", "M", "L", "XL"], colours: [{ name: "Cream", hex: "#FFF8E7" }, { name: "Camel", hex: "#C19A6B" }], images: ["https://images.pexels.com/photos/6764007/pexels-photo-6764007.jpeg?auto=compress&w=600"] },
  { name: "Wide Leg Trousers", category: "Clothing", price: 62, originalPrice: 88, stock: 20, badge: null, rating: 4.5, numReviews: 156, description: "High-waisted wide leg trousers in crepe fabric. Flattering fit with side zip.", sizes: ["XS", "S", "M", "L", "XL"], colours: [{ name: "Black", hex: "#1a1a1a" }, { name: "Tan", hex: "#D2B48C" }], images: ["https://images.pexels.com/photos/6764030/pexels-photo-6764030.jpeg?auto=compress&w=600"] },
  { name: "Cropped Denim Jacket", category: "Clothing", price: 72, originalPrice: 98, stock: 16, badge: "NEW", rating: 4.4, numReviews: 112, description: "Classic cropped denim jacket with brass buttons. Slightly distressed wash.", sizes: ["XS", "S", "M", "L"], colours: [{ name: "Light Wash", hex: "#A4C8E1" }, { name: "Dark Wash", hex: "#2C3E50" }], images: ["https://images.pexels.com/photos/6765164/pexels-photo-6765164.jpeg?auto=compress&w=600"] },
  { name: "Ribbed Bodycon Dress", category: "Clothing", price: 45, originalPrice: 68, stock: 35, badge: "SALE", rating: 4.3, numReviews: 298, description: "Figure-hugging ribbed knit dress. Midi length with side slit detail.", sizes: ["XS", "S", "M", "L", "XL"], colours: [{ name: "Black", hex: "#1a1a1a" }, { name: "Burgundy", hex: "#800020" }], images: ["https://images.pexels.com/photos/6764040/pexels-photo-6764040.jpeg?auto=compress&w=600"] },
  { name: "Silk Camisole Top", category: "Clothing", price: 38, originalPrice: 55, stock: 42, badge: null, rating: 4.6, numReviews: 187, description: "Delicate silk camisole with lace trim. Layer under blazers or wear alone.", sizes: ["XS", "S", "M", "L"], colours: [{ name: "Ivory", hex: "#FFFFF0" }, { name: "Dusty Rose", hex: "#DCAE96" }], images: ["https://images.pexels.com/photos/6764031/pexels-photo-6764031.jpeg?auto=compress&w=600"] },
  { name: "Pleated Maxi Dress", category: "Clothing", price: 89, originalPrice: 130, stock: 8, badge: "NEW", rating: 4.8, numReviews: 76, description: "Stunning pleated maxi dress in flowing chiffon. Perfect for weddings and special occasions.", sizes: ["XS", "S", "M", "L", "XL"], colours: [{ name: "Emerald", hex: "#50C878" }, { name: "Navy", hex: "#1B2A4A" }], images: ["https://images.pexels.com/photos/6765163/pexels-photo-6765163.jpeg?auto=compress&w=600"] },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");
  await Order.deleteMany();
  await Product.deleteMany();
  await User.deleteMany();
  const admin = await User.create(adminUser);
  const withAdmin = products.map((p) => ({ ...p, createdBy: admin._id }));
  await Product.insertMany(withAdmin);
  console.log(`✅ ${products.length} products seeded!`);
  console.log(`   Admin: ${adminUser.email} / ${adminUser.password}`);
  process.exit();
}

seed().catch((e) => { console.error(e); process.exit(1); });
