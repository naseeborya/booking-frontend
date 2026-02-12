import api from "../axios";
import { ENDPOINTS } from "../endpoints";

export const bookAppointment = async (data) => {
  const response = await api.post(ENDPOINTS.APPOINTMENTS.BOOK, data);
  return response.data;
};

export const getAllAppointments = async () => {
  const response = await api.get(ENDPOINTS.APPOINTMENTS.GET_ALL);
  return response.data;
};

export const getAppointmentById = async (id) => {
  const response = await api.get(ENDPOINTS.APPOINTMENTS.GET_BY_ID(id));
  return response.data;
};

export const cancelAppointment = async (id) => {
  const response = await api.post(ENDPOINTS.APPOINTMENTS.CANCEL(id));
  return response.data;
};
