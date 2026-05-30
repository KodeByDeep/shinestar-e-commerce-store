"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

interface UserRow { _id: string; name: string; email: string; role: string; createdAt: string; }

export default function AdminCustomersPage() {
  const { user: me } = useAuth();
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    const res = await fetch("/api/users");
    const json = await res.json();
    setUsers(json.data || []);
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, []);

  const toggleRole = async (id: string) => {
    await fetch(`/api/users/${id}/role`, { method: "PATCH" });
    fetchUsers();
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand"></div></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Customers</h1>
      <div className="bg-white rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-gray-500 border-b bg-gray-50"><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Joined</th><th className="p-3">Role</th><th className="p-3">Action</th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-b last:border-0">
                <td className="p-3 font-medium">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3 text-xs">{new Date(u.createdAt).toLocaleDateString("en-GB")}</td>
                <td className="p-3"><span className={`px-2 py-0.5 rounded-full text-xs ${u.role === "admin" ? "bg-purple-100 text-purple-800" : "bg-gray-100"}`}>{u.role}</span></td>
                <td className="p-3">
                  {u._id !== me?._id ? (
                    <button onClick={() => toggleRole(u._id)} className="text-xs px-2 py-1 bg-brand text-white rounded hover:bg-brand-dark transition">
                      {u.role === "admin" ? "Demote" : "Make Admin"}
                    </button>
                  ) : <span className="text-xs text-gray-400">You</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
