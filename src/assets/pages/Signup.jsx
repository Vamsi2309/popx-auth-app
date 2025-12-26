import React, { useState, useContext } from "react";
import { SessionContext } from "./Session";
import { Navigate, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import "../styles/signup.css";

function Signup() {
  const { signup, user, loading, login } = useContext(SessionContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    number: "",
    email: "",
    password: "",
    companyName: "",
    agency: "",
  });

  if (loading) {
    return <p>Loading.....</p>;
  }

  if (user) {
    return <Navigate to="/account" />;
  }
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const success = signup(form);

    if (success) {
      login(form.email, form.password);
      navigate("/account");
    } else {
      navigate("/");
    }
  }

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>Create your PopX account</h2>
      </div>
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="full-name">
            Full Name<span className="required">*</span>
          </label>
          <input
            name="fullName"
            type="text"
            placeholder="Marry Doe"
            id="full-name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone-number">
            Phone number<span className="required">*</span>
          </label>
          <input
            name="number"
            type="tel"
            placeholder="8888888888"
            id="phone-number"
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email-address">
            Email address<span className="required">*</span>
          </label>
          <input
            name="email"
            type="email"
            placeholder="MarryDoe@popX.com"
            id="email-address"
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">
            Password<span className="required">*</span>
          </label>
          <input
            name="password"
            type="password"
            placeholder="Enter password"
            id="password"
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="company-name">Company name</label>
          <input
            name="companyName"
            type="text"
            placeholder="PopX"
            id="company-name"
            onChange={handleChange}
          />
        </div>
        <div className="radio">
          <p className="radio-heading">
            Are you an Agency?<span className="required">*</span>
          </p>

          <div className="radio-input">
            <label>
              <input
                checked={form.agency == "Yes"}
                type="radio"
                name="agency"
                value="Yes"
                onChange={handleChange}
                required
              />
              Yes
            </label>

            <label>
              <input
                onChange={handleChange}
                checked={form.agency === "No"}
                type="radio"
                name="agency"
                value="No"
              />
              No
            </label>
          </div>
        </div>

        <Button variant="primary" type="submit" className="btn-submit">
          Create Account
        </Button>
      </form>
    </div>
  );
}

export default Signup;
