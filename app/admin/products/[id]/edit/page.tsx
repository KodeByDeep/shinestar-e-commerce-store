"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

const sizeOptions = ["XS", "S", "M", "L", "XL", "One Size"];

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "", description: "", category: "Jewellery", price: "", originalPrice: "",
    stock: "", badge: "", sizes: [] as string[], images: [""],
  });

  useEffect(() => {
    const load = async () => {
      const res = await fetch(`/api/products/${id}`);
      const json = await res.json();
      const p = json.data;
      if (p) {
        setForm({
          name: p.name, description: p.description, category: p.category,
          price: String(p.price), originalPrice: p.originalPrice ? String(p.originalPrice) : "",
          stock: String(p.stock), badge: p.badge || "",
          sizes: p.sizes || [], images: p.images?.length ? p.images : [""],
        });
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
          stock: Number(form.stock),
          badge: form.badge || null,
          images: form.images.filter(Boolean),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      router.push("/admin/products");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand"></div></div>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Edit Product</h1>
      {error && <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input placeholder="Product Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
          className="w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:border-brand" />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows={3}
          className="w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:border-brand" />
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg text-sm">
          <option>Jewellery</option><option>Hair Accessories</option><option>Clothing</option>
        </select>
        <div className="grid grid-cols-3 gap-3">
          <input placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required
            className="px-4 py-2 border rounded-lg text-sm focus:outline-none focus:border-brand" />
          <input placeholder="Original Price" type="number" value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
            className="px-4 py-2 border rounded-lg text-sm focus:outline-none focus:border-brand" />
          <input placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required
            className="px-4 py-2 border rounded-lg text-sm focus:outline-none focus:border-brand" />
        </div>
        <select value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg text-sm">
          <option value="">No Badge</option><option value="NEW">NEW</option><option value="SALE">SALE</option>
        </select>
        <div>
          <p className="text-sm font-medium mb-2">Sizes</p>
          <div className="flex flex-wrap gap-2">
            {sizeOptions.map((s) => (
              <button key={s} type="button"
                onClick={() => setForm({ ...form, sizes: form.sizes.includes(s) ? form.sizes.filter((x) => x !== s) : [...form.sizes, s] })}
                className={`px-3 py-1 border rounded text-xs transition ${form.sizes.includes(s) ? "bg-brand text-white border-brand" : "border-gray-200"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-medium mb-2">Image URLs</p>
          {form.images.map((img, i) => (
            <input key={i} placeholder="https://..." value={img}
              onChange={(e) => { const imgs = [...form.images]; imgs[i] = e.target.value; setForm({ ...form, images: imgs }); }}
              className="w-full px-4 py-2 border rounded-lg text-sm mb-2 focus:outline-none focus:border-brand" />
          ))}
          <button type="button" onClick={() => setForm({ ...form, images: [...form.images, ""] })} className="text-xs text-brand hover:underline">+ Add image</button>
        </div>
        <button type="submit" disabled={saving} className="w-full py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition disabled:opacity-50">
          {saving ? "Saving..." : "Update Product"}
        </button>
      </form>
    </div>
  );
}
