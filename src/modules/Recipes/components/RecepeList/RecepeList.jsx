import React, { useEffect, useState } from "react";
import Header from "../../../Shared/components/Header/Header";
import recipeimg from "../../../../assets/imges/recipe.png";
import { getRecipes, DeleteRecipe } from "../../../../api/module/recipes";
import { Dropdown, Modal, Button } from "react-bootstrap";
import NoData from "../../../Shared/components/NoData/NoData";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import DeleteConfirmation from "../../../Shared/components/DeleteConfirmation/DeleteConfirmation";

export default function RecepeList() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedName, setSelectedName] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const navigate = useNavigate();

  const fetchRecipes = async () => {
    try {
      const res = await getRecipes(10, 1);
      setRecipes(res.data);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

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
        description={
          "You can manage recipes, edit or delete them بسهولة"
        }
        imgUrl={recipeimg}
      />

      <div className="container-fluid px-2 px-md-4 mt-4">

        {/* 🔍 Header + Button */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
          <div>
            <h5 className="fw-bold">Recipe Table</h5>
            <p className="text-muted mb-0">You can check all details</p>
          </div>

          <button
            className="btn btn-success w-100 w-md-auto"
            onClick={() => navigate("/dashboard/RecepeData")}
          >
            Add New Item
          </button>
        </div>

        {/* 🔎 Filters */}
        <div className="row g-2 mb-3">
          <div className="col-12 col-md-6">
            <input
              type="text"
              placeholder="Search recipes..."
              className="form-control"
            />
          </div>

          <div className="col-6 col-md-3">
            <input
              type="text"
              placeholder="Tag"
              className="form-control"
            />
          </div>

          <div className="col-6 col-md-3">
            <input
              type="text"
              placeholder="Category"
              className="form-control"
            />
          </div>
        </div>

        {/* 📊 Table */}
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : recipes.length > 0 ? (
          <div className="table-responsive">
            <table className="table align-middle text-center">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Image</th>
                  <th className="d-none d-md-table-cell">Price</th>
                  <th className="d-none d-lg-table-cell">Description</th>
                  <th className="d-none d-md-table-cell">Tag</th>
                  <th className="d-none d-lg-table-cell">Category</th>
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
                        src={`https://upskilling-egypt.com:3006/${item.imagePath}`}
                        alt="recipe"
                        className="img-fluid"
                        style={{
                          width: "50px",
                          height: "50px",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                    </td>

                    <td className="d-none d-md-table-cell">
                      {item.price}
                    </td>

                    <td
                      className="d-none d-lg-table-cell text-truncate"
                      style={{ maxWidth: "200px" }}
                    >
                      {item.description}
                    </td>

                    <td className="d-none d-md-table-cell">
                      {item.tag?.name}
                    </td>

                    <td className="d-none d-lg-table-cell">
                      {item.category?.length > 0
                        ? item.category.map((c) => c.name).join(", ")
                        : "No Category"}
                    </td>

                    {/* ⚙️ Actions */}
                    <td>
                      <Dropdown align="end">
                        <Dropdown.Toggle
                          variant="light"
                          className="border-0 shadow-none"
                        >
                          <i className="fa fa-ellipsis-v"></i>
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                          <Dropdown.Item
                            onClick={() =>
                              navigate(`/dashboard/recipe/${item.id}`)
                            }
                          >
                            <FaEye className="me-2 text-primary" />
                            View
                          </Dropdown.Item>

                          <Dropdown.Item
                            onClick={() =>
                              navigate(`/dashboard/recipeUpdate/${item.id}`)
                            }
                          >
                            <FaEdit className="me-2 text-warning" />
                            Edit
                          </Dropdown.Item>

                          <Dropdown.Item
                            className="text-danger"
                            onClick={() =>
                              confirmDelete(item.id, item.name)
                            }
                          >
                            <FaTrash className="me-2 text-danger" />
                            Delete
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <NoData />
        )}
      </div>

      {/* 🧨 Delete Modal */}
      <Modal
        show={showDeleteModal}
        onHide={() => setShowDeleteModal(false)}
        centered
      >
        <Modal.Header closeButton></Modal.Header>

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