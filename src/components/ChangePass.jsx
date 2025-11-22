import React, { useState } from "react";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";


import styles from "./Login.module.css";

function ChangePass() {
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
            Swal.fire("Error", "Please Enter New Password", "error");
        }
    };

    return (
        <div className={styles.loginContainer} style={{backgroundColor:"#b4c6f5", height:"400px", lineHeight:"40px"}}>
            <h1 className={styles.heading}>Welcome Back</h1>
            <p >Change Your Password</p>
            <form onSubmit={handleSubmit} className={styles.form}>
                <label className={styles.label}>Old Password</label>
                <input
                    type="password"
                    name="oldpassword"
                    value={formData.oldpassword}
                    onChange={handleChange}
                    placeholder="Enter Your Old Password"
                    required
                    className={styles.input}
                />
                 <label className={styles.label}>New Password</label>
                <input
                    type="password"
                    name="newpassword"
                    value={formData.newpassword}
                    onChange={handleChange}
                    placeholder="Enter Your New Password"
                    required
                    className={styles.input}
                />
                
                <button type="submit" className={styles.button} style={{backgroundColor:"blue"}}>Update</button>

            </form>
        </div>
    );
}

export default ChangePass;