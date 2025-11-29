import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    age: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/${id}`);
        setForm({
          name: res.data.name,
          email: res.data.email,
          course: res.data.course,
          age: res.data.age,
        });
      } catch (err) {
        console.error("Load failed", err);
        alert("Failed to load student");
        navigate("/");
      }
    };
    load();
  }, [id, navigate]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.put(`/${id}`, { ...form, age: Number(form.age) });
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || "Update failed");
    }
  };

  return (
    <div
      className="card "
      style={{
        maxWidth: 700,
        position: "relative",
        left: "300px",
        top: "50px",
      }}
    >
      <div className="card-body" style={{}}>
        <h4 className="card-title mb-3">Edit Student</h4>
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
              Update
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
