"use client";

export default function ServicesTable({ services, onEdit, onView, onDelete }) {
  if (!services?.length) {
    return <p className="text-gray-500">No services found.</p>;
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
              Description
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
              Price
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
              Provider
            </th>
            <th className="px-6 py-3 text-center text-sm font-medium text-gray-700 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="bg-white divide-y divide-gray-200">
          {services.map((service) => (
            <tr key={service.id} className="hover:bg-gray-50 transition">
              <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">
                {service.name}
              </td>
              <td className="px-6 py-4 text-gray-600">{service.description}</td>
              <td className="px-6 py-4 text-gray-800">${service.price}</td>
              <td className="px-6 py-4 text-gray-800">
                {service.provider.name}
              </td>
              <td className="px-6 py-4 flex justify-center gap-2">
                <button
                  onClick={() => onView(service.id)}
                  className="bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200 transition"
                >
                  View
                </button>

                <button
                  onClick={() => onEdit(service.id)}
                  className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded hover:bg-yellow-200 transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDelete && onDelete(service.id)}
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
