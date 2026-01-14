import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DashboardLayout from './components/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import CreateCompany from './pages/CreateCompany';
import EmployeeCreate from './pages/EmployeeCreate';
import RolePermission from './pages/RolePermission';
import Master from './pages/Master';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="company/create" element={<CreateCompany />} />
          <Route path="employee/create" element={<EmployeeCreate />} />
          <Route path="roles" element={<RolePermission />} />
          <Route path="master" element={<Master />} />
        </Route>

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
