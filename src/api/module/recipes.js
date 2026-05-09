import axiosClient from "../axiosClient";

export const getRecipes = async (
  pageSize = 10,
  pageNumber = 1,
  name,
  tagId,
  categoryId
) => {
  const response = await axiosClient.get("/Recipe", {
    params: {
      pageSize,
      pageNumber,
      name: name || undefined,
      tagId: tagId || undefined,
      categoryId: categoryId || undefined,
    },
  });

  return response.data;
};

export const DeleteRecipe = async (recipeId) => {
  const response = await axiosClient.delete(`/Recipe/${recipeId}`);
  return response.data;
};