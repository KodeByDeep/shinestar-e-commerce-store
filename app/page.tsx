import Link from "next/link";
import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";
import ProductCard from "@/components/ProductCard";
import HomeClient from "@/components/HomeClient";

export default async function HomePage() {
  await connectDB();

  const [newArrivals, bestSellers, jewelleryCount, hairCount, clothingCount, totalProducts] =
    await Promise.all([
      Product.find().sort({ createdAt: -1 }).limit(4).lean(),
      Product.find().sort({ rating: -1 }).limit(4).lean(),
      Product.countDocuments({ category: "Jewellery" }),
      Product.countDocuments({ category: "Hair Accessories" }),
      Product.countDocuments({ category: "Clothing" }),
      Product.countDocuments(),
    ]);

  const serialize = (docs: any[]) => JSON.parse(JSON.stringify(docs));

  return (
    <HomeClient
      newArrivals={serialize(newArrivals)}
      bestSellers={serialize(bestSellers)}
      jewelleryCount={jewelleryCount}
      hairCount={hairCount}
      clothingCount={clothingCount}
      totalProducts={totalProducts}
    />
  );
}
