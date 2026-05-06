
import axiosClient from "../axiosClient";
export const getRecipes = async (pageSize = 10, pageNumber = 1) => {
  const response = await axiosClient.get("/Recipe", {
    params: {
      pageSize,
      pageNumber,
    },
  });
  return response.data;
};
export const DeleteRecipe = async (recipeId) => {
  const response = await axiosClient.delete(`/Recipe/${recipeId}`);
  return response.data;
};




