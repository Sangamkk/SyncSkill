import { useState } from "react";
import { loginUser } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import "../styles/login.css";
import Loader from "../components/Loader";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const res = await loginUser({
        email,
        password
      });

      console.log(res.data);

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      const role = res.data.user.role;

      if (role === "Student") {

        navigate("/student-dashboard");

      } else if (
        role === "Organization"
      ) {

        navigate(
          "/organization-dashboard"
        );

      } else if (
        role === "Company"
      ) {

        navigate(
          "/company-dashboard"
        );

      }

    } catch (error) {

      console.log(error);

    }

    setLoading(false);
  };
  const navigate = useNavigate();

  return (
    <div className="login-container">
  <form className="login-card" onSubmit={submitHandler}>

    <h2 className="login-title">
      <span>SyncSkill</span> Login
    </h2>

    <div className="login-input-group">
      <FaEnvelope />
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
    </div>

    <div className="login-input-group">
      <FaLock />
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
    </div>

    <button className="login-btn" type="submit">
      Login
    </button>

    <p className="login-footer">
      Don't have an account?
      <Link to="/register">
        Register
      </Link>
    </p>

    {loading && <Loader />}

  </form>
</div>
  );
}

export default Login;