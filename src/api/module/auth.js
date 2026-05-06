import axiosClient from "../axiosClient";

export const login = async (data) => {
  const response = await axiosClient.post("/Users/Login", data);
  return response.data;
};
export const changePassword = async (data) => {
  const response = await axiosClient.put("/Users/ChangePassword", data);
  return response.data;
};  


