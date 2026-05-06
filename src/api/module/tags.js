 import axiosClient from "../axiosClient";
export const getTags = async () => {
  const response = await axiosClient.get("/tag", {
  
  });
  return response.data;
};
