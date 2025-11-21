import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const result = await axios.get("http://localhost:8080/employees");
    setEmployees(result.data);
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-slate-900 to-black p-10">
      <div className="max-w-6xl mx-auto">

        {/* Title + Add button */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold text-white tracking-wide">
            👥 Employee Directory
          </h1>

          <Link
            to="/add-employee"
            className="bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg font-medium transition-all"
          >
            + Add Employee
          </Link>
        </div>

        {/* Search Box */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search employee by name..."
            className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 backdrop-blur-md shadow-md outline-none"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Table Card */}
        <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/20 overflow-x-auto">

          {filteredEmployees.length === 0 ? (
            <h2 className="text-center text-gray-300 text-xl py-10">
              ❌ No employees found
            </h2>
          ) : (
            <table className="w-full text-left text-white">
              <thead>
                <tr className="border-b border-gray-600">
                  <th className="p-4">ID</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Salary</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="hover:bg-white/10 transition-all cursor-pointer"
                  >
                    <td className="p-4">{emp.id}</td>
                    <td className="p-4">{emp.name}</td>
                    <td className="p-4">{emp.email}</td>
                    <td className="p-4">{emp.salary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}
