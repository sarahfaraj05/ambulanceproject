import { useState } from 'react';

function EditModal({ record, options, onSave, onClose }) {
  const [form, setForm] = useState(record);

  return (
    <>
      <div className="modal d-block">
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit {record.id}</h5>
              <button className="btn-close" onClick={onClose} />
            </div>
            <div className="modal-body">
              {Object.keys(form).filter((key) => key !== 'id').map((key) => (
                <div className="mb-2" key={key}>
                  <label className="form-label text-capitalize">{key}</label>
                  {options[key] ? (
                    <select className="form-select" value={form[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}>
                      {options[key].map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input className="form-control" value={form[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
                  )}
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={() => onSave(form)}>Save</button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" />
    </>
  );
}

export default EditModal;