import React, { useState } from "react";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";


import styles from "./Login.module.css";

function Forgetpass() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [isHovered, setIsHovered] = useState(false);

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
        <div className={styles.loginContainer} style={{backgroundColor:"#b4c6f5", height:"400px", lineHeight:"40px"}}>
            <h1 className={styles.heading}>Welcome Back</h1>
            <p>Forget Your Password</p>
            <form onSubmit={handleSubmit} className={styles.form}>
                <label className={styles.label}>Email Address</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                    required
                    className={styles.input}
                />
                
                <button type="submit" className={styles.button}>Send</button>
                <p className={styles.para}>Already have an account? <button className={styles.link} style={{widows:"120px", borderRadius:"8px", background:"none"}}><Link to="/signup">Sign In</Link></button></p>

            </form>
        </div>
    );
}

export default Forgetpass;