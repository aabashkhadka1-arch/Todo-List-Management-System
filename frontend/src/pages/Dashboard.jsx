
import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../services/api.js";
import TaskCard from "../components/TaskCard.jsx";
import Notice from "../components/Notice.jsx";

const emptyForm = {
  title: "",
  description: "",
  dueDate: ""
};

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);

  async function loadTasks() {
    setLoading(true);

    try {
      const data = await apiRequest("/tasks");
      setTasks(data.tasks || []);
    } catch (err) {
      setNotice(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  const visibleTasks = useMemo(() => {
    return tasks.filter((task) =>
      filter === "all" ||
      (filter === "completed"
        ? task.isCompleted
        : !task.isCompleted)
    );
  }, [tasks, filter]);

  function updateField(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }

  function startEdit(task) {
    setEditing(task._id);

    setForm({
      title: task.title,
      description: task.description || "",
      dueDate: task.dueDate
        ? task.dueDate.slice(0, 10)
        : ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function resetForm() {
    setEditing(null);
    setForm(emptyForm);
  }

  async function saveTask(event) {
    event.preventDefault();

    setSaving(true);
    setNotice("");

    const payload = {
      ...form,
      dueDate: form.dueDate || null
    };

    try {
      if (editing) {
        const data = await apiRequest(`/tasks/${editing}`, {
          method: "PUT",
          body: JSON.stringify(payload)
        });

        setTasks((current) =>
          current.map((task) =>
            task._id === editing ? data.task : task
          )
        );

        setNotice("Task updated successfully.");
      } else {
        const data = await apiRequest("/tasks", {
          method: "POST",
          body: JSON.stringify(payload)
        });

        setTasks((current) => [
          data.task,
          ...current
        ]);

        setNotice("Task created successfully.");
      }

      resetForm();
    } catch (err) {
      setNotice(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function toggleTask(task) {
    setBusyId(task._id);

    try {
      const data = await apiRequest(
        `/tasks/${task._id}/complete`,
        {
          method: "PATCH",
          body: JSON.stringify({
            isCompleted: !task.isCompleted
          })
        }
      );

      setTasks((current) =>
        current.map((item) =>
          item._id === task._id ? data.task : item
        )
      );
    } catch (err) {
      setNotice(err.message);
    } finally {
      setBusyId(null);
    }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) {
      return;
    }

    setBusyId(task._id);

    try {
      await apiRequest(`/tasks/${task._id}`, {
        method: "DELETE"
      });

      setTasks((current) =>
        current.filter((item) => item._id !== task._id)
      );

      setNotice("Task deleted successfully.");
    } catch (err) {
      setNotice(err.message);
    } finally {
      setBusyId(null);
    }
  }

  const completed = tasks.filter(
    (task) => task.isCompleted
  ).length;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">✓</span>
          TaskFlow
        </div>

        <div className="user-area">
          <span className="user-greeting">
            Hello, {user?.name}
          </span>

          <button
            className="outline-button"
            onClick={logout}
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="dashboard">
        <div className="welcome-row">
          <div>
            <p className="eyebrow">
              YOUR PERSONAL WORKSPACE
            </p>

            <h1>My tasks</h1>

            <p className="muted">
              Keep your priorities clear and your progress moving.
            </p>
          </div>

          <div className="progress-card">
            <span className="progress-number">
              {completed}
              <small> / {tasks.length}</small>
            </span>

            <span className="muted">
              Tasks completed
            </span>
          </div>
        </div>

        <Notice
          message={notice}
          onClose={() => setNotice("")}
        />

        <section className="create-panel">
          <div className="section-heading">
            <div>
              <h2>
                {editing ? "Edit task" : "Add a new task"}
              </h2>

              <p className="muted">
                Write down what you want to get done.
              </p>
            </div>
          </div>

          <form
            className="task-form"
            onSubmit={saveTask}
          >
            <label className="field-wide">
              Task title

              <input
                name="title"
                value={form.title}
                onChange={updateField}
                required
                maxLength="120"
                placeholder="e.g. Complete assignment"
              />
            </label>

            <label className="field-wide">
              Description

              <textarea
                name="description"
                value={form.description}
                onChange={updateField}
                maxLength="1000"
                rows="2"
                placeholder="Add a few details (optional)"
              />
            </label>

            <label>
              Due date

              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={updateField}
              />
            </label>

            <div className="form-actions">
              <button
                className="primary-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editing
                    ? "Save changes"
                    : "+ Add task"}
              </button>

              {editing && (
                <button
                  type="button"
                  className="outline-button"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="tasks-section">
          <div className="tasks-heading">
            <div>
              <h2>Your task list</h2>

              <p className="muted">
                {tasks.length}{" "}
                {tasks.length === 1 ? "task" : "tasks"} in total
              </p>
            </div>

            <div
              className="filter-tabs"
              aria-label="Filter tasks"
            >
              <button
                className={filter === "all" ? "active" : ""}
                onClick={() => setFilter("all")}
              >
                All
              </button>

              <button
                className={filter === "active" ? "active" : ""}
                onClick={() => setFilter("active")}
              >
                Active
              </button>

              <button
                className={filter === "completed" ? "active" : ""}
                onClick={() => setFilter("completed")}
              >
                Completed
              </button>
            </div>
          </div>

          {loading ? (
            <div className="task-grid">
              {[1, 2, 3].map((n) => (
                <div className="skeleton" key={n}>
                  <i />
                  <i />
                  <i />
                </div>
              ))}
            </div>
          ) : visibleTasks.length ? (
            <div className="task-grid">
              {visibleTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  busy={busyId === task._id}
                  onEdit={startEdit}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>✦</span>

              <h3>
                {filter === "all"
                  ? "Nothing here yet"
                  : "No tasks in this view"}
              </h3>

              <p className="muted">
                Add a task above to get started.
              </p>
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        TaskFlow · Stay focused, one task at a time.
      </footer>
    </div>
  );
}
