"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

const navLinks = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/customers", label: "Customers" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <ProtectedRoute requireAdmin>
      <div className="flex min-h-[calc(100vh-120px)]">
        {/* Sidebar */}
        <aside className="w-56 bg-brand text-white shrink-0">
          <div className="p-5 border-b border-white/10">
            <h2 className="font-bold text-sm">Admin Panel</h2>
          </div>
          <nav className="p-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-3 py-2 rounded text-sm transition ${
                  pathname === link.href ? "bg-white/20 font-semibold" : "hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="p-3 mt-auto border-t border-white/10">
            <p className="text-xs text-white/60 px-3 mb-2">{user?.name}</p>
            <button onClick={logout} className="w-full px-3 py-2 text-sm text-left hover:bg-white/10 rounded transition">
              Logout
            </button>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 p-6 bg-gray-50 overflow-auto">
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}
