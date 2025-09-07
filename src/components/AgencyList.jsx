import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { sampleAgencies, sampleEmployees } from "../data";

import "./AgencyList.css";

const AgencyList = () => {
  const navigate = useNavigate();
  const [agency, setAgency] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    setAgency(sampleAgencies[0]);
    const agencyEmployees = sampleEmployees.filter(
      (emp) => emp.agencyId === sampleAgencies[0].id
    );
    setEmployees(agencyEmployees);
  }, []);

  const handleDelete = (id, e) => {
    e.stopPropagation(); // ✅ prevent row click when deleting
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  // AgencyList.jsx
const handleRowClick = (emp) => {
  navigate(`/detail/${emp.id}`, { state: { employee: emp } });
};


  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (emp.id && emp.id.toString().includes(searchTerm))
  );

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentEmployees = filteredEmployees.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  return (
    <div className="agency-list-container">
      {agency && (
        <div className="agency-details-card">
          <h3>Agency Details</h3>
          <p><strong>Agency Name:</strong> {agency.agencyName}</p>
          <p><strong>Agency Type:</strong> {agency.agencyType}</p>
          <p><strong>Contact Person:</strong> {agency.contactPersonName}</p>
          <p><strong>Phone:</strong> {agency.phoneNumber}</p>
          <p><strong>Email:</strong> {agency.email}</p>
        </div>
      )}

      <input
        type="text"
        className="search-box"
        placeholder="Search Employee by ID or Name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="table-wrapper">
        <table className="custom-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Role</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentEmployees.map((emp) => (
              <tr
                key={emp.id}
                onClick={() => handleRowClick(emp)}
                style={{ cursor: "pointer" }}
              >
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>{emp.contact}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={(e) => handleDelete(emp.id, e)}
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination-controls">
        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Prev
        </button>
        <span>
          Page {currentPage} of {totalPages || 1}
        </span>
        <button
          className="page-btn"
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AgencyList;
