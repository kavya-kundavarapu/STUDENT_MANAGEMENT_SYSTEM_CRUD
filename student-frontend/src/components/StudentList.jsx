import React, { useEffect, useState } from "react";
import api from "../services/api";
import StudentCard from "./StudentCard";
import { useNavigate } from "react-router-dom";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("all");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const loadStudents = async () => {
    setLoading(true);
    try {
      const res = await api.get("/", { params: { search, course } });
      setStudents(res.data);
    } catch (err) {
      console.error("Load failed", err);
      alert("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, [search, course]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      await api.delete(`/${id}`);
      setStudents((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      console.error("Delete failed", err);
      alert("Delete failed");
    }
  };

  // compute course options from current students (keeps UI simple)
  const courseOptions = [
    "all",
    ...Array.from(new Set(students.map((s) => s.course))),
  ];

  const filtered = students // backend already filters, but keep local fallback
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
    .filter((s) => (course === "all" ? true : s.course === course));

  return (
    <div>
      <div className="d-flex mb-3 gap-2">
        <input
          className="form-control"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="form-select"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={{ maxWidth: 140 }}
        >
          {courseOptions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-5">Loading...</div>
      ) : (
        <div className="row g-3">
          {filtered.length === 0 && (
            <div className="col-12">No students found.</div>
          )}
          {filtered.map((s) => (
            <div key={s._id} className="col-12 col-sm-6 col-md-4">
              <StudentCard
                student={s}
                onEdit={() => navigate(`/edit/${s._id}`)}
                onDelete={() => handleDelete(s._id)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
