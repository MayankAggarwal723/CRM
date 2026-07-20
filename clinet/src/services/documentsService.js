import api from "../api/axios";

export const getDocumentsData = async (params = {}) => {
  const response = await api.get("/employee/documents", { params });
  return response.data;
};

export const uploadDocument = async (formData) => {
  const response = await api.post("/employee/documents/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const deleteDocument = async (id) => {
  const response = await api.delete(`/employee/documents/${id}`);
  return response.data;
};