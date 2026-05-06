import React, { useEffect, useState } from "react";
import Header from "../../../Shared/components/Header/Header";
import categoryImg from "../../../../assets/imges/images/header.png";
import { toast } from "react-toastify";

import {
  getCategories,
  deleteCategory,
  addCategory,
  updateCategory,
} from "../../../../api/module/categories";

import { Modal, Button, Form } from "react-bootstrap";
import { FaEdit, FaTrash } from "react-icons/fa";
import NoData from "../../../Shared/components/NoData/NoData";
import DeleteConfirmation from "../../../Shared/components/DeleteConfirmation/DeleteConfirmation";

export default function CategoriesList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🧨 delete states
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedName, setSelectedName] = useState(null);

  // ➕ add states
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [loadingAdd, setLoadingAdd] = useState(false);

  // ✏️ update states
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [updatedCategoryName, setUpdatedCategoryName] = useState("");
  const [loadingUpdate, setLoadingUpdate] = useState(false);

  // 📥 get data
  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // 🧨 open delete modal
  const handleShowDelete = (cat) => {
    setSelectedId(cat.id);
    setSelectedName(cat.name);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedId(null);
    setSelectedName(null);
  };

  // ❌ delete
  const handleDelete = async () => {
    try {
      await deleteCategory(selectedId);

      setCategories((prev) =>
        prev.filter((cat) => cat.id !== selectedId)
      );

      toast.success(`${selectedName} deleted successfully`);
      handleClose();
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to delete category";
      toast.error(message);
    }
  };

  // ✏️ open update modal
  const handleEdit = (cat) => {
    setSelectedId(cat.id);
    setUpdatedCategoryName(cat.name);
    setShowUpdateModal(true);
  };

  // ✏️ update
  const handleUpdate = async () => {
    if (!updatedCategoryName.trim()) {
      return toast.error("Category name is required");
    }

    try {
      setLoadingUpdate(true);

      await updateCategory(selectedId, {
        name: updatedCategoryName,
      });

      setCategories((prev) =>
        prev.map((cat) =>
          cat.id === selectedId
            ? { ...cat, name: updatedCategoryName }
            : cat
        )
      );

      toast.success(`${updatedCategoryName} updated successfully`);

      setShowUpdateModal(false);
      setUpdatedCategoryName("");
      setSelectedId(null);
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to update category";
      toast.error(message);
    } finally {
      setLoadingUpdate(false);
    }
  };

  // ➕ add
  const handleAdd = async () => {
    if (!newCategoryName.trim()) {
      return toast.error("Category name is required");
    }

    try {
      setLoadingAdd(true);

      const createdCategory = await addCategory({
        name: newCategoryName,
      });

      setCategories((prev) => [...prev, createdCategory]);

      toast.success(`${newCategoryName} added successfully`);

      setShowAddModal(false);
      setNewCategoryName("");
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to add category";
      toast.error(message);
    } finally {
      setLoadingAdd(false);
    }
  };

  return (
    <>
      <Header
        title={"Categories Item"}
        description={
          "You can now add your items that any user can order it from the Application and you can edit"
        }
        imgUrl={categoryImg}
      />

      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h5>Categories Table Details</h5>
            <p>You can check all details here</p>
          </div>
          <button
            className="btn btn-success"
            onClick={() => setShowAddModal(true)}
          >
            Add New Category
          </button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : categories.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-hover table-striped align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Creation Date</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {categories.map((cat, index) => (
                  <tr key={cat.id}>
                    <td>{index + 1}</td>
                    <td>{cat.name}</td>
                    <td>
                      {new Date(cat.creationDate).toLocaleDateString()}
                    </td>
                    <td>
                      <div className="d-flex justify-content-center gap-3">
                        <FaEdit
                          className="text-primary fs-5"
                          onClick={() => handleEdit(cat)}
                        />
                        <FaTrash
                          className="text-danger fs-5"
                          onClick={() => handleShowDelete(cat)}
                        />
                      </div>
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

      {/* DELETE MODAL */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Category</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          <DeleteConfirmation
            selectedName={selectedName}
            deleteItem="Category"
          />
          <div className="d-flex justify-content-end mt-4">
            <Button variant="danger" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </Modal.Body>
      </Modal>

      {/* ADD MODAL */}
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Category</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Control
            type="text"
            placeholder="Category Name"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
          />
        </Modal.Body>

        <Modal.Footer>
          <Button onClick={handleAdd}
           disabled={loadingAdd}
           className="custom-btn"
           >
           

            {loadingAdd ? "Saving..." : "Save"}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* UPDATE MODAL (نفس شكل ADD) */}
      <Modal
        show={showUpdateModal}
        onHide={() => setShowUpdateModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Update Category</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Control
            type="text"
            placeholder="Category Name"
            value={updatedCategoryName}
            onChange={(e) => setUpdatedCategoryName(e.target.value)}
          />
        </Modal.Body>

        <Modal.Footer>
          <Button
           onClick={handleUpdate}
           disabled={loadingUpdate}
           className="custom-btn"
           >
           

            {loadingUpdate ? "Saving..." : "Save"}
          </Button>
        </Modal.Footer>
      </Modal>
      
    </>
  );
}