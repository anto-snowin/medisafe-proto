import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DoctorLoginPage from "./pages/DoctorLoginPage";
import DoctorRegisterPage from "./pages/DoctorRegisterPage";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 bg-gray-100 flex gap-4">
        {/* Patient Links */}
        <Link to="/login">Patient Login</Link>
        <Link to="/register">Patient Register</Link>

        {/* Doctor Links */}
        <Link to="/doctor/login">Doctor Login</Link>
        <Link to="/doctor/register">Doctor Register</Link>
      </nav>

      <Routes>
        {/* Patient Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Doctor Routes */}
        <Route path="/doctor/login" element={<DoctorLoginPage />} />
        <Route path="/doctor/register" element={<DoctorRegisterPage />} />
      </Routes>
    </BrowserRouter>
  );
}
