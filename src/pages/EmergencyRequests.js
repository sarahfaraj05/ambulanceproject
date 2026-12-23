import requests from '../data/requests.json';
import DataTable from '../components/DataTable';

function EmergencyRequests() {
  return (
    <DataTable data={requests}
      columns={['id', 'date', 'location', 'type', 'ambulance', 'priority', 'status']}
      filters={['priority', 'status']} />
  );
}

export default EmergencyRequests;