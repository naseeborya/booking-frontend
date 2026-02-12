import api from "@/lib/axios";
import { ENDPOINTS } from "@/lib/endpoints";

// Get all services
export async function getAllServices() {
  const res = await api.get(ENDPOINTS.SERVICES.GET_ALL);
  return res.data;
}

// Get single service
export async function getServiceById(id) {
  if (!id) throw new Error("Service ID is required");
  const res = await api.get(ENDPOINTS.SERVICES.GET_BY_ID(id));
  return res.data;
}

// Create service
export async function createService(data) {
  const res = await api.post(ENDPOINTS.SERVICES.CREATE, data);
  return res.data;
}

// Update service
export async function updateService(id, data) {
  const res = await api.put(ENDPOINTS.SERVICES.UPDATE(id), data);
  return res.data;
}

// Delete service
export async function deleteService(id) {
  const res = await api.delete(ENDPOINTS.SERVICES.DELETE(id));
  return res.data;
}
