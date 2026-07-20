import api from "../api/axios";

export const getScheduleData = async (params = {}) => {
  const response = await api.get("/employee/schedule", { params });
  return response.data;
};

export const addScheduleItem = async (data) => {
  const response = await api.post("/employee/schedule", data);
  return response.data;
};

export const deleteScheduleItem = async (id) => {
  const response = await api.delete(`/employee/schedule/${id}`);
  return response.data;
};
