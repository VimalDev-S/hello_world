function App() {
  const name = "Vimal";

  return (
    <div className="bg-light d-flex align-items-center justify-content-center vh-100">
      <div className="card text-center shadow" style={{ width: "32rem" }}>
        {/* Heading */}
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">hello</h4>
        </div>

        {/* Two Images Side by Side */}
        <div className="row g-0">
          <div className="col-6">
            <img
              src="https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=600&q=60"
              className="img-fluid rounded-start"
              alt="Welcome 1"
            />
          </div>
          <div className="col-6">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=60"
              className="img-fluid rounded-end"
              alt="Welcome 2"
            />
          </div>
        </div>

        {/* Card Body */}
        <div className="card-body">
          <h5 className="card-title"></h5>
          <p className="card-text text-muted">
            Welcome to React Learning,{name}
          </p>
          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            <a href="#" className="btn btn-primary btn-sm px-4">Get Started</a>
            <a href="#" className="btn btn-outline-secondary btn-sm px-4">Learn More</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
