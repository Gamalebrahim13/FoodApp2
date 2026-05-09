import React, { useEffect, useState, useContext } from "react";
import Header from "../../../Shared/components/Header/Header";
import recipeimg from "../../../../assets/imges/recipe.png";

import {
  getRecipes,
  DeleteRecipe,
} from "../../../../api/module/recipes";

import { getTags } from "../../../../api/module/tags";
import { getCategories } from "../../../../api/module/categories";

import { Dropdown, Modal, Button } from "react-bootstrap";

import NoData from "../../../Shared/components/NoData/NoData";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import {
  FaEye,
  FaEdit,
  FaTrash,
  FaHeart,
} from "react-icons/fa";

import DeleteConfirmation from "../../../Shared/components/DeleteConfirmation/DeleteConfirmation";
import { AuthContext } from "../../../../context/Authcontext";

import {
  getFavoriteRecipes,
  createFavoriteRecipe,
  deleteFavoriteRecipe,
} from "../../../../api/module/favs";

export default function RecepeList() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const { loginData } = useContext(AuthContext);
  const role = loginData?.userGroup;

  const navigate = useNavigate();

  // =========================
  // FILTERS + PAGINATION
  // =========================
  const [filters, setFilters] = useState({
    name: "",
    tagId: "",
    categoryId: "",
    page: 1,
  });

  const [totalPages, setTotalPages] = useState(1);
  const [tags, setTags] = useState([]);
  const [categories, setCategories] = useState([]);

  // =========================
  // DELETE STATES
  // =========================
  const [selectedName, setSelectedName] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  // =========================
  // VIEW MODAL STATES
  // =========================
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // =========================
  // FAVORITES
  // =========================
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  // =========================
  // CHECK FAVORITE
  // =========================
  const isCurrentRecipeFavorite = (recipeId) => {
    return favoriteRecipes?.some(
      (fav) =>
        fav.recipeId === recipeId ||
        fav.recipe?.id === recipeId ||
        fav.id === recipeId
    );
  };

  // =========================
  // GET FAVORITE RECORD
  // =========================
  const getFavoriteRecord = (recipeId) => {
    return favoriteRecipes?.find(
      (fav) =>
        fav.recipeId === recipeId ||
        fav.recipe?.id === recipeId ||
        fav.id === recipeId
    );
  };

  // =========================
  // FETCH FAVORITES
  // =========================
  const fetchFavoriteRecipes = async () => {
    try {
      const data = await getFavoriteRecipes();

      if (Array.isArray(data)) {
        setFavoriteRecipes(data);
      } else if (Array.isArray(data?.data)) {
        setFavoriteRecipes(data.data);
      } else {
        setFavoriteRecipes([]);
      }
    } catch (error) {
      console.log("Error fetching favorites:", error);
      setFavoriteRecipes([]);
    }
  };

  // =========================
  // TOGGLE FAVORITE
  // =========================
  const handleToggleFavorite = async () => {
    if (!selectedRecipe) return;

    try {
      setFavoriteLoading(true);

      const favoriteRecord = getFavoriteRecord(selectedRecipe.id);
      const isFav = !!favoriteRecord;

      if (isFav) {
        await deleteFavoriteRecipe(favoriteRecord.id);

        setFavoriteRecipes((prev) =>
          prev.filter((fav) => fav.id !== favoriteRecord.id)
        );

        toast.success("Removed from favorites");
      } else {
        const response = await createFavoriteRecipe({
          recipeId: selectedRecipe.id,
        });

        setFavoriteRecipes((prev) => [
          ...prev,
          response?.data || {
            recipeId: selectedRecipe.id,
            id: Date.now(),
          },
        ]);

        toast.success("Added to favorites");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to update favorite");
    } finally {
      setFavoriteLoading(false);
    }
  };

  // =========================
  // FETCH RECIPES
  // =========================
  const fetchRecipes = async () => {
    try {
      setLoading(true);

      const res = await getRecipes(
        10,
        filters.page,
        filters.name,
        filters.tagId,
        filters.categoryId
      );

      setRecipes(
        Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res)
          ? res
          : []
      );

      setTotalPages(res?.totalNumberOfPages || res?.totalPages || 1);
    } catch (error) {
      console.log("Error:", error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // FETCH TAGS
  // =========================
  const fetchTags = async () => {
    try {
      const res = await getTags();

      setTags(Array.isArray(res) ? res : res?.data || []);
    } catch (error) {
      console.log(error);
      setTags([]);
    }
  };

  // =========================
  // FETCH CATEGORIES
  // =========================
  const fetchCategories = async () => {
    try {
      const res = await getCategories();

      setCategories(Array.isArray(res) ? res : res?.data || []);
    } catch (error) {
      console.log(error);
      setCategories([]);
    }
  };

  // =========================
  // USE EFFECTS
  // =========================
  useEffect(() => {
    fetchRecipes();
  }, [filters]);

  useEffect(() => {
    fetchTags();
    fetchCategories();
    fetchFavoriteRecipes();
  }, []);

  // =========================
  // FILTER CHANGE
  // =========================
  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]:
        name === "tagId" || name === "categoryId"
          ? value
            ? Number(value)
            : ""
          : value,
      page: 1,
    }));
  };

  // =========================
  // VIEW RECIPE
  // =========================
  const handleViewRecipe = (recipe) => {
    setSelectedRecipe(recipe);
    setShowViewModal(true);
  };

  // =========================
  // DELETE
  // =========================
  const confirmDelete = (id, name) => {
    setSelectedId(id);
    setSelectedName(name);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    try {
      await DeleteRecipe(selectedId);

      setRecipes((prev) =>
        prev.filter((item) => item.id !== selectedId)
      );

      toast.success(`${selectedName} Deleted successfully`);
    } catch (error) {
      console.log(error);
      toast.error("Error deleting recipe");
    } finally {
      setShowDeleteModal(false);
      setSelectedId(null);
    }
  };

  return (
    <>
      <Header
        title={"Recipes Items"}
        description={"You can manage recipes, edit or delete them"}
        imgUrl={recipeimg}
      />

      <div className="container-fluid px-2 px-md-4 mt-4">
        {/* HEADER */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
          <div>
            <h5 className="fw-bold">Recipe Table</h5>
            <p className="text-muted mb-0">
              You can check all details
            </p>
          </div>

          {role !== "SystemUser" && (
            <button
              className="btn btn-success"
              onClick={() =>
                navigate("/dashboard/RecepeData")
              }
            >
              Add New Item
            </button>
          )}
        </div>

        {/* FILTERS */}
        <div className="row g-2 mb-3">
          <div className="col-12 col-md-6">
            <input
              type="text"
              name="name"
              value={filters.name}
              onChange={handleFilterChange}
              placeholder="Search recipes..."
              className="form-control"
            />
          </div>

          <div className="col-6 col-md-3">
            <select
              name="tagId"
              value={filters.tagId}
              onChange={handleFilterChange}
              className="form-control"
            >
              <option value="">All Tags</option>

              {tags?.map((tag) => (
                <option key={tag.id} value={tag.id}>
                  {tag.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-6 col-md-3">
            <select
              name="categoryId"
              value={filters.categoryId}
              onChange={handleFilterChange}
              className="form-control"
            >
              <option value="">All Categories</option>

              {categories?.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* TABLE */}
        {loading ? (
          <div className="text-center py-5">
            <div
              className="spinner-border text-success"
              role="status"
            >
              <span className="visually-hidden">
                Loading...
              </span>
            </div>
          </div>
        ) : recipes?.length > 0 ? (
          <>
            <div
              className="table-responsive"
              style={{
                overflow: "visible",
              }}
            >
              <table className="table align-middle text-center">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Image</th>

                    <th className="d-none d-md-table-cell">
                      Price
                    </th>

                    <th className="d-none d-lg-table-cell">
                      Description
                    </th>

                    <th className="d-none d-md-table-cell">
                      Tag
                    </th>

                    <th className="d-none d-lg-table-cell">
                      Category
                    </th>

                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {recipes.map((item) => (
                    <tr key={item.id}>
                      <td
                        className="text-truncate"
                        style={{ maxWidth: "120px" }}
                      >
                        {item.name}
                      </td>

                      <td>
                        <img
                          src={
                            item.imagePath
                              ? `https://upskilling-egypt.com:3006/${item.imagePath}`
                              : recipeimg
                          }
                          alt="recipe"
                          className="img-fluid"
                          style={{
                            width: "55px",
                            height: "55px",
                            objectFit: "cover",
                            borderRadius: "10px",
                          }}
                        />
                      </td>

                      <td className="d-none d-md-table-cell">
                        ${item.price}
                      </td>

                      <td
                        className="d-none d-lg-table-cell text-truncate"
                        style={{ maxWidth: "200px" }}
                      >
                        {item.description}
                      </td>

                      <td className="d-none d-md-table-cell">
                        {item.tag?.name || "No Tag"}
                      </td>

                      <td className="d-none d-lg-table-cell">
                        {item.category?.length > 0
                          ? item.category
                              .map((c) => c.name)
                              .join(", ")
                          : "No Category"}
                      </td>

                      {/* ACTIONS */}
                      <td
                        style={{
                          position: "relative",
                          overflow: "visible",
                        }}
                      >
                        {role === "SuperAdmin" ? (
                          <Dropdown align="end">
                            <Dropdown.Toggle
                              variant="light"
                              className="border-0 shadow-none bg-transparent"
                            >
                              <i className="fa fa-ellipsis-v"></i>
                            </Dropdown.Toggle>

                            <Dropdown.Menu
                              style={{
                                zIndex: 9999,
                                minWidth: "150px",
                              }}
                            >
                              <Dropdown.Item
                                onClick={() =>
                                  navigate(
                                    `/dashboard/recipeUpdate/${item.id}`
                                  )
                                }
                              >
                                <FaEdit className="me-2 text-warning" />
                                Update
                              </Dropdown.Item>

                              <Dropdown.Item
                                className="text-danger"
                                onClick={() =>
                                  confirmDelete(
                                    item.id,
                                    item.name
                                  )
                                }
                              >
                                <FaTrash className="me-2 text-danger" />
                                Delete
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        ) : (
                          <div className="d-flex justify-content-center gap-3">
                            {/* VIEW */}
                            <FaEye
                              style={{
                                cursor: "pointer",
                                color: "#198754",
                                fontSize: "18px",
                              }}
                              onClick={() =>
                                handleViewRecipe(item)
                              }
                            />

                            {/* FAVORITE */}
                            <FaHeart
                              onClick={async () => {
                                try {
                                  const favoriteRecord =
                                    getFavoriteRecord(item.id);

                                  const isFav =
                                    !!favoriteRecord;

                                  if (isFav) {
                                    await deleteFavoriteRecipe(
                                      favoriteRecord.id
                                    );

                                    setFavoriteRecipes(
                                      (prev) =>
                                        prev.filter(
                                          (fav) =>
                                            fav.id !==
                                            favoriteRecord.id
                                        )
                                    );

                                    toast.success(
                                      "Removed from favorites"
                                    );
                                  } else {
                                    const response =
                                      await createFavoriteRecipe(
                                        {
                                          recipeId: item.id,
                                        }
                                      );

                                    setFavoriteRecipes(
                                      (prev) => [
                                        ...prev,
                                        response?.data || {
                                          recipeId: item.id,
                                          id: Date.now(),
                                        },
                                      ]
                                    );

                                    toast.success(
                                      "Added to favorites"
                                    );
                                  }
                                } catch (error) {
                                  console.log(error);

                                  toast.error(
                                    "Failed to update favorite"
                                  );
                                }
                              }}
                              style={{
                                cursor: "pointer",
                                color:
                                  isCurrentRecipeFavorite(
                                    item.id
                                  )
                                    ? "#dc3545"
                                    : "#cfcfcf",
                                fontSize: "20px",
                                transition: "0.2s",
                              }}
                            />
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-center align-items-center mt-4 flex-wrap gap-2">
                <button
                  className="btn btn-light px-3 rounded-pill shadow-sm"
                  disabled={filters.page === 1}
                  onClick={() =>
                    setFilters((prev) => ({
                      ...prev,
                      page: prev.page - 1,
                    }))
                  }
                >
                  ‹
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, i) => i + 1
                ).map((page) => (
                  <button
                    key={page}
                    onClick={() =>
                      setFilters((prev) => ({
                        ...prev,
                        page,
                      }))
                    }
                    className={`btn rounded-pill shadow-sm ${
                      filters.page === page
                        ? "btn-success text-white"
                        : "btn-light"
                    }`}
                    style={{
                      minWidth: "42px",
                    }}
                  >
                    {page}
                  </button>
                ))}

                <button
                  className="btn btn-light px-3 rounded-pill shadow-sm"
                  disabled={filters.page === totalPages}
                  onClick={() =>
                    setFilters((prev) => ({
                      ...prev,
                      page: prev.page + 1,
                    }))
                  }
                >
                  ›
                </button>
              </div>
            )}
          </>
        ) : (
          <NoData />
        )}
      </div>

{/* VIEW MODAL */}
<Modal
  show={showViewModal}
  onHide={() => setShowViewModal(false)}
  centered
  size="md"
  contentClassName="border-0 overflow-hidden"
>
  <Modal.Header
    closeButton
    className="border-0 pb-0"
    style={{
      background:
        "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      padding: "12px 16px",
    }}
  >
    <Modal.Title
      className="fw-bold text-white"
      style={{
        fontSize: "16px",
      }}
    >
      {selectedRecipe?.name}
    </Modal.Title>
  </Modal.Header>

  <Modal.Body
    className="p-0"
    style={{
      background:
        "linear-gradient(180deg, #0f172a 0%, #172033 100%)",
    }}
  >
    {selectedRecipe && (
      <div
        className="overflow-hidden"
        style={{
          borderRadius: "16px",
        }}
      >
        {/* IMAGE */}
        <div
          style={{
            height: "170px",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <img
            src={
              selectedRecipe.imagePath
                ? `https://upskilling-egypt.com:3006/${selectedRecipe.imagePath}`
                : recipeimg
            }
            alt={selectedRecipe.name}
            className="w-100 h-100 object-fit-cover"
          />

          {/* OVERLAY */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(15,23,42,0.92), rgba(15,23,42,0.2))",
            }}
          ></div>

          {/* PRICE */}
          <div
            style={{
              position: "absolute",
              bottom: "14px",
              left: "14px",
            }}
          >
            <span
              className="badge px-3 py-2"
              style={{
                background: "#22c55e",
                fontSize: "11px",
                borderRadius: "20px",
              }}
            >
              ${selectedRecipe.price}
            </span>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-2">
          {/* DESCRIPTION */}
          <div
            className="mb-3 p-3"
            style={{
              background: "rgba(255,255,255,0.95)",
              borderRadius: "12px",
              border:
                "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(10px)",
            }}
          >
            <span
              className="d-block mb-2 fw-semibold"
              style={{
                color: "#0f172a",
                fontSize: "12px",
              }}
            >
              Description
            </span>

            <p
              className="mb-0"
              style={{
                color: "#64748b",
                fontSize: "12px",
                lineHeight: "1.7",
              }}
            >
              {selectedRecipe.description}
            </p>
          </div>

          {/* GRID */}
          <div className="row g-2 mb-3">
            {/* TAG */}
            <div className="col-6">
              <div
                className="h-100 p-2"
                style={{
                  background:
                    "rgba(255,255,255,0.95)",
                  borderRadius: "12px",
                  border:
                    "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <span
                  className="d-block mb-1"
                  style={{
                    color: "#94a3b8",
                    fontSize: "11px",
                  }}
                >
                  Tag
                </span>

                <span
                  className="fw-semibold"
                  style={{
                    color: "#0f172a",
                    fontSize: "12px",
                  }}
                >
                  {selectedRecipe.tag?.name ||
                    "No Tag"}
                </span>
              </div>
            </div>

            {/* CATEGORY */}
            <div className="col-6">
              <div
                className="h-100 p-2"
                style={{
                  background:
                    "rgba(255,255,255,0.95)",
                  borderRadius: "12px",
                  border:
                    "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <span
                  className="d-block mb-2"
                  style={{
                    color: "#94a3b8",
                    fontSize: "11px",
                  }}
                >
                  Categories
                </span>

                <div className="d-flex flex-wrap gap-1">
                  {selectedRecipe.category?.length >
                  0 ? (
                    selectedRecipe.category.map((c) => (
                      <span
                        key={c.id}
                        className="badge rounded-pill"
                        style={{
                          background: "#dcfce7",
                          color: "#166534",
                          fontSize: "10px",
                          fontWeight: "500",
                          padding:
                            "5px 8px",
                        }}
                      >
                        {c.name}
                      </span>
                    ))
                  ) : (
                    <span
                      style={{
                        color: "#94a3b8",
                        fontSize: "11px",
                      }}
                    >
                      No Categories
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* FAVORITE BUTTON */}
          <Button
            onClick={handleToggleFavorite}
            disabled={favoriteLoading}
            className="w-100 border-0 rounded-3 fw-semibold"
            style={{
              background:
                isCurrentRecipeFavorite(
                  selectedRecipe.id
                )
                  ? "#dc2626"
                  : "#16a34a",
              height: "40px",
              fontSize: "13px",
              boxShadow:
                "0 8px 20px rgba(0,0,0,0.2)",
            }}
          >
            <FaHeart className="me-2" />

            {isCurrentRecipeFavorite(
              selectedRecipe.id
            )
              ? "Remove Favorite"
              : "Add Favorite"}
          </Button>
        </div>
      </div>
    )}
  </Modal.Body>
</Modal>
      {/* DELETE MODAL */}
      <Modal
        show={showDeleteModal}
        onHide={() => setShowDeleteModal(false)}
        centered
      >
        <Modal.Header closeButton />

        <Modal.Body className="text-center">
          <DeleteConfirmation
            selectedName={selectedName}
            deleteItem="Recipe"
          />

          <div className="d-flex justify-content-end mt-4">
            <Button variant="danger" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}