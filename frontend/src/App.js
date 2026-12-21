
import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar";

import Dashboard from "./templates/Dashboard";
import About from "./templates/About";
import AddTask from "./templates/AddTask";
import Tasks from "./templates/Tasks";
import Completed from "./templates/Completed";
import Profile from "./templates/Profile";
import Login from "./templates/Login";
import Register from "./templates/Register";

const API_URL = "http://localhost:5000/api";

// Check authentication
function isAuthenticated() {
  return Boolean(localStorage.getItem("token"));
}

// Protect private pages
function ProtectedRoute() {
  return isAuthenticated() ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace />
  );
}

// Prevent logged-in users from accessing Login/Register
function PublicRoute() {
  return isAuthenticated() ? (
    <Navigate to="/" replace />
  ) : (
    <Outlet />
  );
}

function AppContent() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/register";

  // Logout
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setTasks([]);
    navigate("/login", { replace: true });
  }

  // Fetch tasks
  useEffect(() => {
    async function fetchTasks() {
      const currentToken = localStorage.getItem("token");

      if (!currentToken) {
        setTasks([]);
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const response = await fetch(`${API_URL}/tasks`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
        });

        const data = await response.json();

        if (response.status === 401) {
          logout();
          return;
        }

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to fetch tasks"
          );
        }

        setTasks(
          data.map((task) => ({
            ...task,
            id: task._id,
          }))
        );
      } catch (error) {
        console.error("Fetch tasks error:", error);
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      fetchTasks();
    } else {
      setTasks([]);
      setLoading(false);
    }
  }, [location.pathname, token]);

  // Add task
  async function addTask(newTask) {
    const currentToken = localStorage.getItem("token");

    if (!currentToken) {
      navigate("/login");
      throw new Error("Please log in first.");
    }

    const response = await fetch(`${API_URL}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${currentToken}`,
      },
      body: JSON.stringify(newTask),
    });

    const data = await response.json();

    if (response.status === 401) {
      logout();
      throw new Error("Session expired. Please log in again.");
    }

    if (!response.ok) {
      throw new Error(
        data.message || "Unable to create task"
      );
    }

    const savedTask = {
      ...data,
      id: data._id,
    };

    setTasks((previousTasks) => [
      savedTask,
      ...previousTasks,
    ]);

    return savedTask;
  }

  // Edit task
  async function updateTask(taskId, updatedTask) {
    const currentToken = localStorage.getItem("token");

    if (!currentToken) {
      logout();
      throw new Error("Please log in first.");
    }

    const response = await fetch(
      `${API_URL}/tasks/${taskId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${currentToken}`,
        },
        body: JSON.stringify(updatedTask),
      }
    );

    const data = await response.json();

    if (response.status === 401) {
      logout();
      throw new Error("Session expired. Please log in again.");
    }

    if (!response.ok) {
      throw new Error(
        data.message || "Unable to update task."
      );
    }

    const savedTask = {
      ...data,
      id: data._id,
    };

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? savedTask : task
      )
    );

    return savedTask;
  }

  // Complete or reactivate task
  async function toggleTask(taskId) {
    const currentToken = localStorage.getItem("token");

    if (!currentToken) {
      logout();
      return;
    }

    const task = tasks.find(
      (item) => item.id === taskId
    );

    if (!task) return;

    try {
      const response = await fetch(
        `${API_URL}/tasks/${taskId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${currentToken}`,
          },
          body: JSON.stringify({
            completed: !task.completed,
          }),
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        logout();
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update task"
        );
      }

      setTasks((previousTasks) =>
        previousTasks.map((item) =>
          item.id === taskId
            ? { ...data, id: data._id }
            : item
        )
      );
    } catch (error) {
      console.error("Update task error:", error);
      alert(error.message);
    }
  }

  // Delete task
  async function deleteTask(taskId) {
    const currentToken = localStorage.getItem("token");

    if (!currentToken) {
      logout();
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/tasks/${taskId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        logout();
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to delete task"
        );
      }

      setTasks((previousTasks) =>
        previousTasks.filter(
          (task) => task.id !== taskId
        )
      );
    } catch (error) {
      console.error("Delete task error:", error);
      alert(error.message);
    }
  }

  // Separate active and completed tasks
  const activeTasks = tasks.filter(
    (task) => !task.completed
  );

  const completedTasks = tasks.filter(
    (task) => task.completed
  );

  return (
    <>
      {/* Show Navbar only after login */}
      {token && !isAuthPage && <Navbar />}

      {/* Only the matching route renders its page */}
      <Routes>
        {/* Public routes */}
        <Route element={<PublicRoute />}>
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />
        </Route>

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          
          {/* DASHBOARD */}
          <Route
            path="/"
            element={
              <Dashboard
                tasks={tasks}
                activeTasks={activeTasks}
                completedTasks={completedTasks}
                loading={loading}
              />
            }
          />

          {/* ABOUT */}
          <Route
            path="/about"
            element={<About />}
          />

          {/* ADD TASK */}
          <Route
            path="/add-task"
            element={<AddTask onAddTask={addTask} />}
          />

          {/* ALL ACTIVE TASKS */}
          <Route
            path="/tasks"
            element={
              <Tasks
                tasks={activeTasks}
                completedCount={completedTasks.length}
                onToggleTask={toggleTask}
                onDeleteTask={deleteTask}
                onUpdateTask={updateTask}
              />
            }
          />

          {/* COMPLETED TASKS */}
          <Route
            path="/completed"
            element={
              <Completed
                tasks={completedTasks}
                onToggleTask={toggleTask}
                onDeleteTask={deleteTask}
              />
            }
          />

          {/* PROFILE */}
          <Route
            path="/profile"
            element={<Profile tasks={tasks} />}
          />

        </Route>

        {/* Unknown routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
