
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    // Validate fields
    if (!email.trim() || !password) {
      setError("Please fill in both fields.");
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Login failed. Please try again."
        );
      }

      // Check backend response
      if (!data.token || !data.user) {
        throw new Error("Invalid server response. Please try again.");
      }

      // Save user details
      const currentUser = {
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
      };

      // Save JWT token
      localStorage.setItem("token", data.token);

      // Save logged-in user
      localStorage.setItem(
        "user",
        JSON.stringify(currentUser)
      );

      // Clear previous form values
      setEmail("");
      setPassword("");

      // Navigate to Home after successful login
      navigate("/", { replace: true });

    } catch (err) {
      console.error("Login error:", err);

      setError(
        err.message || "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">

      {/* Login Header */}
      <div className="login-header">
        <div>
          <p className="login-label">WELCOME BACK</p>

          <h1>
            LOG
            <br />
            IN.
          </h1>

          <p className="login-subtitle">
            Your goals are waiting. Pick up where you left off.
          </p>
        </div>

        <div className="login-number">
          YOUR SPACE
          <span>01</span>
        </div>
      </div>

      {/* Login Layout */}
      <div className="login-layout">

        {/* Login Form */}
        <div className="login-card">
          <div className="login-card-heading">
            <h2>Sign in</h2>
            <p>Enter your details below.</p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="login-form-group">
              <label htmlFor="login-email">
                Email address
              </label>

              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                autoComplete="email"
                required
                disabled={loading}
              />
            </div>

            {/* Password */}
            <div className="login-form-group">
              <label htmlFor="login-password">
                Password
              </label>

              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                autoComplete="current-password"
                required
                disabled={loading}
              />
            </div>

            {/* Error Message */}
            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              {loading ? "SIGNING IN..." : "SIGN IN"}

              {!loading && <span>→</span>}
            </button>

          </form>

          {/* Register Link */}
          <p className="login-register-link">
            New here?{" "}
            <Link to="/register">
              Create an account
            </Link>
          </p>
        </div>

        {/* Side Panel */}
        <div className="login-side-panel">
          <span className="login-tip-number">
            01 / FOCUS
          </span>

          <h2>
            Small steps.
            <br />
            Big progress.
          </h2>

          <p>
            Consistency beats intensity. Show up, finish one task,
            and keep moving forward.
          </p>

          <div className="login-side-line"></div>

          <span className="login-side-footer">
            STAY ON TRACK
          </span>
        </div>

      </div>

      {/* Footer */}
      <div className="login-footer">
        <span>BUILT FOR FOCUS</span>
        <span>TODO APP / 2026</span>
      </div>

    </div>
  );
}

export default Login;
