import React, { useState, useEffect } from "react";
import UnderInput from "../components/UnderInput";
import { Link, useLocation } from "react-router-dom";

export default function Login() {
  const location = useLocation();
  const [values, setValues] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (location.state?.justSignedUp) {
      setMessage("Sign-up successful. Please log in");
    }

    window.google?.accounts.id.initialize({
      client_id: "YOUR_GOOGLE_CLIENT_ID",
      callback: handleGoogleResponse,
    });
    window.google?.accounts.id.renderButton(
      document.getElementById("googleSignInDiv"),
      { theme: "outline", size: "large", width: "100%" }
    );
  }, [location.state]);

  const handleGoogleResponse = (response) => {
    const token = response.credential;
    const userObject = JSON.parse(atob(token.split(".")[1]));
    console.log("Google user:", userObject);

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    let user = users.find((u) => u.email === userObject.email);
    if (!user) {
      user = {
        name: userObject.name,
        email: userObject.email,
        username: userObject.email,
        password: "",
      };
      users.push(user);
      localStorage.setItem("users", JSON.stringify(users));
    }
    setMessage("Google login successful. Welcome " + user.name + "!");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (!value)
      setErrors((prev) => ({ ...prev, [name]: "This field is required" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!values.username) errs.username = "This field is required";
    if (!values.password) errs.password = "This field is required";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u) =>
        (u.username === values.username || u.email === values.username) &&
        u.password === values.password
    );
    if (user) {
      setMessage("Login successful. Welcome " + user.name + "!");
      setErrors({});
    } else {
      setMessage("");
      setErrors({ password: "Invalid username/email or password" });
    }
  };

  return (
    <div className="frame">
      <div className="card">
        <div className="card-header">Login</div>
        <div className="card-body">
          <div className="login-center">
            <p className="helper">Sign in to continue</p>
            {message ? <div style={{ marginBottom: 16 }}>{message}</div> : null}

            <form onSubmit={handleSubmit} style={{ textAlign: "left" }}>
              <UnderInput
                label="Username"
                name="username"
                value={values.username}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter username or email"
                error={errors.username}
                autoComplete="username"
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
                autoComplete="current-password"
              />
              <div style={{ textAlign: "center", marginTop: 10 }}>
                <button type="submit" className="btn-primary">
                  Login
                </button>
              </div>
              <div className="small-link" style={{ textAlign: "center" }}>
                Don't have Account? <Link to="/signup">SignUp</Link>
              </div>
            </form>

            <div style={{ textAlign: "center", marginTop: 20 }}>
              <div id="googleSignInDiv"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
