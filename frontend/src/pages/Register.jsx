import { useState } from "react";
import { registerUser } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";
import "../styles/register.css";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaUserTag
} from "react-icons/fa";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Student",
  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  const submitHandler = async (e) => {

    e.preventDefault();

    try {

      await registerUser(formData);

      alert("Registration Successful");

      navigate("/login");

    } catch (err) {

      alert(err.response?.data?.message);

    }

  };

  return (

    <div className="register-container">

      <form
        className="register-card"
        onSubmit={submitHandler}
      >

        <div className="register-header">

          <h2>SyncSkill Register</h2>

          <p>Create Your Account</p>

        </div>

        <div className="register-input-group">

          <FaUser />

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
          />

        </div>

        <div className="register-input-group">

          <FaEnvelope />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

        </div>

        <div className="register-input-group">

          <FaLock />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />

        </div>

        <div className="register-input-group">

          <FaLock />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
          />

        </div>

        <div className="register-input-group">

          <FaUserTag />

          <select
            name="role"
            onChange={handleChange}
          >

            <option value="Student">
              Student
            </option>

            <option value="Organization">
              Organization
            </option>

            <option value="Company">
              Company
            </option>

          </select>

        </div>

        <button
          className="register-btn"
          type="submit"
        >
          Register
        </button>

        <p className="register-footer">

          Already have an account?

          <Link to="/login">

            Login

          </Link>

        </p>

      </form>

    </div>

  );

}

export default Register;