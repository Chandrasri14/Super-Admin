import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import SuperAdminLogin from "./components/SuperAdminLogin";
import AgencyList from "./components/AgencyList";
import Detail from "./components/Detail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/superadmin-login" element={<SuperAdminLogin />} />
        <Route path="/agencies" element={<AgencyList />} />
        <Route path="/detail/:id" element={<Detail />} />
      </Routes>
    </Router>
  );
}

export default App;   // ✅ this line is required
