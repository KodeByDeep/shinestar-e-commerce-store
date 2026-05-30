import { Metadata } from "next";
import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";
import ProductDetail from "@/components/ProductDetail";

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connectDB();
  const product = await Product.findById(params.id).lean() as any;
  if (!product) return { title: "Product Not Found | ShineStar" };
  return {
    title: `${product.name} | ShineStar`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  await connectDB();
  const product = await Product.findById(params.id).lean();

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-gray-500">Product not found.</p>
      </div>
    );
  }

  const serialized = JSON.parse(JSON.stringify(product));
  return <ProductDetail product={serialized} />;
}
