import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function ProviderDetail() {
  const { id } = useParams();
  const [provider, setProvider] = useState(null);

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/providers/${id}/`)
      .then(res => setProvider(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!provider) return <p>Loading...</p>;

  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm p-4 h-100">
            <h2 className="card-title h4 fw-bold mb-3 text-center">{provider.name}</h2>
            <p className="card-text"><strong>Category:</strong> {provider.category?.name}</p>
            <p className="card-text"><strong>Location:</strong> {provider.location}</p>
            <p className="card-text"><strong>Skills:</strong> {provider.skills}</p>
            <p className="card-text"><strong>Phone:</strong> {provider.phone}</p>
            <p className="card-text">
              {provider.verified ? (
                <span className="text-success fw-semibold">Verified ✅</span>
              ) : (
                <span className="text-danger fw-semibold">Not Verified ❌</span>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
