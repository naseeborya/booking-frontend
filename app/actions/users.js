// app/actions/users.js
import api from "@/lib/axios";
import { ENDPOINTS } from "@/lib/endpoints";

/** =====================
 * AUTH
 * ===================== */

/**
 * Register a new user
 * @param {Object} data - { name, email, password, phone, role }
 */
export async function registerUser(data) {
  try {
    const res = await api.post(ENDPOINTS.AUTH.REGISTER, data);
    return res.data;
  } catch (error) {
    console.error("Error registering user:", error);
    throw error;
  }
}

/**
 * Login user
 * @param {Object} data - { email, password }
 */
export async function loginUser(data) {
  try {
    const res = await api.post(ENDPOINTS.AUTH.LOGIN, data);
    return res.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
}

/** =====================
 * USERS
 * ===================== */

/**
 * Fetch all users
 */
export async function getAllUsers() {
  try {
    const res = await api.get(ENDPOINTS.USERS.GET_ALL);
    return res.data;
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
}

/**
 * Fetch a single user by ID
 */
export async function getUserById(id) {
  if (!id) throw new Error("User ID is required");
  try {
    const res = await api.get(ENDPOINTS.USERS.GET_BY_ID(id));
    return res.data;
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
}

/**
 * Update an existing user
 */
export async function updateUser(id, data) {
  if (!id) throw new Error("User ID is required");
  try {
    const res = await api.put(ENDPOINTS.USERS.UPDATE(id), data);
    return res.data;
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
}

/**
 * Patch an existing user
 */
export async function patchUser(id, data) {
  if (!id) throw new Error("User ID is required");
  try {
    const res = await api.patch(ENDPOINTS.USERS.PATCH(id), data);
    return res.data;
  } catch (error) {
    console.error("Error patching user:", error);
    throw error;
  }
}

/**
 * Delete a user
 */
export async function deleteUser(id) {
  if (!id) throw new Error("User ID is required");
  try {
    const res = await api.delete(ENDPOINTS.USERS.DELETE(id));
    return res.data;
  } catch (error) {
    console.error("Error deleting user:", error);
    throw error;
  }
}

/**
 * Get all providers (role === "PROVIDER")
 */
export async function getAllProviders() {
  const users = await getAllUsers();
  return users.filter((u) => u.role === "PROVIDER");
}
