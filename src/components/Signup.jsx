import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import styles from "./Signup.module.css";

function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.username || !formData.email || !formData.password) {
      Swal.fire("Error", "Please fill all fields", "error");
      return;
    }

    localStorage.setItem("signupData", JSON.stringify(formData));
    Swal.fire("Success", "Signup successful", "success");
    setFormData({ username: "", email: "", password: "" });
    navigate("/login");
  };

  return (
    <div className={styles.signupContainer}>
      <h1 className={styles.heading}>Create Account</h1>
      <p className={styles.subHeading}>Join our community and start your journey</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>User Name</label>
        <input
          className={styles.input}
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Enter User Name"
          required
        />

        <label className={styles.label}>Email</label>
        <input
          className={styles.input}
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter Email"
          required
        />

        <label className={styles.label}>Password</label>
        <input
          className={styles.input}
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter Password"
          required
        />

        <button className={styles.button} type="submit">Submit</button>

        <p className={styles.para}>
          Already have an account? 
          <Link to="/login" className={styles.link}>Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
