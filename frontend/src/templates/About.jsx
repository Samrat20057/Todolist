
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <div className="about-container">
      <div className="about-header">
        <div>
          <p className="about-label">ABOUT THE APP</p>

          <h1>
            GET
            <br />
            THINGS
            <br />
            DONE.
          </h1>

          <p className="about-subtitle">
            A simple workspace designed to help you organize
            your tasks, stay focused, and finish what you start.
          </p>
        </div>

        <div className="about-number">
          VERSION
          <span>01</span>
        </div>
      </div>

      <div className="about-layout">
        <div className="about-card">
          <span className="about-card-number">01</span>

          <h2>
            Simple.
            <br />
            Focused.
            <br />
            Useful.
          </h2>

          <p>
            Create tasks, set priorities, track your progress,
            and keep completed work organized in one place.
          </p>

          <Link to="/add-task" className="about-cta">
            CREATE A TASK <span>→</span>
          </Link>
        </div>

        <div className="about-features">
          <div className="feature">
            <span>01</span>

            <div>
              <h3>Create Tasks</h3>
              <p>
                Add a title, description, due date, and priority.
              </p>
            </div>
          </div>

          <div className="feature">
            <span>02</span>

            <div>
              <h3>Track Progress</h3>
              <p>
                See your active and completed tasks update automatically.
              </p>
            </div>
          </div>

          <div className="feature">
            <span>03</span>

            <div>
              <h3>Save Your Work</h3>
              <p>
                Keep your tasks saved in your browser using local storage.
              </p>
            </div>
          </div>

          <div className="feature">
            <span>04</span>

            <div>
              <h3>Stay Organized</h3>
              <p>
                Keep your daily priorities clear and easy to manage.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="about-footer">
        <span>BUILT FOR FOCUS</span>
        <span>TODO APP / 2026</span>
      </div>

      <div className="about-circle"></div>
    </div>
  );
}

export default About;