import { useState } from 'react';
import SearchBar from './SearchBar';
import Pagination from './Pagination';
import StatusBadge from './StatusBadge';
import DetailsModal from './DetailsModal';
import EditModal from './EditModal';
import DeleteModal from './DeleteModal';

const perPage = 8;

function DataTable({ data, columns, filters }) {
  const [rows, setRows] = useState(data);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState({});
  const [page, setPage] = useState(1);
  const [viewing, setViewing] = useState(null);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const options = Object.fromEntries(
    filters.map((key) => [key, [...new Set(data.map((row) => row[key]))]])
  );
  const filtered = rows.filter((row) =>
    Object.values(row).join(' ').toLowerCase().includes(query.toLowerCase()) &&
    filters.every((key) => !selected[key] || row[key] === selected[key])
  );
  const total = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, total);
  const visible = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  const saveRow = (updated) => {
    setRows(rows.map((row) => (row.id === updated.id ? updated : row)));
    setEditing(null);
  };

  const deleteRow = () => {
    setRows(rows.filter((row) => row.id !== deleting.id));
    setDeleting(null);
  };

  return (
    <div className="card border-0 shadow-sm p-3">
      <div className="row g-2 mb-3">
        <div className="col-md">
          <SearchBar value={query} onChange={(v) => { setQuery(v); setPage(1); }} />
        </div>
        {filters.map((key) => (
          <div className="col-md-3" key={key}>
            <select className="form-select" value={selected[key] || ''}
              onChange={(e) => { setSelected({ ...selected, [key]: e.target.value }); setPage(1); }}>
              <option value="">All ({key})</option>
              {options[key].map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        ))}
      </div>
      <div className="table-responsive">
        <table className="table table-hover align-middle text-nowrap">
          <thead>
            <tr>
              {columns.map((c) => <th key={c} className="text-capitalize">{c}</th>)}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.id}>
                {columns.map((c) => (
                  <td key={c}>
                    {c === 'status' || c === 'priority' ? <StatusBadge value={row[c]} /> : row[c]}
                  </td>
                ))}
                <td>
                  <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => setViewing(row)}>View</button>
                  <button className="btn btn-sm btn-outline-primary me-1" onClick={() => setEditing(row)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleting(row)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filtered.length === 0 && <p className="text-muted text-center">No results found.</p>}
      <Pagination page={currentPage} total={total} onChange={setPage} />

      <DetailsModal record={viewing} onClose={() => setViewing(null)} />
      {editing && <EditModal record={editing} options={options} onSave={saveRow} onClose={() => setEditing(null)} />}
      {deleting && <DeleteModal record={deleting} onConfirm={deleteRow} onClose={() => setDeleting(null)} />}
    </div>
  );
}

export default DataTable;