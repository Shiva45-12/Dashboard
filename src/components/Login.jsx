import React, { useState } from "react";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";

import styles from "./Login.module.css";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedData = JSON.parse(localStorage.getItem("signupData"));

    if (
      storedData &&
      formData.email === storedData.email &&
      formData.password === storedData.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      Swal.fire("Success", "Login successful", "success");
      navigate("/dashboard");
    } else {
      Swal.fire("Error", "Invalid email or password", "error");
    }
  };

  return (
    <div className={styles.loginContainer}>
      <h1 className={styles.heading}>Welcome Back</h1>
      <p className={styles.subHeading}>Sign in to continue your journey</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email"
          required
          className={styles.input}
        />

        <label className={styles.label}>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter password"
          required
          className={styles.input}
        />

        <label className={styles.checkbox}>
          <input type="checkbox" /> Remember me
        </label>

        <Link to="/forget" className={styles.forgetPassword}>
          Forget Password?
        </Link>

        <button type="submit" className={styles.button}>
          Login
        </button>

        <p className={styles.para}>
          Don't have account?
          <Link to="/signup" className={styles.link}>
            Create account
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
