import React, { useEffect, useState } from "react";
import Header from "../../../Shared/components/Header/Header";
import recipeImg from "../../../../assets/imges/recipe.png";
import { Form, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { getTags } from "../../../../api/module/tags";
import { getCategories } from "../../../../api/module/categories";
import axiosClient from "../../../../api/axiosClient";

export default function AddRecipe() {
  // 🧠 form state
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    tagId: "",
    categoriesIds: [], // 👈 صح: IDs
  });

  const [tags, setTags] = useState([]);
  const [categories, setCategories] = useState([]);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const [loading, setLoading] = useState(false);
 const navigate = useNavigate();
  // 📥 fetch data
  const fetchData = async () => {
    try {
      const [tagsRes, catRes] = await Promise.all([
        getTags(),
        getCategories(),
      ]);

      setTags(tagsRes?.data || tagsRes);
      setCategories(catRes);
    } catch (error) {
      console.log(error);
      toast.error("Error loading data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🧠 inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 📌 categories (multi select IDs)
  const handleCategoryChange = (e) => {
    const selectedIds = Array.from(e.target.selectedOptions).map((opt) =>
      Number(opt.value)
    );

    setFormData((prev) => ({
      ...prev,
      categoriesIds: selectedIds,
    }));
  };

  // 🖼 image
  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // 🚀 submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // validation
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

    // 👇 مهم: array ids
    formData.categoriesIds.forEach((id) => {
      data.append("categoriesIds", id);
    });

    if (image) {
      data.append("recipeImage", image);
    }

    try {
      setLoading(true);

      await axiosClient.post("/Recipe", data, {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });

      toast.success("Recipe added successfully 🔥");

      // reset
      setFormData({
        name: "",
        description: "",
        price: "",
        tagId: "",
        categoriesIds: [],
      });

      setImage(null);
      setPreview(null);
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.message || "Error adding recipe"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header
        title={"Add Recipe"}
        description={"Fill the form to create new recipe"}
        imgUrl={recipeImg}
      />
      

      <div className="container-fluid minrecipe mt-2 rounded-4">
        <div className="row  justify-content-between align-items-center p-2">
          <div className="col-md-8 colorp ">
            <h5>Fill the <span className="spancolor" >Recipes</span>!</h5>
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

          {/* Category (single select but array in backend) */}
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
              onClick={() => {
                setFormData({
                  name: "",
                  description: "",
                  price: "",
                  tagId: "",
                  categoriesIds: [],
                });
                setImage(null);
                setPreview(null);
              }}
            >
              Cancel
            </Button>

            <Button type="submit" variant="success" disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </Button>
          </div>
        </Form>
      </div>
    </>
  );
}     