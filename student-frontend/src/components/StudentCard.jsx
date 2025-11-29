import React from "react";

export default function StudentCard({ student, onEdit, onDelete }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{student.name}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{student.course}</h6>

        <p className="card-text mb-1">
          <strong>Age:</strong> {student.age}
        </p>
        <p className="card-text mb-3">
          <strong>Email:</strong> {student.email}
        </p>

        <div className="mt-auto d-flex gap-2">
          <button
            className="btn btn-sm btn-outline-primary flex-grow-1"
            onClick={onEdit}
          >
            Edit
          </button>
          <button
            className="btn btn-sm btn-outline-danger flex-grow-1"
            onClick={onDelete}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
