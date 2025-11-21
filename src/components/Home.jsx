import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">Employee<span>Hub</span></div>

        <div className="nav-links">
          <button onClick={() => navigate("/")}>Home</button>
          <button onClick={() => navigate("/employees")}>Employees</button>
          <button onClick={() => navigate("/add")}>Add Employee</button>
          <button className="logout-btn" onClick={() => navigate("/login")}>
            Logout
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="hero">
        <h1>Welcome to <span>Employee Management System</span></h1>
        <p>Manage your employees efficiently with a clean and modern dashboard.</p>
      </div>

      {/* FEATURE CARDS */}
      <div className="cards-section">

        <div className="card" onClick={() => navigate("/add")}>
          <h3>Add Employee</h3>
          <p>Register a new employee in the system.</p>
        </div>

        <div className="card" onClick={() => navigate("/employees")}>
          <h3>View Employees</h3>
          <p>See list of all employees and manage their details.</p>
        </div>

        <div className="card">
          <h3>Search Employee</h3>
          <p>Find employees by name, email, or department.</p>
        </div>

      </div>
    </div>
  );
};

export default Home;
