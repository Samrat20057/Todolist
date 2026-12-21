
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddTask.css";

function AddTask({ onAddTask }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    if (!priority) {
      setError("Please select a priority.");
      return;
    }

    setLoading(true);

    try {
      await onAddTask({
        title: title.trim(),
        description: description.trim(),
        dueDate: dueDate || null,
        priority,
      });

      navigate("/");
    } catch (err) {
      console.error("Add task error:", err);
      setError(err.message || "Unable to create task.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="add-task-container">
      <div className="add-task-header">
        <div>
          <p className="add-task-label">PLAN YOUR DAY</p>
          <h1>
            ADD
            <br />
            TASK.
          </h1>
          <p className="add-task-subtitle">
            Every accomplishment starts with a decision to try.
          </p>
        </div>

        <div className="task-number">
          NEW TASK
          <span>01</span>
        </div>
      </div>

      <div className="add-task-layout">
        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="task-title">Task title</label>
              <input
                id="task-title"
                type="text"
                placeholder="What needs to get done?"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="task-description">Description</label>
              <textarea
                id="task-description"
                placeholder="Add some details..."
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows="4"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="task-date">Due date</label>
                <input
                  id="task-date"
                  type="date"
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="task-priority">Priority</label>
                <select
                  id="task-priority"
                  value={priority}
                  onChange={(event) => setPriority(event.target.value)}
                  required
                >
                  <option value="">Select priority</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            {error && (
              <p className="add-task-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="create-task-btn"
              disabled={loading}
            >
              {loading ? "SAVING TASK..." : "CREATE TASK"}
              {!loading && <span>→</span>}
            </button>
          </form>
        </div>

        <div className="task-tip">
          <span className="tip-number">01 / REMEMBER</span>
          <h2>
            One task.
            <br />
            One step.
          </h2>
          <p>
            Break your goals into smaller actions. Focus on
            completing one thing at a time.
          </p>
          <div className="tip-line"></div>
          <span className="tip-label">MAKE IT HAPPEN</span>
          <div className="add-task-circle">+</div>
        </div>
      </div>
    </div>
  );
}

export default AddTask;
