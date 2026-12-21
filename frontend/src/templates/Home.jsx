
import { Link } from "react-router-dom";
import "./Home.css";

function Home({ tasks = [] }) {
  const completedTasks = tasks.filter((task) => task.completed).length;
  const remainingTasks = tasks.length - completedTasks;

  const today = new Date()
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .toUpperCase();

  return (
    <div className="home-container">
      {/* Page Header */}
      <div className="home-header">
        <div>
          <p className="small-label">PRODUCTIVITY</p>
          <h1>
            MY
            <br />
            TASKS
          </h1>
          <p className="subtitle">Stay focused. Get things done.</p>
        </div>

        <div className="today-label">
          TODAY
          <span>{today}</span>
        </div>
      </div>

      {/* Top Add Task Bar */}
      <div className="add-task-bar">
        <input
          type="text"
          placeholder="Create your next task..."
          readOnly
          onClick={() => {
            window.location.href = "/add-task";
          }}
          aria-label="Open the Add Task page"
        />

        <Link to="/add-task" className="home-add-button">
          ADD +
        </Link>
      </div>

      {/* Dashboard */}
      <div className="dashboard">
        <div className="task-section">
          <div className="section-header">
            <h2>Today's Tasks</h2>
            <span className="task-count">
              {tasks.length} TASKS
            </span>
          </div>

          {tasks.length === 0 ? (
            /* Empty State */
            <div className="empty-state">
              <Link
                to="/add-task"
                className="empty-circle"
                aria-label="Add a task"
                title="Add a task"
              >
                +
              </Link>

              <h3>No tasks yet</h3>
              <p>Add something you want to accomplish today.</p>

              <Link to="/add-task" className="home-create-link">
                CREATE YOUR FIRST TASK →
              </Link>
            </div>
          ) : (
            /* Task List */
            <div className="home-task-list">
              {tasks.slice(0, 4).map((task) => (
                <div className="home-task-item" key={task.id}>
                  <span
                    className={
                      task.completed
                        ? "home-task-check done"
                        : "home-task-check"
                    }
                  >
                    {task.completed ? "✓" : "○"}
                  </span>

                  <div>
                    <h3
                      className={
                        task.completed
                          ? "home-task-title done"
                          : "home-task-title"
                      }
                    >
                      {task.title}
                    </h3>

                    <p>
                      {task.completed ? "COMPLETED" : "IN PROGRESS"}
                    </p>
                  </div>
                </div>
              ))}

              <Link to="/tasks" className="home-view-link">
                VIEW ALL TASKS →
              </Link>
            </div>
          )}
        </div>

        {/* Task Statistics */}
        <div className="stats-section">
          <div className="stat-card">
            <span>COMPLETED</span>
            <strong>{completedTasks}</strong>
          </div>

          <div className="stat-card">
            <span>REMAINING</span>
            <strong>{remainingTasks}</strong>
          </div>
        </div>
      </div>

      {/* Decorative Background Element */}
      <div className="orange-circle"></div>
    </div>
  );
}

export default Home;