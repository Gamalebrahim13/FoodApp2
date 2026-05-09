import axiosClient from "../axiosClient";

export const getUsers = async (
  pageSize,
  pageNumber,
  userName = ""
) => {
  const response = await axiosClient.get("/Users", {
    params: {
      pageSize,
      pageNumber,
      userName,
    },
  });

  return response.data;
};

export const deleteUser = async (id) => {
  const response = await axiosClient.delete(`/Users/${id}`);

  return response.data;
};