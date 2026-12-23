function Login({ onLogin }) {
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-body-tertiary">
      <div className="card shadow-sm p-4 text-center">
        <h3>🚑 RescueFlow</h3>
        <p className="text-muted">You are logged out.</p>
        <button className="btn btn-danger" onClick={onLogin}>Login as Admin</button>
      </div>
    </div>
  );
}

export default Login;