
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard({ tasks = [], activeTasks = [], completedTasks = [] }) {
  const totalTasks = tasks.length;
  const pendingTasks = activeTasks.length;
  const finishedTasks = completedTasks.length;

  const completionRate =
    totalTasks === 0
      ? 0
      : Math.round((finishedTasks / totalTasks) * 100);

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <p className="dashboard-label">YOUR WORKSPACE</p>
          <h1>Dashboard<span>.</span></h1>
          <p className="dashboard-subtitle">
            Organise your day. Focus on what matters.
          </p>
        </div>

        <Link to="/add-task" className="dashboard-add-btn">
          + ADD NEW TASK
        </Link>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <p>TOTAL TASKS</p>
          <h2>{totalTasks}</h2>
          <span>All your tasks</span>
        </div>

        <div className="dashboard-stat-card">
          <p>PENDING TASKS</p>
          <h2>{pendingTasks}</h2>
          <span>Still to be completed</span>
        </div>

        <div className="dashboard-stat-card">
          <p>COMPLETED TASKS</p>
          <h2>{finishedTasks}</h2>
          <span>Tasks you've finished</span>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-progress">
          <p className="dashboard-label">YOUR PROGRESS</p>
          <h2>{completionRate}%</h2>
          <p>Overall task completion</p>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>

        <div className="dashboard-quick-links">
          <p className="dashboard-label">QUICK ACCESS</p>
          <h2>What would you like to do?</h2>

          <Link to="/tasks" className="dashboard-link">
            <span>01 / View all tasks</span>
            <span>↗</span>
          </Link>

          <Link to="/completed" className="dashboard-link">
            <span>02 / Completed tasks</span>
            <span>↗</span>
          </Link>

          <Link to="/add-task" className="dashboard-link">
            <span>03 / Create a new task</span>
            <span>↗</span>
          </Link>
        </div>
      </div>

      <div className="dashboard-footer">
        <p>SMALL STEPS. BIG PROGRESS.</p>
      </div>
    </div>
  );
}

export default Dashboard;
