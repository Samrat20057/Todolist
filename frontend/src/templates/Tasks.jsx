
import { useState } from "react";
import "./Tasks.css";

function formatDate(dateValue) {
  if (!dateValue) {
    return "NO DUE DATE";
  }

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "NO DUE DATE";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getDateInputValue(dateValue) {
  if (!dateValue) return "";

  const value = String(dateValue);

  // Works with ISO date strings and YYYY-MM-DD values
  return value.slice(0, 10);
}

function Tasks({
  tasks = [],
  completedCount = 0,
  onToggleTask,
  onDeleteTask,
  onUpdateTask,
}) {
  const [editingTaskId, setEditingTaskId] = useState(null);

  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "medium",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Open edit form
  function handleEdit(task) {
    setEditingTaskId(task.id);

    setEditForm({
      title: task.title || "",
      description: task.description || "",
      dueDate: getDateInputValue(task.dueDate),
      priority: task.priority || "medium",
    });

    setError("");
  }

  // Update form fields
  function handleChange(event) {
    const { name, value } = event.target;

    setEditForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Save edited task
  async function handleSave(taskId) {
    if (!editForm.title.trim()) {
      setError("Task title is required.");
      return;
    }

    if (!["low", "medium", "high"].includes(editForm.priority)) {
      setError("Please select a valid priority.");
      return;
    }

    if (!onUpdateTask) {
      setError("Update functionality is not connected yet.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await onUpdateTask(taskId, {
        title: editForm.title.trim(),
        description: editForm.description.trim(),
        dueDate: editForm.dueDate || null,
        priority: editForm.priority,
      });

      setEditingTaskId(null);
    } catch (err) {
      setError(err.message || "Unable to update task.");
    } finally {
      setSaving(false);
    }
  }

  // Cancel editing
  function handleCancel() {
    setEditingTaskId(null);
    setError("");
  }

  return (
    <div className="tasks-container">
      <div className="tasks-header">
        <div>
          <p className="tasks-label">YOUR WORKSPACE</p>

          <h1>
            ALL
            <br />
            TASKS
          </h1>

          <p className="tasks-subtitle">
            Everything you need to get done, in one place.
          </p>
        </div>

        <div className="tasks-count">
          TOTAL
          <span>{String(tasks.length).padStart(2, "0")}</span>
        </div>
      </div>

      <div className="tasks-layout">
        <div className="tasks-list">
          <div className="tasks-list-header">
            <h2>Task List</h2>

            <span>
              {String(tasks.length).padStart(2, "0")} ACTIVE
            </span>
          </div>

          {tasks.length === 0 ? (
            <div className="empty-tasks">
              <h3>No tasks yet</h3>
              <p>Go to Add Task to create your first task.</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div className="task-card" key={task.id}>
                {editingTaskId === task.id ? (
                  // EDIT FORM
                  <div className="task-edit-form">
                    <h3>Edit Task</h3>

                    <div className="task-edit-group">
                      <label>Task Title</label>

                      <input
                        type="text"
                        name="title"
                        value={editForm.title}
                        onChange={handleChange}
                        placeholder="Enter task title"
                        maxLength={150}
                      />
                    </div>

                    <div className="task-edit-group">
                      <label>Description</label>

                      <textarea
                        name="description"
                        value={editForm.description}
                        onChange={handleChange}
                        placeholder="Enter description"
                        rows="3"
                      />
                    </div>

                    <div className="task-edit-row">
                      <div className="task-edit-group">
                        <label>Due Date</label>

                        <input
                          type="date"
                          name="dueDate"
                          value={editForm.dueDate}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="task-edit-group">
                        <label>Priority</label>

                        <select
                          name="priority"
                          value={editForm.priority}
                          onChange={handleChange}
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </div>
                    </div>

                    {error && (
                      <p className="task-edit-error" role="alert">
                        {error}
                      </p>
                    )}

                    <div className="task-edit-actions">
                      <button
                        type="button"
                        onClick={() => handleSave(task.id)}
                        disabled={saving}
                      >
                        {saving ? "SAVING..." : "SAVE CHANGES"}
                      </button>

                      <button
                        type="button"
                        onClick={handleCancel}
                        disabled={saving}
                      >
                        CANCEL
                      </button>
                    </div>
                  </div>
                ) : (
                  // NORMAL TASK CARD
                  <>
                    <div className="task-status">
                      <div className="status-dot"></div>
                    </div>

                    <div className="task-content">
                      <h3>{task.title}</h3>

                      <p>
                        {task.description || "No description added."}
                      </p>

                      <div className="task-meta">
                        <span>{formatDate(task.dueDate)}</span>

                        <span className="priority">
                          {(task.priority || "medium").toUpperCase()}
                        </span>
                      </div>
                    </div>

                    <div className="task-actions">
                      <button
                        type="button"
                        className="edit-btn"
                        onClick={() => handleEdit(task)}
                        title="Edit task"
                      >
                        ✎
                      </button>

                      <button
                        type="button"
                        className="complete-btn"
                        onClick={() => onToggleTask(task.id)}
                        title="Mark as completed"
                      >
                        ✓
                      </button>

                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => onDeleteTask(task.id)}
                        title="Delete task"
                      >
                        ×
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

        <div className="tasks-summary">
          <div className="summary-card dark">
            <span>COMPLETED</span>
            <strong>{completedCount}</strong>
          </div>

          <div className="summary-card orange">
            <span>REMAINING</span>
            <strong>{tasks.length}</strong>
          </div>
        </div>
      </div>

      <div className="tasks-circle"></div>
    </div>
  );
}

export default Tasks;
