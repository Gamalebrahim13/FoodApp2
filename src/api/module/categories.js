import axiosClient from "../axiosClient";

export const getCategories = async () => {
  const response = await axiosClient.get("/Category", {
  
  });

  return response.data.data; // 👈 مهم جدًا (array بس)
};
export const deleteCategory = async (id) => {
  const response = await axiosClient.delete(`/Category/${id}`);
  
  return response.data; // سيبها عامة
};

export const addCategory = async (data) => {
  const response = await axiosClient.post("/Category", data);
  return response.data;
};
export const updateCategory = async (id, data) => {
  const response = await axiosClient.put(`/Category/${id}`, data);
  return response.data;
};
