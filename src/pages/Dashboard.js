import users from '../data/users.json';
import ambulances from '../data/ambulances.json';
import requests from '../data/requests.json';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import EmergencyChart from '../components/EmergencyChart';

function Dashboard() {
  const count = (status) => ambulances.filter((a) => a.status === status).length;
  const latest = requests.slice(-5).reverse();

  return (
    <>
      <p className="lead">Welcome back, Admin.</p>
      <div className="row g-3">
        <StatCard label="Total Personnel" value={users.length} color="primary" />
        <StatCard label="Total Ambulances" value={ambulances.length} color="dark" />
        <StatCard label="Emergency Requests" value={requests.length} color="danger" />
        <StatCard label="Available" value={count('Available')} color="success" />
        <StatCard label="On Mission" value={count('On Mission')} color="danger" />
        <StatCard label="Maintenance" value={count('Under Maintenance')} color="warning" />
      </div>
      <EmergencyChart requests={requests} />
      <div className="card border-0 shadow-sm p-3 mt-4 table-responsive">
        <h2 className="h6">Recent requests</h2>
        <table className="table text-nowrap">
          <thead>
            <tr><th>ID</th><th>Location</th><th>Type</th><th>Priority</th><th>Status</th></tr>
          </thead>
          <tbody>
            {latest.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.location}</td>
                <td>{r.type}</td>
                <td><StatusBadge value={r.priority} /></td>
                <td><StatusBadge value={r.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Dashboard;