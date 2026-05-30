"use client";

import { useState } from "react";

const shippingProviders = [
  { name: "Royal Mail", services: ["2nd Class", "1st Class", "Tracked 24", "Tracked 48", "Special Delivery"] },
  { name: "Evri", services: ["Standard", "Next Day", "ParcelShop"] },
  { name: "DPD", services: ["Next Day", "Saturday", "Express"] },
  { name: "UPS", services: ["Standard", "Express", "Express Plus"] },
  { name: "DHL", services: ["Express", "Economy"] },
  { name: "Parcelforce", services: ["Express 24", "Express 48", "Global Express"] },
];

interface ShippingProfile {
  id: string;
  provider: string;
  service: string;
  deliveryTime: string;
  cost: string;
  freeShipping: boolean;
  tracking: boolean;
}

export default function ShippingPage() {
  const [profiles, setProfiles] = useState<ShippingProfile[]>([
    { id: "1", provider: "Royal Mail", service: "2nd Class", deliveryTime: "3-5 days", cost: "3.49", freeShipping: false, tracking: false },
    { id: "2", provider: "Royal Mail", service: "Tracked 24", deliveryTime: "1-2 days", cost: "5.99", freeShipping: false, tracking: true },
    { id: "3", provider: "Evri", service: "Standard", deliveryTime: "3-5 days", cost: "2.99", freeShipping: true, tracking: false },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newProfile, setNewProfile] = useState<Omit<ShippingProfile, "id">>({
    provider: "Royal Mail", service: "2nd Class", deliveryTime: "3-5 days", cost: "3.49", freeShipping: false, tracking: false,
  });

  const addProfile = () => {
    setProfiles([...profiles, { ...newProfile, id: Date.now().toString() }]);
    setShowForm(false);
    setNewProfile({ provider: "Royal Mail", service: "2nd Class", deliveryTime: "3-5 days", cost: "3.49", freeShipping: false, tracking: false });
  };

  const removeProfile = (id: string) => setProfiles(profiles.filter((p) => p.id !== id));

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Shipping & Delivery</h2>
          <p className="text-sm text-gray-500 mt-1">Manage your shipping profiles and delivery options</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition text-sm">
          + Add Profile
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
          <h3 className="font-semibold text-gray-900">New Shipping Profile</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Provider</label>
              <select value={newProfile.provider} onChange={(e) => setNewProfile({ ...newProfile, provider: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20">
                {shippingProviders.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Service</label>
              <select value={newProfile.service} onChange={(e) => setNewProfile({ ...newProfile, service: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20">
                {shippingProviders.find((p) => p.name === newProfile.provider)?.services.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Time</label>
              <input type="text" value={newProfile.deliveryTime} onChange={(e) => setNewProfile({ ...newProfile, deliveryTime: e.target.value })}
                placeholder="3-5 days" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cost (£)</label>
              <input type="number" step="0.01" value={newProfile.cost} onChange={(e) => setNewProfile({ ...newProfile, cost: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20" />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={newProfile.freeShipping} onChange={(e) => setNewProfile({ ...newProfile, freeShipping: e.target.checked })} className="accent-brand" />
              Free Shipping
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={newProfile.tracking} onChange={(e) => setNewProfile({ ...newProfile, tracking: e.target.checked })} className="accent-brand" />
              Tracking Available
            </label>
          </div>
          <div className="flex gap-2">
            <button onClick={addProfile} className="px-5 py-2 bg-brand text-white font-semibold rounded-lg text-sm hover:bg-brand-dark transition">Save Profile</button>
            <button onClick={() => setShowForm(false)} className="px-5 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg text-sm hover:bg-gray-200 transition">Cancel</button>
          </div>
        </div>
      )}

      {/* Profiles list */}
      <div className="space-y-3">
        {profiles.map((profile) => (
          <div key={profile.id} className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-lg">🚚</div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{profile.provider} — {profile.service}</p>
                <p className="text-xs text-gray-500">{profile.deliveryTime} • {profile.tracking ? "Tracked" : "Untracked"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {profile.freeShipping ? (
                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">Free</span>
              ) : (
                <span className="text-sm font-bold text-gray-900">£{profile.cost}</span>
              )}
              <button onClick={() => removeProfile(profile.id)} className="text-xs text-red-500 hover:underline">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
