function StatCard({ label, value, color }) {
  return (
    <div className="col-12 col-md-4">
      <div className={`card shadow-sm border-0 border-start border-4 border-${color}`}>
        <div className="card-body">
          <p className="text-muted mb-1">{label}</p>
          <h2 className="mb-0">{value}</h2>
        </div>
      </div>
    </div>
  );
}

export default StatCard;