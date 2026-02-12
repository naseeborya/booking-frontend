export const ENDPOINTS = {
  // =====================
  // AUTH
  // =====================
  AUTH: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
  },

  // =====================
  // USERS
  // =====================
  USERS: {
    GET_ALL: "/users",
    GET_BY_ID: (id) => `/users/${id}`,
    UPDATE: (id) => `/users/${id}`,
    PATCH: (id) => `/users/${id}`,
    DELETE: (id) => `/users/${id}`,
  },

  // =====================
  // SERVICES
  // =====================
  SERVICES: {
    CREATE: "/services",
    GET_ALL: "/services",
    GET_BY_ID: (id) => `/services/${id}`,
    UPDATE: (id) => `/services/${id}`,
    PATCH: (id) => `/services/${id}`,
    DELETE: (id) => `/services/${id}`,
  },

  // =====================
  // APPOINTMENTS
  // =====================
  APPOINTMENTS: {
    BOOK: "/appointments/book",
    GET_ALL: "/appointments",
    GET_BY_ID: (id) => `/appointments/${id}`,
    CANCEL: (id) => `/appointments/${id}/cancel`,
  },

  // =====================
  // PROVIDERS (future)
  // =====================
  PROVIDERS: {
    GET_ALL: "/providers",
    GET_BY_ID: (id) => `/providers/${id}`,
  },
};
