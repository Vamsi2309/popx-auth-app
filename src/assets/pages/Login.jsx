import React, { useState, useEffect } from "react";
import { useContext } from "react";
import { SessionContext } from "./Session";
import { Navigate, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import "../styles/login.css";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isFormFiled, setIsFormFiled] = useState(false);
  const { user, login, loading } = useContext(SessionContext);
  const navigate = useNavigate();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  useEffect(() => {
    const isEmailValid = emailRegex.test(form.email);
    const isFormValid = form.email.trim() !== "" && form.password.trim() !== "";
    setIsFormFiled(isEmailValid && isFormValid);
  }, [form]);

  if (loading) {
    return <p>Loading..</p>;
  }
  if (user) {
    return <Navigate to="/account" />;
  }
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const success = login(form.email, form.password);

    if (success) {
      navigate("/account");
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Signin to your PopX account</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo, quidem!
        </p>
      </div>
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email-address">Email Address</label>
          <input
            type="email"
            placeholder="Email Address"
            id="email-address"
            onChange={handleChange}
            value={form.email}
            name="email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            placeholder="Enter password"
            id="password"
            onChange={handleChange}
            value={form.password}
            name="password"
            required
          />
        </div>
        <Button
          variant={isFormFiled ? "primary" : "inactive"}
          type="submit"
          className="btn-submit"
        >
          Login
        </Button>
      </form>
    </div>
  );
}

export default Login;
