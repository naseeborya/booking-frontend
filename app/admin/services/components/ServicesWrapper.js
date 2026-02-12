"use client";

import { useRouter } from "next/navigation";
import ServicesTable from "./ServicesTable";

export default function ServicesWrapper({ services }) {
  const router = useRouter();

  return (
    <div>
      {/* Top bar */}
      <div className="flex justify-end mb-4">
        <button
          onClick={() => router.push("/admin/services/new")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + New Service
        </button>
      </div>

      <ServicesTable
        services={services}
        onEdit={(id) => router.push(`/admin/services/${id}`)}
        onView={(id) => router.push(`/admin/services/${id}`)}
      />
    </div>
  );
}
