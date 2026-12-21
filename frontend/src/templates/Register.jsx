
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    // Validate empty fields
    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Validate password length
    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    // Confirm password
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      // Send request to Express backend
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
          }),
        }
      );

      // Read response safely
      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          "Invalid server response. Please check your backend API."
        );
      }

      // Handle backend errors
      if (!response.ok) {
        throw new Error(
          data.message ||
          data.error ||
          "Registration failed. Please try again."
        );
      }

      // Registration successful
      setSuccess(
        "Account created successfully! Redirecting to login..."
      );

      // Clear form
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      // Redirect to login
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      console.error("Registration error:", err);

      setError(
        err.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="register-container">

      {/* Header */}
      <div className="register-header">
        <div>
          <p className="register-label">START SOMETHING NEW</p>

          <h1>
            JOIN
            <br />
            US.
          </h1>

          <p className="register-subtitle">
            Create your space. Organize your goals. Make progress.
          </p>
        </div>

        <div className="register-number">
          YOUR JOURNEY
          <span>01</span>
        </div>
      </div>

      {/* Main Layout */}
      <div className="register-layout">

        {/* Registration Card */}
        <div className="register-card">

          <div className="register-card-heading">
            <h2>Create account</h2>
            <p>It starts with a few details.</p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <div className="register-form-group">
              <label htmlFor="register-name">
                Full name
              </label>

              <input
                id="register-name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                required
              />
            </div>

            {/* Email */}
            <div className="register-form-group">
              <label htmlFor="register-email">
                Email address
              </label>

              <input
                id="register-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            {/* Password */}
            <div className="register-form-group">
              <label htmlFor="register-password">
                Password
              </label>

              <input
                id="register-password"
                type="password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>

            {/* Confirm Password */}
            <div className="register-form-group">
              <label htmlFor="register-confirm-password">
                Confirm password
              </label>

              <input
                id="register-confirm-password"
                type="password"
                placeholder="Enter your password again"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                autoComplete="new-password"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <p
                className="register-message error"
                role="alert"
              >
                {error}
              </p>
            )}

            {/* Success Message */}
            {success && (
              <p
                className="register-message success"
                role="status"
              >
                {success}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="register-submit-btn"
              disabled={loading}
            >
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
              {!loading && <span>→</span>}
            </button>

          </form>

          <p className="register-login-link">
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </p>

        </div>

        {/* Side Panel */}
        <div className="register-side-panel">

          <span className="register-tip-number">
            01 / PROGRESS
          </span>

          <h2>
            Make room
            <br />
            for your goals.
          </h2>

          <p>
            Break big ambitions into smaller tasks and build a habit
            of finishing what you start.
          </p>

          <div className="register-side-line"></div>

          <span className="register-side-footer">
            YOUR NEXT CHAPTER
          </span>

        </div>

      </div>

      {/* Footer */}
      <div className="register-footer">
        <span>BUILT FOR FOCUS</span>
        <span>TODO APP / 2026</span>
      </div>

    </div>
  );
}

export default Register;
