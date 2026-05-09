import axiosClient from "../axiosClient";

// Get all favorite recipes
export const getFavoriteRecipes = async () => {
  const response = await axiosClient.get("/userRecipe");

  return response.data;
};

// Add recipe to favorites
export const createFavoriteRecipe = async (data) => {
  const response = await axiosClient.post("/userRecipe", data);

return response.data;
};

// Delete favorite recipe
export const deleteFavoriteRecipe = async (id) => {
  const response = await axiosClient.delete(`/userRecipe/${id}`);

  return response.data;
};

