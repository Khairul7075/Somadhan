import { useEffect, useState } from "react";
import axios from "axios";
import ProviderCard from "../components/ProviderCard/ProviderCard";

export default function Providers() {
  const [providers, setProviders] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/providers/")
      .then(res => setProviders(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container my-4">
      <h2 className="h4 fw-bold mb-4 text-center">Available Providers</h2>
      <div className="row">
        {providers.map(p => (
          <div key={p.id} className="col-12 col-sm-6 col-md-4 mb-3 d-flex">
            <ProviderCard provider={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
