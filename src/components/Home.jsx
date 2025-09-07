import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  return (
    <div className="container vh-100 d-flex flex-column justify-content-center align-items-center">
      <h1 className="mb-5 text-primary text-center">Attendance Management System</h1>

      <button
        className="btn btn-outline-danger btn-lg px-5"
        onClick={() => window.location.href = "/superadmin-login"}
      >
        Login as SuperAdmin
      </button>
    </div>
  );
};

export default Home;
