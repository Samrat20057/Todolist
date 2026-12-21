
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

const API_URL = "http://localhost:5000/api";

function Profile({ tasks = [] }) {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || {};
    } catch {
      return {};
    }
  });

  const [name, setName] = useState(currentUser.name || "");
  const [email, setEmail] = useState(currentUser.email || "");

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const username = currentUser.email
    ? `@${currentUser.email.split("@")[0]}`
    : "@guest";

  const memberSince = currentUser.createdAt
    ? new Date(currentUser.createdAt).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      })
    : "Recently";

  // GET PROFILE FROM BACKEND
  useEffect(() => {
    async function fetchProfile() {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await fetch(`${API_URL}/auth/profile`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile.");
        }

        const user = data.user || data;

        setCurrentUser(user);
        setName(user.name || "");
        setEmail(user.email || "");

        localStorage.setItem("user", JSON.stringify(user));
      } catch (err) {
        console.error("Profile loading error:", err);
        setError(err.message);
      } finally {
        setProfileLoading(false);
      }
    }

    fetchProfile();
  }, [navigate]);

  // SAVE PROFILE
  async function handleSaveProfile(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      setError("Please enter your name and email.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
        }),
      });

      const contentType = response.headers.get("content-type");

      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(
          "Server returned HTML instead of JSON. Check your backend API route."
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed.");
      }

      if (!data.user) {
        throw new Error("Updated user information was not returned by the server.");
      }

      const updatedUser = {
        ...currentUser,
        ...data.user,
        name: data.user.name,
        email: data.user.email,
      };

      setCurrentUser(updatedUser);

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      setName(updatedUser.name);
      setEmail(updatedUser.email);

      setIsEditing(false);
      setMessage("Profile updated successfully!");
    } catch (err) {
      console.error("Profile update error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  // CANCEL EDITING
  function handleCancelEdit() {
    setName(currentUser.name || "");
    setEmail(currentUser.email || "");

    setIsEditing(false);
    setError("");
    setMessage("");
  }

  // LOGOUT
  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("currentUser");

    navigate("/login", { replace: true });
  }

  if (profileLoading) {
    return (
      <div className="profile-container">
        <p>Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-container">

      {/* HEADER */}
      <div className="profile-header">
        <div>
          <p className="profile-label">YOUR PROFILE</p>

          <h1>
            YOUR
            <br />
            SPACE.
          </h1>

          <p className="profile-subtitle">
            Keep your productivity journey personal,
            simple, and focused.
          </p>
        </div>

        <div className="profile-number">
          PROFILE
          <span>01</span>
        </div>
      </div>

      {/* MESSAGES */}
      {message && (
        <div className="profile-message success">
          {message}
        </div>
      )}

      {error && (
        <div className="profile-message error">
          {error}
        </div>
      )}

      {/* PROFILE CARD */}
      <div className="profile-layout">

        <div className="profile-main-card">
          <div className="profile-avatar">
            {(currentUser.name || "G")
              .charAt(0)
              .toUpperCase()}
          </div>

          <div className="profile-info">
            <span className="profile-small-label">
              USER
            </span>

            <h2>{currentUser.name || "Guest User"}</h2>

            <p>Productivity enthusiast</p>
          </div>

          <button
            type="button"
            className="edit-profile-btn"
            onClick={() => {
              setMessage("");
              setError("");

              if (isEditing) {
                handleCancelEdit();
              } else {
                setIsEditing(true);
              }
            }}
          >
            {isEditing ? "CANCEL" : "EDIT PROFILE"}
            <span>→</span>
          </button>
        </div>

        {/* STATS */}
        <div className="profile-stats">
          <div className="profile-stat dark">
            <span>TOTAL TASKS</span>
            <strong>{tasks.length}</strong>
          </div>

          <div className="profile-stat orange">
            <span>COMPLETED</span>
            <strong>{completedTasks}</strong>
          </div>
        </div>

      </div>

      {/* EDIT PROFILE FORM */}
      {isEditing && (
        <form
          className="profile-details profile-edit-form"
          onSubmit={handleSaveProfile}
        >
          <div className="details-header">
            <h2>Edit Profile</h2>
            <span>UPDATE INFORMATION</span>
          </div>

          <div className="profile-form-fields">

            <label>
              NAME

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </label>

            <label>
              EMAIL

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </label>

          </div>

          <div className="profile-form-actions">

            <button
              type="button"
              className="cancel-profile-btn"
              onClick={handleCancelEdit}
              disabled={loading}
            >
              CANCEL
            </button>

            <button
              type="submit"
              className="save-profile-btn"
              disabled={loading}
            >
              {loading ? "SAVING..." : "SAVE CHANGES"}
            </button>

          </div>
        </form>
      )}

      {/* ACCOUNT DETAILS */}
      <div className="profile-details">

        <div className="details-header">
          <h2>Account Details</h2>
          <span>INFORMATION</span>
        </div>

        <div className="details-grid">

          <div className="detail-item">
            <span>NAME</span>
            <strong>
              {currentUser.name || "Guest User"}
            </strong>
          </div>

          <div className="detail-item">
            <span>USERNAME</span>
            <strong>{username}</strong>
          </div>

          <div className="detail-item">
            <span>EMAIL</span>
            <strong>
              {currentUser.email || "Not available"}
            </strong>
          </div>

          <div className="detail-item">
            <span>MEMBER SINCE</span>
            <strong>{memberSince}</strong>
          </div>

        </div>
      </div>

      {/* LOGOUT */}
      <div className="profile-logout">
        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          LOG OUT <span>↗</span>
        </button>
      </div>

      {/* FOOTER */}
      <div className="profile-footer">
        <span>KEEP MOVING FORWARD</span>
        <span>TODO APP / 2026</span>
      </div>

      <div className="profile-circle"></div>

    </div>
  );
}

export default Profile;
