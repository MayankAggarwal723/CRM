import api from "../api/axios";

// Creates a new employee record (used by the Add Employee form)
export const createEmployee = async (payload) => {
  const response = await api.post("/admin/employees", payload);
  return response.data;
};
