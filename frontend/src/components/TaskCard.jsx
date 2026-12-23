
import React from "react";

export default function TaskCard({ task, onEdit, onToggle, onDelete, busy }) {
  const date = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString()
    : "No due date";

  return (
    <article className={`task-card ${task.isCompleted ? "completed" : ""}`}>
      <div className="task-top">
        <label className="check-wrap">
          <input
            type="checkbox"
            checked={task.isCompleted}
            onChange={() => onToggle(task)}
            disabled={busy}
          />
          <span className="checkmark" />
          <span className="sr-only">
            Mark {task.title} as {task.isCompleted ? "incomplete" : "complete"}
          </span>
        </label>

        <span className={`status ${task.isCompleted ? "status-done" : "status-open"}`}>
          {task.isCompleted ? "Completed" : "In progress"}
        </span>
      </div>

      <h3>{task.title}</h3>
      <p className="task-description">
        {task.description || "No description provided."}
      </p>

      <div className="task-footer">
        <span className="due-date">◷ {date}</span>

        <div className="task-actions">
          <button
            className="text-button"
            onClick={() => onEdit(task)}
            disabled={busy}
          >
            Edit
          </button>

          <button
            className="text-button delete-button"
            onClick={() => onDelete(task)}
            disabled={busy}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
