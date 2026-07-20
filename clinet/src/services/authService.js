import api from "../api/axios";

export const login = async (payload) => {
  const response = await api.post("/auth/login", payload);
  return response.data;
};

export const logout = async () => {
  try {
    const response = await api.post("/auth/logout");
    return response.data;
  } finally {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
};

export const getMe = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};
