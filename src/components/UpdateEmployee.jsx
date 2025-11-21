import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";

const UpdateEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [emp, setEmp] = useState({
    name: "",
    email: "",
    salary: "",
    department: ""
  });

  useEffect(() => {
    EmployeeService.getEmployeeById(id).then((res) => {
      setEmp(res.data);
    });
  }, [id]);

  const handleChange = (e) => {
    setEmp({ ...emp, [e.target.name]: e.target.value });
  };

  const updateEmployee = (e) => {
    e.preventDefault();
    EmployeeService.updateEmployee(id, emp).then(() => navigate("/employees"));
  };

  return (
    <div>
      <h1>Update Employee</h1>
      <form>
        <input name="name" value={emp.name} onChange={handleChange} />
        <input name="email" value={emp.email} onChange={handleChange} />
        <input name="salary" value={emp.salary} onChange={handleChange} />
        <input name="department" value={emp.department} onChange={handleChange} />
        
        <button onClick={updateEmployee}>Update</button>
      </form>
    </div>
  );
};

export default UpdateEmployee;
