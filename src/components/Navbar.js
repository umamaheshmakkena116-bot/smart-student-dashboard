import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">

        <h3 className="text-white">Smart Student</h3>

        <div>
          <Link className="btn btn-light m-1" to="/">Home</Link>
          <Link className="btn btn-light m-1" to="/dashboard">Dashboard</Link>
          <Link className="btn btn-light m-1" to="/tasks">Tasks</Link>
          <Link className="btn btn-light m-1" to="/analytics">Analytics</Link>
          <Link className="btn btn-light m-1" to="/profile">Profile</Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;