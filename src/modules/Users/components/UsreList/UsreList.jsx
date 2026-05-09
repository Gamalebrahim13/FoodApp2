import React, { useEffect, useState } from "react";
import Header from "../../../Shared/components/Header/Header";
import userImg from "../../../../assets/imges/recipe.png";
import { Dropdown, Modal, Button } from "react-bootstrap";
import { getUsers, deleteUser } from "../../../../api/module/users";
import NoData from "../../../Shared/components/NoData/NoData";
import DeleteConfirmation from "../../../Shared/components/DeleteConfirmation/DeleteConfirmation";
import { toast } from "react-toastify";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedName, setSelectedName] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // SEARCH
  const [searchInput, setSearchInput] = useState("");

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const usersPerPage = 5;

  const handleShowDelete = (user) => {
    setSelectedId(user.id);
    setSelectedName(user.userName);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedId(null);
    setSelectedName(null);
  };

  const fetchUsers = async () => {
    setLoading(true);

    try {
      const res = await getUsers(
        usersPerPage,
        currentPage,
        searchInput
      );

      console.log(res);

      // HANDLE API RESPONSE
      setUsers(res.data || []);

      setTotalPages(res.totalNumberOfPages || 1);
    } catch (error) {
      console.log("Error:", error);

      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);

      await deleteUser(selectedId);

      toast.success(
        `${selectedName} deleted successfully`
      );

      fetchUsers();

      handleClose();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Error deleting user"
      );

      console.log(error);
    } finally {
      setDeleting(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [currentPage, searchInput]);

  return (
    <>
      <Header
        title={"Users List"}
        description={
          "You can now manage users, edit their data, or delete them"
        }
        imgUrl={userImg}
      />

      <div className="container-fluid px-2 px-md-4">
        {/* PAGE HEADER */}
        <div className="mb-3">
          <h5 className="fw-bold">Users Table</h5>

          <p className="text-muted mb-0">
            You can check all details
          </p>
        </div>

        {/* SEARCH */}
        <div className="row mb-3">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Search by username..."
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success"></div>
          </div>
        ) : users.length === 0 ? (
          <NoData />
        ) : (
          <>
            {/* TABLE */}
            <div className="table-responsive">
              <table className="table table-bordered table-hover text-center align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>

                    <th>Email</th>

                    <th className="d-none d-md-table-cell">
                      Country
                    </th>

                    <th className="d-none d-md-table-cell">
                      Phone
                    </th>

                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.userName}</td>

                      <td>{user.email}</td>

                      <td className="d-none d-md-table-cell">
                        {user.country || "—"}
                      </td>

                      <td className="d-none d-md-table-cell">
                        {user.phoneNumber || "—"}
                      </td>

                      <td>
                        <Dropdown align="end">
                          <Dropdown.Toggle
                            variant="light"
                            className="border-0 shadow-none"
                          >
                            <i className="fa fa-ellipsis-v"></i>
                          </Dropdown.Toggle>

                          <Dropdown.Menu>
                            <Dropdown.Item>
                              <i className="fa fa-eye me-2"></i>
                              View
                            </Dropdown.Item>

                            <Dropdown.Item>
                              <i className="fa fa-edit me-2"></i>
                              Edit
                            </Dropdown.Item>

                            <Dropdown.Item
                              className="text-danger"
                              onClick={() =>
                                handleShowDelete(user)
                              }
                            >
                              <i className="fa fa-trash me-2"></i>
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

          {/* PAGINATION */}
<div className="d-flex justify-content-end align-items-center mt-4">
  <nav>
    <ul className="pagination mb-0">

      {/* PREVIOUS */}
      <li
        className={`page-item ${
          currentPage === 1 ? "disabled" : ""
        }`}
      >
        <button
          className="page-link"
          onClick={() =>
            setCurrentPage((prev) => prev - 1)
          }
        >
          Previous
        </button>
      </li>

      {/* PAGE NUMBERS */}
      {[...Array(totalPages)]
        .slice(
          Math.max(currentPage - 2, 0),
          Math.min(currentPage + 1, totalPages)
        )
        .map((_, index) => {
          const pageNumber =
            Math.max(currentPage - 1, 1) + index;

          return (
            <li
              key={pageNumber}
              className={`page-item ${
                currentPage === pageNumber
                  ? "active"
                  : ""
              }`}
            >
              <button
                className="page-link"
                onClick={() =>
                  setCurrentPage(pageNumber)
                }
              >
                {pageNumber}
              </button>
            </li>
          );
        })}

      {/* NEXT */}
      <li
        className={`page-item ${
          currentPage === totalPages
            ? "disabled"
            : ""
        }`}
      >
        <button
          className="page-link"
          onClick={() =>
            setCurrentPage((prev) => prev + 1)
          }
        >
          Next
        </button>
      </li>
    </ul>
  </nav>
</div>
          </>
        )}
      </div>

      {/* DELETE MODAL */}
      <Modal
        show={showModal}
        onHide={!deleting ? handleClose : undefined}
        centered
      >
        <Modal.Header closeButton />

        <Modal.Body className="text-center">
          <DeleteConfirmation
            selectedName={selectedName}
            deleteItem="User"
          />

          <div className="d-flex justify-content-end mt-4">
            <Button
              variant="danger"
              onClick={handleDelete}
              disabled={deleting}
            >
              <i className="fa fa-trash me-2"></i>

              {deleting ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}