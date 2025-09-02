import React, { useState } from "react";
import UnderInput from "../components/UnderInput";
import {
  validateName,
  validateUsername,
  validatePassword,
  validateConfirm,
  validateEmail,
  validatePhone,
} from "../utils/validators";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleBlur = (e) => {
    runFieldValidation(e.target.name);
  };

  const runFieldValidation = (field) => {
    let err = "";
    if (field === "name") err = validateName(values.name);
    if (field === "username") err = validateUsername(values.username);
    if (field === "email") err = validateEmail(values.email);
    if (field === "phone") err = validatePhone(values.phone);
    if (field === "password")
      err = validatePassword(values.password, values.username);
    if (field === "confirm")
      err = validateConfirm(values.confirm, values.password);
    setErrors((prev) => ({ ...prev, [field]: err }));
    return err;
  };

  const validateAll = () => {
    const d = {};
    d.name = validateName(values.name);
    d.username = validateUsername(values.username);
    d.email = validateEmail(values.email);
    d.phone = validatePhone(values.phone);
    d.password = validatePassword(values.password, values.username);
    d.confirm = validateConfirm(values.confirm, values.password);
    setErrors(d);
    return Object.values(d).every((x) => !x);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateAll()) return;
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.some((u) => u.username === values.username)) {
      setErrors((prev) => ({ ...prev, username: "Username already exists" }));
      return;
    }
    if (users.some((u) => u.email === values.email)) {
      setErrors((prev) => ({ ...prev, email: "Email already registered" }));
      return;
    }
    users.push({
      name: values.name.trim(),
      username: values.username.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      password: values.password,
    });
    localStorage.setItem("users", JSON.stringify(users));
    navigate("/login", { replace: true, state: { justSignedUp: true } });
  };

  return (
    <div className="frame">
      <div className="card">
        <div className="card-header">Create new Account</div>
        <div className="card-body">
          <p className="helper">
            Please fill the details to create your account
          </p>
          <form onSubmit={handleSubmit}>
            <div className="signup-grid">
              <div>
                <UnderInput
                  label="Name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Full name"
                  error={errors.name}
                />
                <UnderInput
                  label="Email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="you@gmail.com"
                  error={errors.email}
                />
                <UnderInput
                  label="New Password"
                  name="password"
                  type="password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter password"
                  error={errors.password}
                />
              </div>
              <div>
                <UnderInput
                  label="Username"
                  name="username"
                  value={values.username}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="username"
                  error={errors.username}
                />
                <UnderInput
                  label="Phone No."
                  name="phone"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="+91 9876543210"
                  error={errors.phone}
                />
                <UnderInput
                  label="Confirm New Password"
                  name="confirm"
                  type="password"
                  value={values.confirm}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Re-enter password"
                  error={errors.confirm}
                />
              </div>
            </div>
            <div className="signup-footer">
              <button
                type="submit"
                className="btn-primary"
                style={{ borderRadius: 10 }}
              >
                Sign Up
              </button>
            </div>
            <div
              style={{ marginTop: 12, textAlign: "right" }}
              className="small-link"
            >
              Already have an account? <Link to="/login">Login</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
