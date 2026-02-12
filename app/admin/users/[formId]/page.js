import { getAllProviders } from "@/app/actions/dashboard-actions";
import {
  createService,
  getServiceById,
  updateService,
} from "@/app/actions/services";
import { getAllUsers } from "@/app/actions/users";
import { redirect, notFound } from "next/navigation";

export default async function UserFormPage({ params }) {
  // Fetch all providers
  const users = await getAllUsers();

  const resolvedParams = await Promise.resolve(params);
  const formId = String(resolvedParams.formId);
  const isNew = formId === "new";

  // Fetch service if editing
  let user = null;
  if (!isNew) {
    user = await getServiceById(formId);
    if (!user) notFound();
  }

  async function handleSubmit(formData) {
    "use server";

    const data = {
      name: formData.get("name"),
      description: formData.get("description"),
      price: Number(formData.get("price")),
      providerId: Number(formData.get("providerId")),
    };

    if (isNew) {
      await createService(data);
    } else {
      await updateService(formId, data);
    }

    redirect("/admin/users");
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          {isNew ? "Create New Service" : `Edit Service: ${service.name}`}
        </h1>

        <form action={handleSubmit} className="space-y-5">
          {/* Service Name */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">
              Service Name
            </label>
            <input
              name="name"
              defaultValue={service?.name ?? ""}
              className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="Enter service name"
              required
            />
          </div>

          {/* Description */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              defaultValue={service?.description ?? ""}
              className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="Enter service description"
              rows={4}
            />
          </div>

          {/* Price */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Price</label>
            <input
              type="number"
              name="price"
              defaultValue={service?.price ?? ""}
              className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="Enter service price"
              required
            />
          </div>

          {/* Provider */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Provider</label>
            <select
              name="providerId"
              defaultValue={service?.provider?.id ?? ""}
              className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              required
            >
              <option value="">Select Provider</option>
              {providers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.email})
                </option>
              ))}
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow transition"
            >
              {isNew ? "Create Service" : "Update Service"}
            </button>

            <a
              href="/admin/services"
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-6 py-3 rounded-lg shadow transition"
            >
              Cancel
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
