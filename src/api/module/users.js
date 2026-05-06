 import axiosClient from "../axiosClient";
export const getUsers = async () => {
  const response = await axiosClient.get("/Users", {
  
  });
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await axiosClient.delete(`/Users/${id}`);
  
  return response.data; // سيبها عامة
};

