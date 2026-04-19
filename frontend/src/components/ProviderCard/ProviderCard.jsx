import { Link } from "react-router-dom";

export default function ProviderCard({ provider }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <h3 className="card-title h5 fw-semibold">{provider.name}</h3>
        <p className="card-text mb-1">
          <strong>Category:</strong> {provider.category?.name}
        </p>
        <p className="card-text mb-1">
          <strong>Location:</strong> {provider.location}
        </p>

        {/* Pushes button to bottom on larger cards */}
        <div className="mt-auto">
          <Link
            to={`/providers/${provider.id}`}
            className="btn btn-primary btn-sm w-100"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
