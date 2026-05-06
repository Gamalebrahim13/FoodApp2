
import categoryImg from "../../../../assets/imges/images/no-data.png";

export default function DeleteConfirmation({ selectedName, deleteItem }) {
  return (
    <div className="text-center">
      <img
        src={categoryImg}
        alt="delete confirmation"
        style={{ width: "120px", marginBottom: "15px" }}
      />

      <h5 className="mb-2">Delete this {deleteItem}?</h5>

      <p className="text-muted mb-0">
        Are you sure you want to delete <strong>{selectedName}</strong>?
        <br />
        If you are sure, just click on delete.
      </p>
    </div>
  );
}