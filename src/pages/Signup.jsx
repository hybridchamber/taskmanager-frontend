import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import Swal from "sweetalert2";
import "../Signup.css";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/signup", { name, email, password });
      const user = res.data.user;

      localStorage.setItem("userId", user.id);
      localStorage.setItem("userName", user.name);

      Swal.fire({
        icon: "success",
        title: "Signup Successful!",
        text: "Welcome to the system.",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/tasks");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Signup Failed",
        text: err.response?.data?.message || "Something went wrong.",
      });
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>Sign Up</h2>

        <form onSubmit={handleSubmit}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            required
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            required
          />

          <button type="submit" className="primary-btn">
            Sign Up
          </button>
        </form>

        <p className="redirect-text">
          Already have an account?
          <span className="link-btn" onClick={() => navigate("/")}>
            Log In
          </span>
        </p>
      </div>
    </div>
  );
}
