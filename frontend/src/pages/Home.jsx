import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container text-center mt-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <h1 className="display-5 fw-bold mb-3">Welcome to Somadhan</h1>
          <p className="lead mb-4">
            Find trusted plumbers, electricians, masons, and more in your area.
          </p>
          <Link to="/providers" className="btn btn-primary btn-lg w-100 w-md-auto">
            Browse Providers
          </Link>
        </div>
      </div>
    </div>
  );
}
