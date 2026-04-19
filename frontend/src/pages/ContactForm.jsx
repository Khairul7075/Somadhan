import { useState, useEffect } from "react";
import axios from "axios";

export default function ContactForm() {
  const [form, setForm] = useState({ customer_name: "", customer_phone: "", service: null });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/categories/")
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    // simple validation
    if (!form.customer_name.trim() || !form.customer_phone.trim() || !form.service) {
      setError("Please provide name, phone and select a service category.");
      return;
    }

    setLoading(true);
    axios.post("http://127.0.0.1:8000/api/bookings/", form)
      .then(() => {
        setSuccess("Booking submitted successfully.");
        setForm({ customer_name: "", customer_phone: "", service: null });
      })
      .catch(err => {
        console.error(err);
        setError(err?.response?.data?.detail || "Failed to submit booking. Try again.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <form onSubmit={handleSubmit} className="card shadow-sm p-4">
            <h2 className="card-title mb-3 text-center">Book a Service</h2>

            {error && <div className="alert alert-danger" role="alert">{error}</div>}
            {success && <div className="alert alert-success" role="alert">{success}</div>}

            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Your Name"
                value={form.customer_name}
                onChange={e => setForm({ ...form, customer_name: e.target.value })}
              />
            </div>

            <div className="mb-3">
              <input
                type="tel"
                className="form-control"
                placeholder="Phone Number"
                value={form.customer_phone}
                onChange={e => setForm({ ...form, customer_phone: e.target.value })}
              />
            </div>

            <div className="mb-3">
              <select
                className="form-select"
                value={form.service ?? ""}
                onChange={e => {
                  const v = parseInt(e.target.value, 10);
                  setForm({ ...form, service: Number.isNaN(v) ? null : v });
                }}
              >
                <option value="">Select Service Category</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
