import React, { useEffect, useState } from "react";
import Header from "../../../Shared/components/Header/Header";
import recipeImg from "../../../../assets/imges/recipe.png";
import { Form, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { getTags } from "../../../../api/module/tags";
import { getCategories } from "../../../../api/module/categories";
import axiosClient from "../../../../api/axiosClient";

export default function RecipeUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();

  // 🧠 form state
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    tagId: "",
    categoriesIds: [],
  });

  const [tags, setTags] = useState([]);
  const [categories, setCategories] = useState([]);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const [loading, setLoading] = useState(false);

  // 📥 fetch tags + categories + recipe
  const fetchData = async () => {
    try {
      const [tagsRes, catRes, recipeRes] = await Promise.all([
        getTags(),
        getCategories(),
        axiosClient.get(`/Recipe/${id}`),
      ]);

      setTags(tagsRes?.data || tagsRes);
      setCategories(catRes);

      const recipe = recipeRes.data;

      setFormData({
        name: recipe.name || "",
        description: recipe.description || "",
        price: recipe.price || "",
        tagId: recipe.tag?.id || "",
        categoriesIds: recipe.category
          ? recipe.category.map((c) => c.id)
          : [],
      });

      if (recipe.imagePath) {
  setPreview(
    `https://upskilling-egypt.com:3006/${recipe.imagePath}`
  );
} // 👈 صورة جاية من السيرفر
    } catch (error) {
      console.log(error);
      toast.error("Error loading recipe data");
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  // 🧠 inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 🖼 image
  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // 🚀 submit (UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name) return toast.error("Name required");
    if (!formData.price) return toast.error("Price required");
    if (!formData.tagId) return toast.error("Tag required");
    if (formData.categoriesIds.length === 0)
      return toast.error("Select at least one category");

    const data = new FormData();

    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", formData.price);
    data.append("tagId", formData.tagId);

    formData.categoriesIds.forEach((id) => {
      data.append("categoriesIds", id);
    });

    // 👇 ابعت الصورة بس لو اتغيرت
    if (image) {
      data.append("recipeImage", image);
    }

    try {
      setLoading(true);

      await axiosClient.put(`/Recipe/${id}`, data, {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });

      toast.success("Recipe updated successfully 🔥");

      navigate("/dashboard/RecepeList");
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.message || "Error updating recipe"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header
        title={"Update Recipe"}
        description={"Edit your recipe easily"}
        imgUrl={recipeImg}
      />

       <div className="container-fluid minrecipe mt-2 rounded-4">
        <div className="row  justify-content-between align-items-center p-2">
          <div className="col-md-8 colorp ">
            <h5>Edit the <span className="spancolor" >Recipes</span>!</h5>
            <p>you can now fill the meals easily using the table and form , click here and sill it with the table !</p>
          </div>
          <div className="col-md-4  text-end">
            <button onClick={()=>navigate("/dashboard/RecepeList")} className="btn btn-success  " >
              All Recipes <i className="fa fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>

      <div className="container mt-4">
        <Form onSubmit={handleSubmit} className="p-4 shadow-sm rounded-4">
          {/* Name */}
          <Form.Group className="mb-3">
            <Form.Control
              type="text"
              placeholder="Recipe Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Tag */}
          <Form.Group className="mb-3">
            <Form.Select
              name="tagId"
              value={formData.tagId}
              onChange={handleChange}
            >
              <option value="">Select Tag</option>
              {tags.map((tag) => (
                <option key={tag.id} value={tag.id}>
                  {tag.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Price */}
          <Form.Group className="mb-3">
            <Form.Control
              type="number"
              placeholder="Price"
              name="price"
              value={formData.price}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Category */}
          <Form.Group className="mb-3">
            <Form.Select
              value={formData.categoriesIds[0] || ""}
              onChange={(e) => {
                setFormData((prev) => ({
                  ...prev,
                  categoriesIds: [Number(e.target.value)],
                }));
              }}
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Description */}
          <Form.Group className="mb-3">
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Image */}
          <Form.Group className="mb-4">
            <Form.Control type="file" onChange={handleImage} />

            {preview && (
              <img
                src={preview}
                alt="preview"
                className="mt-3 rounded"
                width="120"
              />
            )}
          </Form.Group>

          {/* Buttons */}
          <div className="d-flex justify-content-end gap-3">
            <Button
              variant="light"
              type="button"
              onClick={() => navigate("/dashboard/RecepeList")}
            >
              Cancel
            </Button>

            <Button type="submit" variant="success" disabled={loading}>
              {loading ? "Updating..." : "Update"}
            </Button>
          </div>
        </Form>
      </div>
    </>
  );
}