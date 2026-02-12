"use server";

import api from "@/lib/axios";
import { ENDPOINTS } from "@/lib/endpoints";

export async function loginAction(formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    const res = await api.post(ENDPOINTS.AUTH.LOGIN, {
      email,
      password,
    });

    return {
      success: true,
      user: res.data,
    };
  } catch (error) {
    return {
      success: false,
      error: "Invalid email or password",
    };
  }
}
