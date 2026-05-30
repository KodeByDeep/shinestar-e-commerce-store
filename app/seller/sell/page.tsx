"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const categories = ["Jewellery", "Hair Accessories", "Clothing"];
const conditions = ["New", "Used - Like New", "Used - Good", "Used - Fair"];

export default function SellItemPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "", category: "Jewellery", description: "", price: "",
    originalPrice: "", stock: "1", sku: "", brand: "",
    condition: "New", weight: "", tags: "",
    images: [] as string[], sizes: [] as string[],
    colours: [{ name: "", hex: "#000000" }],
  });

  const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL", "One Size"];

  const handleSubmit = async (isDraft = false) => {
    setLoading(true);
    try {
      const body = {
        name: form.name,
        description: form.description,
        price: parseFloat(form.price),
        originalPrice: form.originalPrice ? parseFloat(form.originalPrice) : undefined,
        category: form.category,
        images: form.images.filter(Boolean),
        sizes: form.sizes,
        colours: form.colours.filter((c) => c.name),
        stock: parseInt(form.stock) || 1,
        badge: isDraft ? null : "NEW",
      };

      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        router.push("/seller/listings");
      }
    } catch {}
    setLoading(false);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Sell an Item</h2>
          <p className="text-sm text-gray-500 mt-1">Create a new product listing</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main form */}
        <div className="lg:col-span-2 space-y-5">
          {/* Basic Info */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
            <h3 className="font-semibold text-gray-900">Basic Information</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Gold Pearl Necklace" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand">
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
                <select value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand">
                  {conditions.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
              <input type="text" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })}
                placeholder="e.g. ShineStar" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={4} placeholder="Describe your product..." className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand resize-none" />
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
            <h3 className="font-semibold text-gray-900">Pricing & Stock</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price (£) *</label>
                <input type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="0.00" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Original Price (£)</label>
                <input type="number" step="0.01" value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                  placeholder="0.00" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
                <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  placeholder="1" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">SKU</label>
                <input type="text" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  placeholder="SS-001" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Weight (g)</label>
                <input type="text" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })}
                  placeholder="100" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand" />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
            <h3 className="font-semibold text-gray-900">Product Images</h3>
            <p className="text-xs text-gray-500">Add image URLs (paste Unsplash/Pexels links)</p>
            {form.images.map((img, i) => (
              <div key={i} className="flex gap-2">
                <input type="url" value={img} onChange={(e) => { const imgs = [...form.images]; imgs[i] = e.target.value; setForm({ ...form, images: imgs }); }}
                  placeholder="https://images.unsplash.com/..." className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand" />
                <button onClick={() => setForm({ ...form, images: form.images.filter((_, j) => j !== i) })}
                  className="px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg transition text-sm">✕</button>
              </div>
            ))}
            <button onClick={() => setForm({ ...form, images: [...form.images, ""] })}
              className="text-sm text-brand font-medium hover:underline">+ Add Image URL</button>
          </div>

          {/* Sizes */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
            <h3 className="font-semibold text-gray-900">Sizes & Colours</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Available Sizes</label>
              <div className="flex flex-wrap gap-2">
                {sizeOptions.map((size) => (
                  <button key={size} onClick={() => setForm({ ...form, sizes: form.sizes.includes(size) ? form.sizes.filter((s) => s !== size) : [...form.sizes, size] })}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${form.sizes.includes(size) ? "bg-brand text-white border-brand" : "bg-white text-gray-600 border-gray-200 hover:border-brand/30"}`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Colours</label>
              {form.colours.map((colour, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  <input type="text" value={colour.name} onChange={(e) => { const c = [...form.colours]; c[i].name = e.target.value; setForm({ ...form, colours: c }); }}
                    placeholder="Colour name" className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20" />
                  <input type="color" value={colour.hex} onChange={(e) => { const c = [...form.colours]; c[i].hex = e.target.value; setForm({ ...form, colours: c }); }}
                    className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer" />
                </div>
              ))}
              <button onClick={() => setForm({ ...form, colours: [...form.colours, { name: "", hex: "#000000" }] })}
                className="text-sm text-brand font-medium hover:underline">+ Add Colour</button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Actions */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-3 sticky top-36">
            <h3 className="font-semibold text-gray-900">Publish</h3>
            <button onClick={() => handleSubmit(false)} disabled={loading || !form.name || !form.price}
              className="w-full py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition disabled:opacity-50 disabled:cursor-not-allowed text-sm">
              {loading ? "Publishing..." : "Publish Listing"}
            </button>
            <button onClick={() => handleSubmit(true)} disabled={loading}
              className="w-full py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition disabled:opacity-50 text-sm">
              Save as Draft
            </button>
            <div className="pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-500">Tags (comma separated)</p>
              <input type="text" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })}
                placeholder="necklace, gold, pearl" className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand/20" />
            </div>
          </div>

          {/* Preview */}
          {form.name && (
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-3">Preview</h3>
              <div className="aspect-square rounded-lg bg-gray-100 mb-3 overflow-hidden">
                {form.images[0] ? (
                  <img src={form.images[0]} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No image</div>
                )}
              </div>
              <p className="text-sm font-medium text-gray-900 truncate">{form.name}</p>
              <p className="text-xs text-gray-500">{form.category}</p>
              {form.price && <p className="text-lg font-bold text-brand mt-1">£{parseFloat(form.price).toFixed(2)}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
