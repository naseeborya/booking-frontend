"use client";
import { useRouter } from "next/navigation";
import UserTable from "./UsersTable";

export default function UserWrapper({ users }) {
  const router = useRouter();

  console.log("usssser", users);

  return (
    <div>
      {/* Top bar */}
      <div className="flex justify-end mb-4">
        <button
          onClick={() => router.push("/admin/users/new")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + New user
        </button>
      </div>

      <UserTable
        users={users}
        onEdit={(id) => router.push(`/admin/users/${id}`)}
        onView={(id) => router.push(`/admin/users/${id}`)}
      />
    </div>
  );
}
