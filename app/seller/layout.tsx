"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";

const navSections = [
  {
    title: "Overview",
    links: [
      { href: "/seller", label: "Dashboard", icon: "📊" },
    ],
  },
  {
    title: "Selling",
    links: [
      { href: "/seller/sell", label: "Sell an Item", icon: "➕" },
      { href: "/seller/listings", label: "Active Listings", icon: "📦" },
      { href: "/seller/drafts", label: "Drafts", icon: "📝" },
    ],
  },
  {
    title: "Orders",
    links: [
      { href: "/seller/orders", label: "All Orders", icon: "🛒" },
      { href: "/seller/shipping", label: "Shipping", icon: "🚚" },
      { href: "/seller/returns", label: "Returns", icon: "↩️" },
    ],
  },
  {
    title: "Finance",
    links: [
      { href: "/seller/payments", label: "Payments", icon: "💰" },
      { href: "/seller/analytics", label: "Analytics", icon: "📈" },
    ],
  },
];

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (user === null) {
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [user, pathname, router]);

  if (user === null) return null;

  return (
    <div className="flex min-h-[calc(100vh-56px)] sm:min-h-[calc(100vh-64px)] bg-gray-50">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-14 sm:top-16 left-0 h-[calc(100vh-56px)] sm:h-[calc(100vh-64px)] w-64 bg-white border-r border-gray-200 z-50 lg:z-auto transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} overflow-y-auto`}>
        {/* Seller info */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand to-pink-500 flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.charAt(0) || "S"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{user?.name || "Seller"}</p>
              <p className="text-xs text-gray-500">Seller Hub</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-4">
          {navSections.map((section) => (
            <div key={section.title}>
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">{section.title}</p>
              <div className="space-y-0.5">
                {section.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                      pathname === link.href
                        ? "bg-brand/10 text-brand font-semibold"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    <span className="text-base">{link.icon}</span>
                    <span>{link.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-3 mt-auto border-t border-gray-100">
          <Link href="/seller/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition">
            <span>⚙️</span><span>Settings</span>
          </Link>
          <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition text-left">
            <span>🚪</span><span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {/* Top bar */}
        <div className="sticky top-14 sm:top-16 z-30 bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden text-gray-600 hover:text-gray-900">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="text-lg font-bold text-gray-900">Seller Hub</h1>
          <div className="ml-auto flex items-center gap-3">
            <Link href="/seller/sell" className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-brand text-white text-sm font-semibold rounded-lg hover:bg-brand-dark transition">
              <span>+</span> List Item
            </Link>
          </div>
        </div>

        {/* Page content */}
        <main className="p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
