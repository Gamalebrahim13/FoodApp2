import React, { useEffect, useState } from "react";
import Header from "../../../Shared/components/Header/Header";
import userImg from "../../../../assets/imges/recipe.png";
import { Dropdown, Modal, Button } from "react-bootstrap";
import { getUsers, deleteUser } from "../../../../api/module/users";
import NoData from "../../../Shared/components/NoData/NoData";
import DeleteConfirmation from "../../../Shared/components/DeleteConfirmation/DeleteConfirmation";
import { toast } from "react-toastify";

export default function UsreList() {
  const [users, setusers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedName, setSelectedName] = useState(null);
  const [deleting, setDeleting] = useState(false);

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
      const res = await getUsers();
      setusers(res.data);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteUser(selectedId);

      setusers((prev) => prev.filter((user) => user.id !== selectedId));

      toast.success(`${selectedName} deleted successfully`);
      handleClose();
    } catch (error) {
      toast.error("Error deleting user");
      console.log(error);
    } finally {
      setDeleting(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <Header
        title={"Users List"}
        description={
          "You can now manage users, edit their data, or delete them بسهولة"
        }
        imgUrl={userImg}
      />

      <div className="container-fluid px-2 px-md-4">
        <div className="mb-3">
          <h5 className="fw-bold">Users Table</h5>
          <p className="text-muted mb-0">You can check all details</p>
        </div>

        {loading ? (
          <p className="text-center">Loading...</p>
        ) : users.length === 0 ? (
          <NoData />
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered text-center align-middle">
              <thead className="table-light">
                <tr>
                  <th className="text-nowrap">Name</th>
                  <th className="text-nowrap">Email</th>
                  <th className="text-nowrap d-none d-md-table-cell">
                    Country
                  </th>
                  <th className="text-nowrap d-none d-md-table-cell">
                    Phone
                  </th>
                  <th className="text-nowrap">Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="text-truncate" style={{ maxWidth: "120px" }}>
                      {user.userName}
                    </td>

                    <td className="text-truncate" style={{ maxWidth: "150px" }}>
                      {user.email}
                    </td>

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
                            <i className="fa fa-eye me-2"></i> View
                          </Dropdown.Item>

                          <Dropdown.Item>
                            <i className="fa fa-edit me-2"></i> Edit
                          </Dropdown.Item>

                          <Dropdown.Item
                            className="text-danger"
                            onClick={() => handleShowDelete(user)}
                          >
                            <i className="fa fa-trash me-2"></i> Delete
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* DELETE MODAL */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton></Modal.Header>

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