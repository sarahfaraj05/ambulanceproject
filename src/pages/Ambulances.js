import ambulances from '../data/ambulances.json';
import DataTable from '../components/DataTable';
import StatCard from '../components/StatCard';

function Ambulances() {
  const count = (status) => ambulances.filter((a) => a.status === status).length;

  return (
    <>
      <div className="row g-3 mb-3">
        <StatCard label="Available" value={count('Available')} color="success" />
        <StatCard label="On Mission" value={count('On Mission')} color="danger" />
        <StatCard label="Under Maintenance" value={count('Under Maintenance')} color="warning" />
      </div>
      <DataTable data={ambulances}
        columns={['id', 'model', 'plate', 'driver', 'location', 'status']}
        filters={['status']} />
    </>
  );
}

export default Ambulances;