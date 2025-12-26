import React from "react";
import { Link } from "react-router-dom";
import "../styles/welcome.css";
import Button from "../components/Button";

function Welcome() {
  return (
    <div className="welcome-container">
      <div className="welcome-data">
        <div className="welcome-card">
          <h1>Welcome to Popx</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        </div>
        <div className="welcome-buttons">
          <Link to="/signup">
            <Button variant={"primary"} className="signup-btn">
              Create Account
            </Button>
          </Link>
          <Link to="/login">
            <Button variant={"primary-light"}>Already Registered? Login</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
