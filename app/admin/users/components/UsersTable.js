"use client";

export default function UserTable({ users, onEdit, onView, onDelete }) {
  console.log("users are :::", users);
  if (!users?.length) {
    return <p className="text-gray-500">No user found.</p>;
  }

  return (
    <div className="overflow-x-auto bg-white shadow-lg rounded-xl p-4">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50 rounded-t-xl">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
              Name
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
              Email
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
              Mobile
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
              Role
            </th>
            <th className="px-6 py-3 text-center text-sm font-medium text-gray-700 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="bg-white divide-y divide-gray-200">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50 transition">
              <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">
                {user.name}
              </td>
              <td className="px-6 py-4 text-gray-600">{user.email}</td>
              <td className="px-6 py-4 text-gray-800">${user.phone}</td>
              <td className="px-6 py-4 text-gray-800">{user.role}</td>
              <td className="px-6 py-4 flex justify-center gap-2">
                <button
                  onClick={() => onView(user.id)}
                  className="bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200 transition"
                >
                  View
                </button>

                <button
                  onClick={() => onEdit(user.id)}
                  className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded hover:bg-yellow-200 transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDelete && onDelete(user.id)}
                  className="bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200 transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
