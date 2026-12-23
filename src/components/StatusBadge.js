const colors = {
  'Available': 'success',
  'On Mission': 'danger',
  'Under Maintenance': 'warning text-dark',
  'Pending': 'warning text-dark',
  'In Progress': 'primary',
  'Completed': 'success',
  'Cancelled': 'secondary',
  'Critical': 'danger',
  'High': 'warning text-dark',
  'Medium': 'info text-dark',
  'Low': 'secondary',
};

function StatusBadge({ value }) {
  return <span className={`badge bg-${colors[value] || 'secondary'}`}>{value}</span>;
}

export default StatusBadge;