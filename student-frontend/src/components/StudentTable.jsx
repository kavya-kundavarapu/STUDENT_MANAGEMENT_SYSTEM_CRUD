import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function StudentTable() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Students
  const getStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/students");
      setStudents(res.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to load students");
      setLoading(false);
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  // Delete Student
  const deleteStudent = async (id) => {
    if (!confirm("Are you sure you want to delete?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`);
      alert("Student Deleted Successfully!");
      getStudents(); // refresh table
    } catch (err) {
      alert("Error deleting student");
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Student Management System</h2>
        <Link to="/add" className="btn btn-primary">
          ➕ Add Student
        </Link>
      </div>

      {loading && <p className="text-center fs-5">Loading...</p>}
      {error && <p className="text-danger text-center">{error}</p>}

      <div className="table-responsive shadow-lg rounded">
        <table className="table table-striped table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Age</th>
              <th>Created At</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center text-muted py-3">
                  No students found
                </td>
              </tr>
            ) : (
              students.map((s, index) => (
                <tr key={s._id}>
                  <td>{index + 1}</td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.course}</td>
                  <td>{s.age}</td>
                  <td>{new Date(s.createdAt).toLocaleDateString()}</td>

                  <td className="text-center">
                    <Link
                      to={`/edit/${s._id}`}
                      className="btn btn-warning btn-sm me-2"
                    >
                      ✏ Edit
                    </Link>

                    <button
                      onClick={() => deleteStudent(s._id)}
                      className="btn btn-danger btn-sm"
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
