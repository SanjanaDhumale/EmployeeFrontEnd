import React, { useState } from "react";
import EmployeeService from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

const AddEmployee = () => {
  const [employee, setEmployee] = useState({
    name: "",
    age: 0,
    phone: 0,
    email: "",
    salary: 0,
    department: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const saveEmployee = (e) => {
    e.preventDefault();
    EmployeeService.addEmployee(employee).then(() => navigate("/"));
  };

  return (
    <div className="container mt-4">
      <h2>Add Employee</h2>

      <form onSubmit={saveEmployee} className="mt-3">

        {Object.keys(employee).map((key) => (
          <div className="mb-3" key={key}>
            <label className="form-label">{key.toUpperCase()}</label>
            <input
              type={key === "email" ? "email" : key === "age" || key === "salary" || key === "phone" ? "number" : "text"}
              className="form-control"
              name={key}
              value={employee[key]}
              onChange={handleChange}
            />
          </div>
        ))}

        <button className="btn btn-success" type="submit">Save</button>

      </form>
    </div>
  );
};

export default AddEmployee;
