import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    axios.post("http://127.0.0.1:8000/api/token/", form)
      .then(res => {
        localStorage.setItem('access_token', res.data.access);
        localStorage.setItem('refresh_token', res.data.refresh);
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.access}`;
        // Dispatch event to update Navbar instantly
        window.dispatchEvent(new Event('storage'));
        navigate('/');
      })
      .catch(err => {
        console.error(err);
        setError('Login failed. Check credentials.');
      });
  };

  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6">
          <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
            <h3 className="mb-3 text-center">Login</h3>
            {error && <div className="alert alert-danger">{error}</div>}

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
                type="password"
                className="form-control"
                placeholder="Password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
            </div>

            <button className="btn btn-primary w-100" type="submit">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}
