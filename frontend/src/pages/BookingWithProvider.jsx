import { useState, useEffect } from "react";
import axios from "axios";
import PaymentButton from "../components/PaymentButton/PaymentButton";

export default function BookingWithProvider() {
  const [form, setForm] = useState({
    customer_name: "",
    customer_phone: "",
    service: null,
    provider: null,
    description: "",
    scheduled_at: "",
    amount: "",
  });
  const [categories, setCategories] = useState([]);
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [bookingId, setBookingId] = useState(null);
  const [error, setError] = useState("");

  // Load categories on mount
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/categories/")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Load providers when category changes
  useEffect(() => {
    if (form.service) {
      const selectedCategory = categories.find((c) => c.id === form.service);
      if (selectedCategory && selectedCategory.providers) {
        setProviders(selectedCategory.providers);
        setForm((prev) => ({ ...prev, provider: null })); // reset provider
      }
    } else {
      setProviders([]);
    }
  }, [form.service, categories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    // Validation
    if (
      !form.customer_name.trim() ||
      !form.customer_phone.trim() ||
      !form.service ||
      !form.amount ||
      Number(form.amount) <= 0
    ) {
      setError("Please provide name, phone, service category, and amount.");
      return;
    }

    setLoading(true);
    axios
      .post("/api/bookings/", form)
      .then((res) => {
        const created = res.data;
        setBookingId(created.id);
        setSuccess(
          `Booking submitted successfully! Provider: ${
            form.provider
              ? providers.find((p) => p.id === form.provider)?.name ||
                "TBD"
              : "To be assigned"
          }`
        );
        setForm({
          customer_name: "",
          customer_phone: "",
          service: null,
          provider: null,
          description: "",
          scheduled_at: "",
          amount: "",
        });
      })
      .catch((err) => {
        console.error(err);
        setError(
          err?.response?.data?.detail ||
            "Failed to submit booking. Try again."
        );
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <form onSubmit={handleSubmit} className="card shadow-sm p-4">
            <h2 className="card-title mb-3 text-center">Book a Professional</h2>

            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}
            {success && (
              <div className="alert alert-success" role="alert">
                {success}
                <div className="mt-3">
                  <PaymentButton
                    bookingId={bookingId}
                    onSuccess={() => {
                      setBookingId(null);
                      setSuccess("Payment completed");
                    }}
                  />
                </div>
              </div>
            )}

            {/* Customer Name */}
            <div className="mb-3">
              <label className="form-label">Your Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Full Name"
                value={form.customer_name}
                onChange={(e) =>
                  setForm({ ...form, customer_name: e.target.value })
                }
              />
            </div>

            {/* Customer Phone */}
            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-control"
                placeholder="Your Phone"
                value={form.customer_phone}
                onChange={(e) =>
                  setForm({ ...form, customer_phone: e.target.value })
                }
              />
            </div>

            {/* Service Category */}
            <div className="mb-3">
              <label className="form-label">Service Category</label>
              <select
                className="form-select"
                value={form.service ?? ""}
                onChange={(e) => {
                  const v = parseInt(e.target.value, 10);
                  setForm({
                    ...form,
                    service: Number.isNaN(v) ? null : v,
                  });
                }}
              >
                <option value="">Select a Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Provider Selection (show if category selected and providers available) */}
            {form.service && providers.length > 0 && (
              <div className="mb-3">
                <label className="form-label">
                  Select a Professional (Optional)
                </label>
                <select
                  className="form-select"
                  value={form.provider ?? ""}
                  onChange={(e) => {
                    const v = parseInt(e.target.value, 10);
                    setForm({
                      ...form,
                      provider: Number.isNaN(v) ? null : v,
                    });
                  }}
                >
                  <option value="">Let us assign a professional</option>
                  {providers.map((provider) => (
                    <option key={provider.id} value={provider.id}>
                      {provider.name} - {provider.location}{" "}
                      {provider.verified ? "✅" : ""}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* No Providers Message */}
            {form.service && providers.length === 0 && (
              <div className="alert alert-info">
                No professionals available in this category. We'll assign one
                soon.
              </div>
            )}

            {/* Work Description */}
            <div className="mb-3">
              <label className="form-label">Work Description (Optional)</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Describe the work you need done (e.g., 'Fix kitchen sink', 'Paint bedroom wall')"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </div>

            {/* Preferred Date & Time */}
            <div className="mb-3">
              <label className="form-label">Preferred date & time</label>
              <input
                type="datetime-local"
                className="form-control"
                value={form.scheduled_at || ""}
                onChange={(e) =>
                  setForm({ ...form, scheduled_at: e.target.value })
                }
              />
            </div>

            {/* Amount */}
            <div className="mb-3">
              <label className="form-label">Estimated Amount (INR)</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                placeholder="e.g., 500.00"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Booking"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
