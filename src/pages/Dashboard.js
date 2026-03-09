import Navbar from "../components/Navbar";
import Timer from "../components/Timer";

function Dashboard() {
  return (
    <div>

      <Navbar />

      <div className="container mt-4">

        <div className="row">

          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5>Total Tasks</h5>
                <h2>5</h2>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5>Study Hours</h5>
                <h2>3 hrs</h2>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5>Productivity</h5>
                <h2>80%</h2>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-4">
          <Timer />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;