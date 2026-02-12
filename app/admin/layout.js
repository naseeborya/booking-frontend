"use client";

import { clearSession, getUserFromSession } from "@/lib/session";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const user = getUserFromSession();

    if (!user || user.role !== "ADMIN") {
      router.push("/login");
    }
  }, []);

  function logout() {
    clearSession();
    router.push("/login");
  }

  const linkClass = (path) =>
    `block px-4 py-2 rounded transition ${
      pathname === path
        ? "bg-slate-700 text-white font-semibold"
        : "hover:bg-slate-800 text-gray-300"
    }`;

  return (
    <div className="flex min-h-screen bg-zinc-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white flex flex-col">
        <div className="p-6 text-xl font-bold border-b border-zinc-800">
          Admin Panel
        </div>

        <nav className="flex-1 px-2 py-4 space-y-2">
          <Link
            href="/admin/dashboard"
            className={linkClass("/admin/dashboard")}
          >
            Dashboard
          </Link>

          <Link href="/admin/users" className={linkClass("/admin/users")}>
            Users
          </Link>

          <Link href="/admin/services" className={linkClass("/admin/services")}>
            Services
          </Link>

          <Link
            href="/admin/appointments"
            className={linkClass("/admin/appointments")}
          >
            Appointments
          </Link>
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <button
            onClick={logout}
            className="w-full bg-gray-600 hover:bg-slate-800 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
