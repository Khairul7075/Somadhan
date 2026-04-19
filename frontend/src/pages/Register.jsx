import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    axios.post("http://127.0.0.1:8000/api/auth/register/", form)
      .then(() => {
        setSuccess('Registration successful. Please login.');
        setTimeout(() => navigate('/login'), 1000);
      })
      .catch(err => {
        console.error(err);
        setError('Registration failed.');
      });
  };

  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6">
          <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
            <h3 className="mb-3 text-center">Register</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <div className="mb-3">
              <input
                className="form-control"
                placeholder="Username"
                value={form.username}
                onChange={e => setForm({ ...form, username: e.target.value })}
              />
            </div>

            <div className="mb-3">
              <input
                className="form-control"
                placeholder="Email (optional)"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
            </div>

            <button className="btn btn-primary w-100" type="submit">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}
