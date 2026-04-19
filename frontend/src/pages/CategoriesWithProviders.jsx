import { useEffect, useState } from "react";
import axios from "axios";

export default function CategoriesWithProviders() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios.get("http://127.0.0.1:8000/api/categories/")
      .then(res => {
        setCategories(res.data);
        setError(null);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to load categories. Check if backend is running.");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container mt-4"><p>Loading categories...</p></div>;
  
  if (error) return <div className="container mt-4"><p className="text-danger">{error}</p></div>;

  return (
    <div className="container my-4">
      <h2 className="h4 fw-bold mb-4 text-center">Service Categories</h2>
      
      {categories.length === 0 ? (
        <p className="text-muted text-center">No categories found.</p>
      ) : (
        categories.map(cat => (
          <div key={cat.id} className="mb-5">
            <h3 className="h5 fw-bold mb-3">{cat.name}</h3>
            <div className="row">
              {cat.providers && cat.providers.length > 0 ? (
                cat.providers.map(provider => (
                  <div key={provider.id} className="col-12 col-sm-6 col-md-4 mb-3">
                    <div className="card shadow-sm h-100">
                      <div className="card-body">
                        <h5 className="card-title">{provider.name}</h5>
                        <p className="card-text">{provider.location}</p>
                        <p className="card-text">{provider.phone}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted">No providers available in this category.</p>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}