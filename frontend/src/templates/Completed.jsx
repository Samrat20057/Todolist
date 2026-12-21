
import "./Completed.css";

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

function Completed({ tasks = [], onToggleTask, onDeleteTask }) {
  return (
    <div className="completed-container">
      <div className="completed-header">
        <div>
          <p className="completed-label">FINISHED WORK</p>

          <h1>
            DONE
            <br />
            TASKS
          </h1>

          <p className="completed-subtitle">
            Everything you have completed, all in one place.
          </p>
        </div>

        <div className="completed-count">
          COMPLETED
          <span>{String(tasks.length).padStart(2, "0")}</span>
        </div>
      </div>

      <div className="completed-layout">
        <div className="completed-list">
          <div className="completed-list-header">
            <h2>Completed Tasks</h2>

            <span>
              {String(tasks.length).padStart(2, "0")} FINISHED
            </span>
          </div>

          {tasks.length === 0 ? (
            <div className="empty-completed">
              <h3>Nothing completed yet</h3>
              <p>Finish a task to see it here.</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div className="completed-card" key={task.id}>
                <div className="completed-check">✓</div>

                <div className="completed-info">
                  <h3>{task.title}</h3>

                  <p>
                    {task.description || "No description added."}
                  </p>

                  <div className="completed-meta">
                    <span>COMPLETED</span>

                    <span>{formatDate(task.dueDate)}</span>
                  </div>
                </div>

                <div className="completed-actions">
                  <button
                    type="button"
                    className="restore-task-btn"
                    onClick={() => onToggleTask(task.id)}
                    title="Move back to active tasks"
                  >
                    ↩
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
              </div>
            ))
          )}
        </div>

        <div className="completed-summary">
          <div className="summary-card dark">
            <span>TOTAL DONE</span>
            <strong>{tasks.length}</strong>
          </div>

          <div className="summary-card orange">
            <span>COMPLETED</span>
            <strong>{tasks.length}</strong>
          </div>
        </div>
      </div>

      <div className="completed-circle"></div>
    </div>
  );
}

export default Completed;
