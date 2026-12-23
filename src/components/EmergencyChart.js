const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function EmergencyChart({ requests }) {
  return (
    <div className="card border-0 shadow-sm p-3 mt-4">
      <h2 className="h6">Requests this week</h2>
      {days.map((day) => {
        const count = requests.filter((r) => r.day === day).length;
        const width = (count / requests.length) * 100;

        return (
          <div className="d-flex align-items-center gap-2 mb-2" key={day}>
            <span style={{ width: 40 }}>{day}</span>
            <div className="progress flex-grow-1">
              <div className="progress-bar bg-danger" style={{ width: `${width}%` }} />
            </div>
            <span>{count}</span>
          </div>
        );
      })}
    </div>
  );
}

export default EmergencyChart;