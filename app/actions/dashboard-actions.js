"use server";

import api from "@/lib/axios";
import { ENDPOINTS } from "@/lib/endpoints";

export async function getTotalUsers() {
  const res = await api.get(ENDPOINTS.USERS.GET_ALL);
  return res.data.length;
}

export async function getTotalAppointments() {
  const res = await api.get(ENDPOINTS.APPOINTMENTS.GET_ALL);

  return res.data.length;
}
export async function getTotalServices() {
  const res = await api.get(ENDPOINTS.SERVICES.GET_ALL);

  return res.data.length;
}

export async function getAllProviders() {
  try {
    const res = await api.get("/users"); // fetch all users
    const providers = res.data.filter((user) => user.role === "PROVIDER"); // only PROVIDER
    return providers;
  } catch (error) {
    console.error("Failed to fetch providers:", error);
    return []; // return empty array if error
  }
}
