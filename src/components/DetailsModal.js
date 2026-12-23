function DetailsModal({ record, onClose }) {
  if (!record) return null;

  return (
    <>
      <div className="modal d-block">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{record.id}</h5>
              <button className="btn-close" onClick={onClose} />
            </div>
            <div className="modal-body">
              <p><strong>Location:</strong> {record.location}</p>
              <p><strong>Type:</strong> {record.type}</p>
              <p><strong>Priority:</strong> {record.priority}</p>
              <p className="mb-0"><strong>Status:</strong> {record.status}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" />
    </>
  );
}

export default DetailsModal;