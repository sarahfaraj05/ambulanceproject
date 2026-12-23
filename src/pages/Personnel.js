import users from '../data/users.json';
import DataTable from '../components/DataTable';

function Personnel() {
  return (
    <DataTable data={users}
      columns={['id', 'name', 'email', 'phone', 'role', 'status']}
      filters={['role', 'status']} />
  );
}

export default Personnel;