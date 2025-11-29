import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AddStudent() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    age: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.course || !form.age) {
      setError("All fields are required");
      return;
    }
    try {
      await api.post("/", { ...form, age: Number(form.age) });
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || "Add failed");
    }
  };

  return (
    <div className="card mx-auto" style={{ maxWidth: 700 }}>
      <div className="card-body">
        <h4 className="card-title mb-3">Add Student</h4>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="row g-2">
            <div className="col-md-6">
              <label className="form-label">Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="form-control"
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Age</label>
              <input
                name="age"
                value={form.age}
                onChange={handleChange}
                type="number"
                className="form-control"
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Course</label>
              <input
                name="course"
                value={form.course}
                onChange={handleChange}
                className="form-control"
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                className="form-control"
              />
            </div>
          </div>

          <div className="mt-3 d-flex gap-2">
            <button className="btn btn-primary" type="submit">
              Add
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
