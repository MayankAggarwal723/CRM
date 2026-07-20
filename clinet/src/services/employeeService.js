import api from "../api/axios";

export const getEmployees = async (params = {}) => {
  const response = await api.get("/admin/employees", { params });
  return response.data;
};

export const getEmployeeById = async (id) => {
  const response = await api.get(`/admin/employees/${id}`);
  return response.data;
};

export const createEmployeeRecord = async (payload) => {
  const response = await api.post("/admin/employees", payload);
  return response.data;
};

export const updateEmployee = async (id, payload) => {
  const response = await api.put(`/admin/employees/${id}`, payload);
  return response.data;
};

export const deleteEmployee = async (id) => {
  const response = await api.delete(`/admin/employees/${id}`);
  return response.data;
};
