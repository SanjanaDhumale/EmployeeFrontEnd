import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = (e) => {
    e.preventDefault();
    if (email === "admin@gmail.com" && password === "admin") {
      navigate("/home");
    } else {
      alert("Invalid Email or Password");
    }
  };

  const loginWithGoogle = () => {
    alert("Google Login Coming Soon!");
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h2 className="title">Welcome Back 👋</h2>
        <p className="subtitle">Login to your account</p>

        <form onSubmit={loginUser}>
          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="options">
            <span className="forgot" onClick={() => alert("Reset link sent!")}>
              Forgot Password?
            </span>
          </div>

          <button className="login-btn" type="submit">
            Login
          </button>
        </form>

        <div className="divider">or</div>

        <button className="google-btn" onClick={loginWithGoogle}>
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png" 
            alt="Google" 
          />
          Login with Google
        </button>

        <p className="register-text">
          Don’t have an account? <span>Create one</span>
        </p>

      </div>
    </div>
  );
};

export default Login;
