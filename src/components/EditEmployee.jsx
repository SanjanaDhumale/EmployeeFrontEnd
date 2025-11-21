import React, { useEffect, useState } from "react";
import EmployeeService from "../services/EmployeeService";
import { useParams, useNavigate } from "react-router-dom";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    age: "",
    phone: "",
    salary: "",
    department: ""
  });

  useEffect(() => {
    EmployeeService.getEmployeeById(id)
      .then((res) => {
        setEmployee(res.data.t); // FIXED
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
     setEmployee((prev) => ({
      ...prev,
      [name]: name === "age" || name === "salary" || name === "phone" ? Number(value) : value,
     }));
  };

  const updateEmployee = (e) => {
    e.preventDefault();

    EmployeeService.updateEmployee(id, employee)
      .then(() => {
        alert("Employee updated!");
        navigate("/");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container mt-4">
      <h2>Edit Employee</h2>

      <form onSubmit={updateEmployee} className="mt-3">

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

        <button className="btn btn-primary" type="submit">
          Update
        </button>

      </form>
    </div>
  );
};

export default EditEmployee;
